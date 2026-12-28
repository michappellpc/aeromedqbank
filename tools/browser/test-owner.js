#!/usr/bin/env node
// Browser test: giving a staff role to an account someone registered themselves asks the admin to confirm the owner first.
// Start the helpers first:  node tools/browser/mock-supabase.js &  node tools/browser/serve.js &   then  node tools/browser/test-owner.js
const fs = require('fs'), { chromium } = require('playwright'), path = require('path');
const CFG = path.resolve(__dirname, '..', '..') + '/data/config.json', BASE = 'http://localhost:8132/qbank/';
const orig = fs.readFileSync(CFG, 'utf8'), cfg = JSON.parse(orig); cfg.supabase = { url: 'http://localhost:9998', anonKey: 'anon-test-key' }; delete cfg.captchaSiteKey;
const restore = () => { try { fs.writeFileSync(CFG, orig); } catch { /* done */ } };
process.on('exit', restore); process.on('SIGINT', () => process.exit(1));
let pass = 0, fail = 0; const ok = (d, c, x = '') => { c ? pass++ : fail++; console.log(`  ${c ? 'pass' : 'FAIL'}  ${d}${c ? '' : '   ' + String(x).slice(0, 400)}`); };
(async () => {
  fs.writeFileSync(CFG, JSON.stringify(cfg));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined }), errs = [];
  try {
    const c = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
    const log = [], H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' }; let hasColumn = true;
    const person = email => ({ email, role: 'member', plan: 'free', note: null, pro_until: null, program_id: null });
    await p.route(/9998\/(rest\/v1\/(allowed_emails|profiles\?select=email&self_signup|rpc\/confirm_account_owner)|functions\/)/, r => {
      const q = r.request(), u = q.url(), m = q.method();
      if (m === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
      if (u.includes('self_signup')) return hasColumn ? r.fulfill({ headers: H, json: [{ email: 'self@x' }] }) : r.fulfill({ status: 400, headers: H, json: { message: 'column profiles.self_signup does not exist' } });
      if (m === 'GET') return r.fulfill({ headers: H, json: [person('self@x'), person('made@x')] });
      log.push(u.includes('confirm') ? 'confirm ' + q.postDataJSON().p_email : u.includes('functions') ? 'create ' + q.postDataJSON().email : 'save ' + q.postDataJSON()[0].email + ' ' + q.postDataJSON()[0].role);
      return u.includes('functions') ? r.fulfill({ headers: H, json: { ok: true, existed: true, email: q.postDataJSON().email } }) : r.fulfill({ status: 204, headers: H });
    });
    const prompt = () => p.locator('.modal [data-y]').count(), take = () => log.splice(0).join('; ');
    const edit = async (email, role) => { await p.click(`#al [data-edit="${email}"]`); await p.selectOption('#ed-role', role); await p.click('#ed-save'); await p.waitForTimeout(500); };
    const overview = async () => { await p.goto(BASE + '#/admin'); await p.reload(); await p.waitForSelector('#al'); };
    await p.goto(BASE); await p.fill('#si-email', 'admin@x'); await p.fill('#si-pw', 'pw-admin-1'); await p.click('#si-go'); await p.waitForSelector('.cover, h2'); await p.waitForTimeout(700);
    await overview();
    await edit('self@x', 'reviewer');
    ok('a staff role for a self-registered account asks first', await prompt() === 1 && /registered the account for self@x themselves/.test(await p.locator('.modal [data-y]').locator('xpath=ancestor::div[@role="dialog"]').innerText()));
    ok('nothing is saved while it asks', log.length === 0, log);
    await p.click('.modal [data-n]'); await p.waitForTimeout(300);
    ok('cancel saves nothing', log.length === 0, log);
    await p.click('#ed-cancel');
    await edit('self@x', 'member');
    ok('staying a member does not ask', take() === 'save self@x member');
    await edit('made@x', 'reviewer');
    ok('an account made through Add member does not ask', take() === 'save made@x reviewer');
    await p.waitForSelector('#addem');
    await p.fill('#ae-email', 'self@x'); await p.selectOption('#ae-role', 'admin'); await p.click('#addem button[type=submit]'); await p.waitForTimeout(400);
    ok('Add member asks too', await prompt() === 1 && log.length === 0, log);
    await p.click('.modal [data-y]'); await p.waitForTimeout(500);
    const done = take(); ok('confirming records it, then gives the role', done === 'confirm self@x; create self@x', done);
    await p.click('#cr-done'); hasColumn = false; await overview(); await edit('self@x', 'reviewer');
    ok('on a database without the update, saving works as before', take() === 'save self@x reviewer');
    ok('no page errors', errs.length === 0, errs.join(' | '));
  } catch (e) { ok('the test ran to the end', false, e.message); }
  await b.close(); restore(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
