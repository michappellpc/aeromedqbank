// Mascot "Pulse", a flat vector ram, plus the dashboard cover artwork. Poses: idle, blink, happy, cheer, sad.
const Mascot = (() => {
  const INK = '#221a12', BROWN = '#a3774a', BROWND = '#7d5632', TAN = '#c9a273', WHITE = '#f7f3ea', GOLD = '#d9ac2e';
  // Horn: three stroked segments that thin toward the tip, with fine ridges. The right horn is the mirror image.
  const SEG = [['M58 58 C40 22 6 32 9 74', 19], ['M9 74 C11 104 42 112 57 94', 15], ['M57 94 C64 86 58 76 49 80', 10]];
  const horn = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${SEG.map(([d, w]) => `<path d="${d}" stroke="${INK}" stroke-width="${w + 5}"/>`).join('')}
    ${SEG.map(([d, w]) => `<path d="${d}" stroke="url(#mh)" stroke-width="${w}"/>`).join('')}
    <path d="M55 47 C39 20 17 26 17 62" stroke="#dcc39a" stroke-width="2.4" opacity=".7"/>
    <g stroke="#5a3d20" stroke-width="2" opacity=".65"><path d="M50 48 L44 58"/><path d="M42 36 L35 47"/><path d="M32 30 L26 42"/><path d="M22 32 L17 45"/><path d="M14 46 L21 51"/><path d="M11 62 L19 63"/><path d="M11 78 L20 74"/><path d="M15 92 L23 86"/><path d="M26 102 L32 94"/><path d="M40 106 L43 97"/><path d="M53 102 L52 93"/></g></g>`;
  const lens = (x, m) => { const g = d => `M${x + m * (-26 * 0 + d[0])} ${d[1]}`; return ''; };
  function glasses() {
    const L = 'M50 71 Q50 66 56 66 L74 66 Q80 66 80 72 Q80 92 66 94 Q50 90 50 71 Z';
    const R = 'M110 71 Q110 66 104 66 L86 66 Q80 66 80 72 Q80 92 94 94 Q110 90 110 71 Z';
    return `<path d="M52 68 L44 64M108 68 L116 64" stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="${L}" fill="url(#ml)" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/><path d="${R}" fill="url(#ml)" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M78 71 Q80 68 82 71" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M56 72 Q58 69 64 69" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75" fill="none"/><path d="M96 72 Q98 69 104 69" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75" fill="none"/>`;
  }
  function brows(p) {
    const b = (a, c) => `<path d="${a}" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/><path d="${c}" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;
    if (p === 'happy' || p === 'cheer') return b('M52 60 Q62 55 74 59', 'M108 60 Q98 55 86 59');
    if (p === 'sad') return b('M52 62 L74 56', 'M108 62 L86 56');
    if (p === 'blink') return b('M52 63 L74 63', 'M108 63 L86 63');
    return b('M52 62 L74 60', 'M108 62 L86 60');
  }
  function mouth(p) {
    if (p === 'cheer') return `<path d="M68 120 Q80 136 92 120 Z" fill="#7a2f2f" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M73 130 Q80 134 87 130" fill="#d97a7a" stroke="none"/>`;
    if (p === 'happy') return `<path d="M68 119 Q80 130 92 119" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (p === 'sad') return `<path d="M70 126 Q80 117 90 126" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    return `<path d="M69 121 Q79 127 91 118" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  function sprite(p = 'idle', scale = 4) {
    const w = Math.round(30 * scale * 0.95), h = Math.round(w * 170 / 160); const tilt = '';
    const spark = p === 'cheer' ? `<g fill="${GOLD}"><path d="M146 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/><path d="M14 16 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z"/></g>` : '';
    return `<svg class="sprite" viewBox="0 0 160 170" width="${w}" height="${h}" role="img" aria-label="Pulse, the AeroMedQBank ram in aviator sunglasses">
      <defs><linearGradient id="mh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d1a86f"/><stop offset=".55" stop-color="#a97b47"/><stop offset="1" stop-color="#7a5430"/></linearGradient>
        <linearGradient id="mf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6238"/><stop offset=".3" stop-color="#b2854f"/><stop offset=".7" stop-color="#b2854f"/><stop offset="1" stop-color="#8a6238"/></linearGradient>
        <linearGradient id="ml" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f5f8"/><stop offset=".3" stop-color="#a9c0cf"/><stop offset=".52" stop-color="#3b5566"/><stop offset=".56" stop-color="#0d141a"/><stop offset="1" stop-color="#05080b"/></linearGradient>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a7b3a"/><stop offset="1" stop-color="#48592a"/></linearGradient></defs>
      <g${tilt}>
      ${horn}<g transform="translate(160 0) scale(-1 1)">${horn}</g>
      <path d="M22 170 Q24 140 52 132 L80 142 L108 132 Q136 140 138 170Z" fill="url(#mg)" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M62 126 Q80 152 98 126 L92 142 Q80 156 68 142Z" fill="#c9a273" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M64 130 L80 150 L96 130 L92 126 L80 138 L68 126Z" fill="#efe6d2" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M54 130 L70 148 L62 170M106 130 L90 148 L98 170" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M38 138 L46 170M122 138 L114 170" stroke="#2b3419" stroke-width="9" stroke-linecap="butt"/><path d="M38 138 L46 170M122 138 L114 170" stroke="${INK}" stroke-width="9" stroke-linecap="butt" opacity=".0"/>
      <rect x="37" y="150" width="14" height="9" rx="1.5" fill="#b9bdb5" stroke="${INK}" stroke-width="1.6" transform="rotate(-8 44 154)"/><rect x="109" y="150" width="14" height="9" rx="1.5" fill="#b9bdb5" stroke="${INK}" stroke-width="1.6" transform="rotate(8 116 154)"/>
      <path d="M69 152 C60 148 52 152 50 160 C58 158 66 158 71 161Z M91 152 C100 148 108 152 110 160 C102 158 94 158 89 161Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M78 150h4v3.5h3.5v4H82v3.5h-4v-3.5h-3.5v-4H78z" fill="${GOLD}" stroke="${INK}" stroke-width="1.4"/>
      <ellipse cx="41" cy="88" rx="15" ry="7.5" transform="rotate(-24 41 88)" fill="${BROWN}" stroke="${INK}" stroke-width="2.6"/><ellipse cx="41" cy="88" rx="9" ry="4" transform="rotate(-24 41 88)" fill="#e9c7a4" opacity=".85"/>
      <ellipse cx="119" cy="88" rx="15" ry="7.5" transform="rotate(24 119 88)" fill="${BROWN}" stroke="${INK}" stroke-width="2.6"/><ellipse cx="119" cy="88" rx="9" ry="4" transform="rotate(24 119 88)" fill="#e9c7a4" opacity=".85"/>
      <path d="M62 112 Q60 132 66 140 L94 140 Q100 132 98 112Z" fill="${BROWND}" stroke="${INK}" stroke-width="2.4"/>
      <path d="M55 58 Q80 48 105 58 L108 86 Q106 106 98 118 Q92 134 80 136 Q68 134 62 118 Q54 106 52 86 Z" fill="url(#mf)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M73 52 Q80 50 87 52 L86 70 Q80 73 74 70Z" fill="${TAN}" opacity=".8"/>
      <path d="M66 96 Q80 88 94 96 Q99 114 93 126 Q87 137 80 138 Q73 137 67 126 Q61 114 66 96 Z" fill="${WHITE}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M71 100 Q80 95 89 100 Q88 109 80 112 Q72 109 71 100Z" fill="#2d2b2c"/><circle cx="76.5" cy="103" r="1.3" fill="#6b6668"/><circle cx="83.5" cy="103" r="1.3" fill="#6b6668"/><path d="M80 112 V117" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      ${glasses()}${brows(p)}${mouth(p)}
      </g>${spark}</svg>`;
  }

  // Dashboard cover art. Everything is vector, so it stays sharp at any size.
  // Halloween season (October, and November 1): a harvest moon, a plane with its contrail, bats and a bare tree. Outside the season the usual scene returns by itself.
  const halloween = (d = new Date()) => d.getMonth() === 9 || (d.getMonth() === 10 && d.getDate() === 1);
  const BAT = (x, y, k, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="#05101b"><path d="M0 0 C-4 -6,-10 -8,-18 -6 C-14 -3,-14 0,-11 3 C-8 1,-5 2,-3 6 C-2 3,-1 2,0 2 C1 2,2 3,3 6 C5 2,8 1,11 3 C14 0,14 -3,18 -6 C10 -8,4 -6,0 0Z"/></g>`;
  const HALLOWEEN_ART = `<svg class="cover-art" viewBox="0 0 1200 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      <defs><linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1626"/><stop offset=".55" stop-color="#16304f"/><stop offset="1" stop-color="#3b3a52"/></linearGradient>
        <radialGradient id="hw-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb35c" stop-opacity=".6"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
        <linearGradient id="hw-trail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient></defs>
      <rect width="1200" height="240" fill="url(#hw-sky)"/>
      <g fill="#fff"><circle cx="520" cy="30" r="1.3" opacity=".7"/><circle cx="640" cy="60" r="1" opacity=".5"/><circle cx="1130" cy="30" r="1.4" opacity=".8"/><circle cx="780" cy="22" r="1" opacity=".6"/></g>
      <circle cx="990" cy="108" r="190" fill="url(#hw-glow)"/><circle cx="990" cy="108" r="64" fill="#ffb961"/><circle cx="970" cy="92" r="10" fill="#f0a04a" opacity=".6"/><circle cx="1015" cy="128" r="13" fill="#f0a04a" opacity=".5"/><circle cx="1003" cy="78" r="6" fill="#f0a04a" opacity=".5"/>
      <path d="M470 124 C 640 124, 800 104, 940 80" stroke="url(#hw-trail)" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M470 132 C 640 132, 800 112, 940 88" stroke="url(#hw-trail)" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>
      <g transform="translate(946 79) rotate(-12) scale(1.45)" fill="#fff"><path d="M0 0 L-6 -3 L-18 -3 L-22 -12 L-25 -12 L-22 -3 L-34 -2 L-37 -6 L-39 -6 L-38 0 L-39 6 L-37 6 L-34 2 L-22 3 L-25 12 L-22 12 L-18 3 L-6 3 Z"/></g>
      ${BAT(1090, 44, 1.2, 8)}${BAT(1150, 92, .9, -6)}${BAT(800, 40, .8, 4)}
      <path d="M0 205 C 150 175, 300 215, 470 195 S 800 170, 960 200 S 1120 205, 1200 192 V240 H0Z" fill="#050e18"/>
      <g stroke="#050e18" stroke-width="5" stroke-linecap="round" fill="none"><path d="M640 200 V140 M640 168 L615 138 M640 156 L668 126 M640 140 L630 112 M615 138 L600 130 M668 126 L684 122"/></g></svg>`;
  // Winter season (from the day after Halloween, November 2, through January): northern lights over snowy pines with a jet and its contrail. Outside the season the usual scene returns by itself.
  const winter = (d = new Date()) => d.getMonth() === 11 || d.getMonth() === 0 || (d.getMonth() === 10 && d.getDate() >= 2);
  // The pieces that move are classed (two snow layers, three star groups, two aurora bands, the plane: eight moving parts, so the banner stays cheap);
  // css/style.css animates them, and they hold still for reduced motion, a hidden tab, or while the banner is scrolled out of view.
  const WINTER_ART = `<svg class="cover-art" viewBox="0 0 1200 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="wb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050f24"/><stop offset=".7" stop-color="#10284a"/><stop offset="1" stop-color="#1c3f63"/></linearGradient><linearGradient id="wb-au" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4dffb0" stop-opacity=".75"/><stop offset=".6" stop-color="#2fd0c0" stop-opacity=".35"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></linearGradient><linearGradient id="wb-trail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient></defs><rect width="1200" height="240" fill="url(#wb-sky)"/><g class="wau1"><path d="M380 170 C 520 60, 640 150, 760 70 S 1000 40, 1200 100 V 170 C 1050 120, 940 150, 800 120 S 560 200, 380 170Z" fill="url(#wb-au)"/></g><g class="wau2"><path d="M520 190 C 640 100, 760 170, 880 90 S 1080 80, 1200 130 V190Z" fill="url(#wb-au)" opacity=".55"/></g><g class="wstars" fill="#fff"><g class="wg0"><circle cx="673" cy="12" r="0.9" opacity="0.93"/><circle cx="1131" cy="120" r="1.3" opacity="0.83"/><circle cx="704" cy="28" r="1.2" opacity="0.54"/><circle cx="381" cy="20" r="1.0" opacity="0.41"/><circle cx="894" cy="2" r="1.5" opacity="0.75"/><circle cx="956" cy="110" r="1.2" opacity="0.46"/><circle cx="1047" cy="36" r="1.6" opacity="0.43"/><circle cx="1055" cy="64" r="1.5" opacity="0.87"/><circle cx="1163" cy="8" r="0.6" opacity="0.56"/><circle cx="496" cy="48" r="1.1" opacity="0.54"/><circle cx="954" cy="58" r="1.2" opacity="0.98"/><circle cx="910" cy="65" r="1.2" opacity="0.63"/><circle cx="483" cy="8" r="0.5" opacity="0.90"/><circle cx="1195" cy="31" r="1.3" opacity="0.66"/><circle cx="757" cy="45" r="0.8" opacity="0.93"/><circle cx="947" cy="43" r="1.4" opacity="0.59"/><circle cx="415" cy="35" r="0.7" opacity="0.41"/><circle cx="757" cy="58" r="1.1" opacity="0.85"/><circle cx="883" cy="83" r="1.6" opacity="0.74"/><circle cx="653" cy="95" r="1.5" opacity="0.79"/></g><g class="wg1"><circle cx="961" cy="111" r="1.6" opacity="0.87"/><circle cx="819" cy="66" r="1.5" opacity="0.74"/><circle cx="1117" cy="123" r="0.9" opacity="0.81"/><circle cx="948" cy="135" r="0.7" opacity="0.53"/><circle cx="996" cy="19" r="0.9" opacity="0.83"/><circle cx="417" cy="92" r="0.8" opacity="0.75"/><circle cx="946" cy="61" r="1.5" opacity="0.80"/><circle cx="976" cy="136" r="1.5" opacity="0.51"/><circle cx="1151" cy="130" r="1.6" opacity="0.57"/><circle cx="425" cy="7" r="0.6" opacity="0.78"/><circle cx="1012" cy="144" r="1.4" opacity="0.76"/><circle cx="785" cy="18" r="0.6" opacity="0.45"/><circle cx="1093" cy="7" r="1.4" opacity="0.59"/><circle cx="407" cy="26" r="1.4" opacity="0.85"/><circle cx="1093" cy="102" r="1.1" opacity="0.92"/><circle cx="1088" cy="24" r="1.5" opacity="0.80"/><circle cx="854" cy="122" r="1.3" opacity="0.91"/><circle cx="804" cy="58" r="1.1" opacity="0.55"/><circle cx="639" cy="90" r="1.2" opacity="0.78"/><circle cx="699" cy="52" r="1.0" opacity="0.48"/></g><g class="wg2"><circle cx="550" cy="36" r="1.5" opacity="0.46"/><circle cx="1096" cy="41" r="1.3" opacity="0.66"/><circle cx="1099" cy="17" r="0.9" opacity="0.95"/><circle cx="1157" cy="105" r="0.7" opacity="0.47"/><circle cx="1163" cy="82" r="1.2" opacity="0.87"/><circle cx="586" cy="33" r="1.2" opacity="0.78"/><circle cx="1040" cy="16" r="1.6" opacity="0.70"/><circle cx="970" cy="23" r="0.7" opacity="0.97"/><circle cx="543" cy="4" r="1.1" opacity="0.74"/><circle cx="764" cy="121" r="1.4" opacity="0.71"/><circle cx="1038" cy="26" r="0.6" opacity="0.84"/><circle cx="670" cy="52" r="0.7" opacity="0.78"/><circle cx="710" cy="136" r="1.5" opacity="0.41"/><circle cx="584" cy="129" r="1.5" opacity="0.59"/><circle cx="1052" cy="122" r="1.4" opacity="0.98"/><circle cx="1049" cy="70" r="1.5" opacity="0.90"/><circle cx="1090" cy="122" r="0.7" opacity="0.74"/><circle cx="957" cy="116" r="0.9" opacity="0.55"/><circle cx="848" cy="24" r="0.8" opacity="0.47"/><circle cx="507" cy="8" r="1.1" opacity="0.63"/></g></g><path d="M0 206 C180 190 360 210 560 200 S980 190 1200 204 V240H0Z" fill="#dce8f4"/><path d="M0 226 C200 214 420 230 640 222 S1000 214 1200 226 V240H0Z" fill="#fff"/><g fill="#0b1c30"><path d="M600 174 L592.44 187.6 L607.56 187.6Z"/><path d="M600 183.6 L589.08 197.2 L610.92 197.2Z"/><path d="M600 193.2 L585.72 206.79999999999998 L614.28 206.79999999999998Z"/><path d="M600 202.8 L582.36 216.4 L617.64 216.4Z"/><rect x="598" y="210" width="4" height="8"/></g><g fill="#0b1c30"><path d="M640 170 L631.117 185.98 L648.883 185.98Z"/><path d="M640 181.28 L627.169 197.26 L652.831 197.26Z"/><path d="M640 192.56 L623.221 208.54 L656.779 208.54Z"/><path d="M640 203.84 L619.273 219.82 L660.727 219.82Z"/><rect x="638" y="213" width="4" height="8"/></g><g fill="#0b1c30"><path d="M690 166 L679.794 184.36 L700.206 184.36Z"/><path d="M690 178.96 L675.258 197.32000000000002 L704.742 197.32000000000002Z"/><path d="M690 191.92 L670.722 210.28 L709.278 210.28Z"/><path d="M690 204.88 L666.186 223.24 L713.814 223.24Z"/><rect x="688" y="216" width="4" height="8"/></g><g fill="#0b1c30"><path d="M760 153 L748.471 173.74 L771.529 173.74Z"/><path d="M760 167.64 L743.347 188.38 L776.653 188.38Z"/><path d="M760 182.28 L738.223 203.02 L781.777 203.02Z"/><path d="M760 196.92000000000002 L733.099 217.66000000000003 L786.901 217.66000000000003Z"/><rect x="758" y="210" width="4" height="8"/></g><g fill="#0b1c30"><path d="M830 175 L822.062 189.28 L837.938 189.28Z"/><path d="M830 185.08 L818.534 199.36 L841.466 199.36Z"/><path d="M830 195.16 L815.006 209.44 L844.994 209.44Z"/><path d="M830 205.24 L811.478 219.52 L848.522 219.52Z"/><rect x="828" y="213" width="4" height="8"/></g><g fill="#0b1c30"><path d="M900 171 L890.739 187.66 L909.261 187.66Z"/><path d="M900 182.76 L886.623 199.42 L913.377 199.42Z"/><path d="M900 194.52 L882.507 211.18 L917.493 211.18Z"/><path d="M900 206.28 L878.391 222.94 L921.609 222.94Z"/><rect x="898" y="216" width="4" height="8"/></g><g fill="#0b1c30"><path d="M960 158 L949.416 177.04 L970.584 177.04Z"/><path d="M960 171.44 L944.712 190.48 L975.288 190.48Z"/><path d="M960 184.88 L940.008 203.92 L979.992 203.92Z"/><path d="M960 198.32 L935.304 217.35999999999999 L984.696 217.35999999999999Z"/><rect x="958" y="210" width="4" height="8"/></g><g fill="#0b1c30"><path d="M1030 154 L1018.093 175.42000000000002 L1041.907 175.42000000000002Z"/><path d="M1030 169.12 L1012.801 190.54000000000002 L1047.199 190.54000000000002Z"/><path d="M1030 184.24 L1007.509 205.66000000000003 L1052.491 205.66000000000003Z"/><path d="M1030 199.36 L1002.217 220.78000000000003 L1057.783 220.78000000000003Z"/><rect x="1028" y="213" width="4" height="8"/></g><g fill="#0b1c30"><path d="M1090 176 L1081.684 190.96 L1098.316 190.96Z"/><path d="M1090 186.56 L1077.988 201.52 L1102.012 201.52Z"/><path d="M1090 197.12 L1074.292 212.08 L1105.708 212.08Z"/><path d="M1090 207.68 L1070.596 222.64000000000001 L1109.404 222.64000000000001Z"/><rect x="1088" y="216" width="4" height="8"/></g><g fill="#0b1c30"><path d="M1150 163 L1140.361 180.34 L1159.639 180.34Z"/><path d="M1150 175.24 L1136.077 192.58 L1163.923 192.58Z"/><path d="M1150 187.48 L1131.793 204.82 L1168.207 204.82Z"/><path d="M1150 199.72 L1127.509 217.06 L1172.491 217.06Z"/><rect x="1148" y="210" width="4" height="8"/></g><g class="wplane"><rect x="-700" y="-1.6" width="688" height="3.2" rx="1.6" fill="url(#wb-trail)"/><g fill="#fff" transform="scale(1.2)"><path d="M0 0 L-6 -3 L-18 -3 L-22 -12 L-25 -12 L-22 -3 L-34 -2 L-37 -6 L-39 -6 L-38 0 L-39 6 L-37 6 L-34 2 L-22 3 L-25 12 L-22 12 L-18 3 L-6 3 Z"/></g></g><g class="wsnow" fill="#fff"><g class="ws0"><circle cx="300" cy="95" r="1.2" opacity="0.53"/><circle cx="300" cy="-145" r="1.2" opacity="0.53"/><circle cx="838" cy="158" r="1.0" opacity="0.41"/><circle cx="838" cy="-82" r="1.0" opacity="0.41"/><circle cx="334" cy="193" r="1.0" opacity="0.60"/><circle cx="334" cy="-47" r="1.0" opacity="0.60"/><circle cx="744" cy="25" r="1.0" opacity="0.61"/><circle cx="744" cy="-215" r="1.0" opacity="0.61"/><circle cx="312" cy="6" r="1.0" opacity="0.47"/><circle cx="312" cy="-234" r="1.0" opacity="0.47"/><circle cx="527" cy="14" r="1.9" opacity="0.68"/><circle cx="527" cy="-226" r="1.9" opacity="0.68"/><circle cx="785" cy="139" r="1.2" opacity="0.74"/><circle cx="785" cy="-101" r="1.2" opacity="0.74"/><circle cx="523" cy="25" r="1.8" opacity="0.50"/><circle cx="523" cy="-215" r="1.8" opacity="0.50"/><circle cx="1009" cy="34" r="1.1" opacity="0.74"/><circle cx="1009" cy="-206" r="1.1" opacity="0.74"/><circle cx="1108" cy="65" r="2.2" opacity="0.43"/><circle cx="1108" cy="-175" r="2.2" opacity="0.43"/><circle cx="967" cy="227" r="1.0" opacity="0.49"/><circle cx="967" cy="-13" r="1.0" opacity="0.49"/><circle cx="1159" cy="52" r="2.1" opacity="0.63"/><circle cx="1159" cy="-188" r="2.1" opacity="0.63"/><circle cx="1036" cy="74" r="1.2" opacity="0.55"/><circle cx="1036" cy="-166" r="1.2" opacity="0.55"/><circle cx="942" cy="198" r="0.9" opacity="0.57"/><circle cx="942" cy="-42" r="0.9" opacity="0.57"/><circle cx="714" cy="166" r="1.8" opacity="0.46"/><circle cx="714" cy="-74" r="1.8" opacity="0.46"/><circle cx="943" cy="123" r="1.6" opacity="0.73"/><circle cx="943" cy="-117" r="1.6" opacity="0.73"/><circle cx="1164" cy="116" r="1.9" opacity="0.50"/><circle cx="1164" cy="-124" r="1.9" opacity="0.50"/><circle cx="1059" cy="53" r="1.5" opacity="0.45"/><circle cx="1059" cy="-187" r="1.5" opacity="0.45"/><circle cx="1048" cy="178" r="1.6" opacity="0.54"/><circle cx="1048" cy="-62" r="1.6" opacity="0.54"/><circle cx="1041" cy="36" r="1.2" opacity="0.51"/><circle cx="1041" cy="-204" r="1.2" opacity="0.51"/><circle cx="735" cy="90" r="0.9" opacity="0.42"/><circle cx="735" cy="-150" r="0.9" opacity="0.42"/><circle cx="844" cy="213" r="1.1" opacity="0.46"/><circle cx="844" cy="-27" r="1.1" opacity="0.46"/><circle cx="1199" cy="160" r="1.8" opacity="0.72"/><circle cx="1199" cy="-80" r="1.8" opacity="0.72"/><circle cx="348" cy="130" r="1.9" opacity="0.59"/><circle cx="348" cy="-110" r="1.9" opacity="0.59"/><circle cx="513" cy="126" r="1.9" opacity="0.49"/><circle cx="513" cy="-114" r="1.9" opacity="0.49"/><circle cx="851" cy="97" r="2.0" opacity="0.59"/><circle cx="851" cy="-143" r="2.0" opacity="0.59"/><circle cx="715" cy="172" r="1.4" opacity="0.43"/><circle cx="715" cy="-68" r="1.4" opacity="0.43"/><circle cx="843" cy="119" r="2.0" opacity="0.49"/><circle cx="843" cy="-121" r="2.0" opacity="0.49"/><circle cx="897" cy="161" r="2.0" opacity="0.58"/><circle cx="897" cy="-79" r="2.0" opacity="0.58"/><circle cx="731" cy="153" r="1.0" opacity="0.54"/><circle cx="731" cy="-87" r="1.0" opacity="0.54"/><circle cx="546" cy="198" r="0.8" opacity="0.49"/><circle cx="546" cy="-42" r="0.8" opacity="0.49"/><circle cx="373" cy="31" r="1.9" opacity="0.65"/><circle cx="373" cy="-209" r="1.9" opacity="0.65"/><circle cx="788" cy="229" r="1.7" opacity="0.73"/><circle cx="788" cy="-11" r="1.7" opacity="0.73"/><circle cx="706" cy="11" r="1.0" opacity="0.46"/><circle cx="706" cy="-229" r="1.0" opacity="0.46"/></g><g class="ws1"><circle cx="749" cy="106" r="2.5" opacity="0.69"/><circle cx="749" cy="-134" r="2.5" opacity="0.69"/><circle cx="993" cy="208" r="2.3" opacity="0.66"/><circle cx="993" cy="-32" r="2.3" opacity="0.66"/><circle cx="1155" cy="54" r="1.7" opacity="0.74"/><circle cx="1155" cy="-186" r="1.7" opacity="0.74"/><circle cx="981" cy="112" r="1.7" opacity="0.81"/><circle cx="981" cy="-128" r="1.7" opacity="0.81"/><circle cx="640" cy="144" r="2.9" opacity="0.81"/><circle cx="640" cy="-96" r="2.9" opacity="0.81"/><circle cx="642" cy="229" r="2.7" opacity="0.64"/><circle cx="642" cy="-11" r="2.7" opacity="0.64"/><circle cx="969" cy="103" r="1.2" opacity="0.71"/><circle cx="969" cy="-137" r="1.2" opacity="0.71"/><circle cx="377" cy="169" r="1.4" opacity="0.65"/><circle cx="377" cy="-71" r="1.4" opacity="0.65"/><circle cx="1058" cy="55" r="1.7" opacity="0.73"/><circle cx="1058" cy="-185" r="1.7" opacity="0.73"/><circle cx="549" cy="117" r="1.3" opacity="0.53"/><circle cx="549" cy="-123" r="1.3" opacity="0.53"/><circle cx="983" cy="97" r="1.6" opacity="0.63"/><circle cx="983" cy="-143" r="1.6" opacity="0.63"/><circle cx="344" cy="86" r="1.7" opacity="0.78"/><circle cx="344" cy="-154" r="1.7" opacity="0.78"/><circle cx="1159" cy="155" r="0.9" opacity="0.75"/><circle cx="1159" cy="-85" r="0.9" opacity="0.75"/><circle cx="975" cy="140" r="1.7" opacity="0.68"/><circle cx="975" cy="-100" r="1.7" opacity="0.68"/><circle cx="1021" cy="109" r="1.4" opacity="0.64"/><circle cx="1021" cy="-131" r="1.4" opacity="0.64"/><circle cx="1069" cy="216" r="1.5" opacity="0.67"/><circle cx="1069" cy="-24" r="1.5" opacity="0.67"/><circle cx="360" cy="26" r="2.9" opacity="0.80"/><circle cx="360" cy="-214" r="2.9" opacity="0.80"/><circle cx="798" cy="208" r="2.1" opacity="0.69"/><circle cx="798" cy="-32" r="2.1" opacity="0.69"/><circle cx="579" cy="58" r="2.4" opacity="0.72"/><circle cx="579" cy="-182" r="2.4" opacity="0.72"/><circle cx="588" cy="45" r="2.1" opacity="0.55"/><circle cx="588" cy="-195" r="2.1" opacity="0.55"/><circle cx="662" cy="29" r="1.3" opacity="0.52"/><circle cx="662" cy="-211" r="1.3" opacity="0.52"/><circle cx="892" cy="138" r="1.7" opacity="0.57"/><circle cx="892" cy="-102" r="1.7" opacity="0.57"/><circle cx="426" cy="112" r="0.8" opacity="0.52"/><circle cx="426" cy="-128" r="0.8" opacity="0.52"/><circle cx="839" cy="180" r="2.1" opacity="0.73"/><circle cx="839" cy="-60" r="2.1" opacity="0.73"/><circle cx="869" cy="100" r="1.6" opacity="0.84"/><circle cx="869" cy="-140" r="1.6" opacity="0.84"/><circle cx="882" cy="81" r="2.9" opacity="0.69"/><circle cx="882" cy="-159" r="2.9" opacity="0.69"/><circle cx="880" cy="77" r="1.7" opacity="0.65"/><circle cx="880" cy="-163" r="1.7" opacity="0.65"/><circle cx="386" cy="152" r="3.0" opacity="0.66"/><circle cx="386" cy="-88" r="3.0" opacity="0.66"/><circle cx="1102" cy="204" r="0.8" opacity="0.50"/><circle cx="1102" cy="-36" r="0.8" opacity="0.50"/><circle cx="588" cy="44" r="2.9" opacity="0.59"/><circle cx="588" cy="-196" r="2.9" opacity="0.59"/></g></g></svg>`;
  // The usual scene, also drawn across the top of the sign-in panel: terrain from above, with an aircraft on a course line through three waypoints. css/style.css colors the pieces, so it follows the theme.
  const CHART_ART = `<svg class="cover-art" viewBox="0 0 1200 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
<rect width="1200" height="240" class="t1"/>
<path class="t0" d="M0 196C90 176 150 214 250 204S420 168 520 188S640 236 700 240H0Z"/>
<path class="t2" d="M560 0C548 40 590 74 640 84S720 128 780 124S868 82 930 92S1010 150 1080 146S1170 116 1200 124V0Z"/>
<path class="t3" d="M690 0C684 26 712 48 752 52S812 84 850 66S900 30 948 40S1030 98 1084 88S1156 58 1200 66V0Z"/>
<path class="t2" d="M40 0C54 44 120 66 190 58S300 92 360 60S420 20 414 0Z"/>
<g class="tl" fill="none" stroke-width="1.2"><path d="M622 0C614 34 650 60 696 66S768 106 816 94S884 54 940 64S1020 124 1082 116S1164 86 1200 94"/><path d="M760 0C760 18 784 30 804 28S866 6 890 0"/><path d="M1010 0C1016 34 1052 60 1090 54S1160 24 1200 32"/><path d="M500 0C490 60 548 104 610 116S716 158 782 156S880 116 934 124S1010 182 1080 178S1168 150 1200 156"/><path d="M96 0C112 28 160 40 200 34S290 58 330 34S362 10 360 0"/></g>
<g class="crs" fill="none" stroke-width="4" stroke-linejoin="round"><path d="M0 150L360 128L640 176L900 100L1200 20"/></g>
<g class="wpt" stroke-width="2.5"><path d="M640 162L644 172L654 176L644 180L640 190L636 180L626 176L636 172Z"/><path d="M360 114L364 124L374 128L364 132L360 142L356 132L346 128L356 124Z"/><path d="M900 86L904 96L914 100L904 104L900 114L896 104L886 100L896 96Z"/></g>
<g class="jet" transform="translate(796 131) rotate(-16) scale(1.15)"><path d="M0 0L-6-3L-18-3L-22-12L-25-12L-22-3L-34-2L-37-6L-39-6L-38 0L-39 6L-37 6L-34 2L-22 3L-25 12L-22 12L-18 3L-6 3Z"/></g>
</svg>`;
  function scene(coverImage, forceHalloween) {
    const season = coverImage ? '' : forceHalloween === 'winter' ? 'winter' : forceHalloween !== undefined ? (forceHalloween ? 'halloween' : '') : halloween() ? 'halloween' : winter() ? 'winter' : '';      // a custom cover image always wins
    const art = season === 'halloween' ? HALLOWEEN_ART : season === 'winter' ? WINTER_ART : coverImage
      ? `<img class="cover-photo" src="${coverImage}" alt="">`
      : CHART_ART;
    return `<div class="cover${season ? ' ' + season : ''}">${art}<div class="cover-shade"></div><div class="cover-body"><div class="cover-text" id="cover-text"></div><div class="scene-slot" id="scene-slot"></div></div></div>`;
  }

  const timers = [];
  const stop = () => { while (timers.length) clearInterval(timers.pop()); };
  const hash = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); };
  const pick = (arr, seed) => arr[hash(seed) % arr.length];

  function mount(el, { pose: p = 'idle', msg = '', scale = 4 } = {}) {
    el.innerHTML = `<div class="mascot">${sprite(p, scale)}${msg ? `<div class="bubble">${msg}</div>` : ''}</div>`;
    if (p === 'idle') {
      const svg = () => el.querySelector('.sprite');
      timers.push(setInterval(() => {
        const s = svg(); if (!s) return;
        s.outerHTML = sprite('blink', scale);
        setTimeout(() => { const t = svg(); if (t) t.outerHTML = sprite('idle', scale); }, 170);
      }, 3600));
    }
  }

  const lines = {
    correct: ['Correct. Well reasoned.', 'On target.', 'Nice work, Doc.', 'That is the one.', 'Solid.', 'Cleared for the next one.'],
    wrong: ['Not quite. Read the explanation, then regroup.', 'Review it and move on. The next one is yours.', 'Every miss is useful before the boards.', 'Better to learn it here than on exam day.'],
    tips: ['Rule out what you can first.', 'Trust your first read.', 'Read the last line of the stem twice.', 'Slow is smooth, smooth is fast.']
  };
  // Stress Free mode: the dashboard hides the scores and Pulse offers one of these instead. Written for this app, so none is a borrowed quote.
  const quotes = [
    'You do not have to know it all today. You just have to learn a little more than yesterday.',
    'Steady beats fast. One question at a time gets you there.',
    'A wrong answer here is a lesson you will not need to learn on exam day.',
    'You have trained for harder things than this. Take a breath and begin.',
    'Progress is quiet. It is happening even when you cannot see it.',
    'Rest is part of studying. Your brain files things away while you sleep.',
    'Ten focused minutes beat an hour of worrying.',
    'You belong here. Keep showing up and the knowledge follows.',
    'Do the next question. That is the whole plan for right now.',
    'Nobody remembers everything. Good doctors know where to look and keep learning.',
    'Be kind to yourself. You would encourage a colleague, so encourage yourself.',
    'Small reviews, done often, add up faster than one heroic night.',
    'Curiosity first, scores later. Ask why the answer is the answer.',
    'Every question you attempt makes the next one easier.',
    'The goal today is to learn something, not to be perfect.',
    'Calm minds recall more. Unclench your jaw, drop your shoulders, and go.',
    'You are building a skill that will help real people. That is worth the effort.',
    'Bad day? Do five questions, then go for a walk. That still counts.',
    'Trust the work you have already put in.',
    'Flying is learned in small, careful steps. So is medicine.',
    'It is fine to be tired. It is fine to take a break and come back.',
    'You are allowed to be a work in progress.',
    'Learn it once, review it again, and it becomes yours.',
    'Breathe in, breathe out. Then pick one topic and begin.',
    'Confidence comes from practice, and practice starts with the next question.',
    'Missing a question is just information. Use it and move on.',
    'You have more time than your worry tells you.',
    'Look how far you have come. Keep the pace that feels sustainable.',
    'Clear skies take patience. Keep climbing.',
    'Today only needs a little. Do a little, and call it a good day.'
  ];
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => document.body.classList.toggle('tab-hidden', document.hidden));
  // the banner's motion also pauses while it is scrolled out of view
  if (typeof MutationObserver !== 'undefined' && typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('offscreen', !e.isIntersecting)), { threshold: 0 });
    new MutationObserver(() => document.querySelectorAll('.cover.winter:not([data-watched])').forEach(c => { c.dataset.watched = '1'; io.observe(c); })).observe(document.documentElement, { childList: true, subtree: true });
  }      // the banner's motion pauses while the tab is not showing
  return { sprite, scene, chart: CHART_ART, halloween, winter, mount, stop, pick, lines, quotes };
})();
