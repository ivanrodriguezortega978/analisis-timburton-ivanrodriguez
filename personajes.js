// ============================================================
//  ILUSTRACIONES SVG
//  PERSONAJES: cada función devuelve el dibujo de un personaje
//  (lienzo de 200 x 460). DECORADO: objetos del pasillo.
//  Son dibujos propios inspirados en las películas.
// ============================================================

const PIEL_PALIDA = "#d3d8bd";

const PERSONAJES = {
  bitelchus: () => `
<svg viewBox="0 0 200 460" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="bj-rayas" width="22" height="22" patternUnits="userSpaceOnUse">
      <rect width="22" height="22" fill="#efeadb"/><rect width="11" height="22" fill="#151515"/>
    </pattern>
  </defs>
  <ellipse cx="100" cy="452" rx="72" ry="8" fill="#000" opacity=".35"/>
  <path d="M72 300 L66 438 L94 438 L99 300Z" fill="url(#bj-rayas)" stroke="#111" stroke-width="2"/>
  <path d="M101 300 L106 438 L134 438 L128 300Z" fill="url(#bj-rayas)" stroke="#111" stroke-width="2"/>
  <path d="M56 438 Q60 426 80 429 L96 432 L96 446 L54 446Z" fill="#1b1b1b"/>
  <path d="M104 432 L122 429 Q142 426 146 438 L148 446 L104 446Z" fill="#1b1b1b"/>
  <path d="M58 160 Q30 210 34 280 L52 282 Q52 222 74 184Z" fill="url(#bj-rayas)" stroke="#111" stroke-width="2"/>
  <path d="M142 160 Q178 190 180 148 L164 138 Q160 172 128 184Z" fill="url(#bj-rayas)" stroke="#111" stroke-width="2"/>
  <path d="M35 282 l-5 18 M41 283 l-2 20 M47 283 l2 19 M52 281 l6 15" stroke="${PIEL_PALIDA}" stroke-width="5" stroke-linecap="round"/>
  <path d="M166 140 l-8 -17 M172 137 l-1 -21 M178 138 l5 -18 M182 145 l11 -10" stroke="${PIEL_PALIDA}" stroke-width="5" stroke-linecap="round"/>
  <path d="M56 152 Q100 136 144 152 L156 312 Q100 326 44 312Z" fill="url(#bj-rayas)" stroke="#111" stroke-width="3"/>
  <path d="M84 150 L100 214 L116 150Z" fill="#cfcabb"/>
  <path d="M84 150 L100 214 L72 178Z M116 150 L100 214 L128 178Z" fill="#111" opacity=".6"/>
  <path d="M96 156 L104 156 L108 206 L100 218 L92 206Z" fill="#111"/>
  <rect x="88" y="126" width="24" height="26" fill="#cdd2b6"/>
  <path d="M66 96 Q66 52 100 52 Q134 52 134 96 Q134 140 100 140 Q66 140 66 96Z" fill="${PIEL_PALIDA}"/>
  <circle cx="76" cy="112" r="6" fill="#8fa26a" opacity=".6"/>
  <circle cx="125" cy="82" r="5" fill="#8fa26a" opacity=".55"/>
  <circle cx="118" cy="124" r="4" fill="#8fa26a" opacity=".5"/>
  <ellipse cx="86" cy="92" rx="12" ry="10" fill="#5b3f63" opacity=".85"/>
  <ellipse cx="114" cy="92" rx="12" ry="10" fill="#5b3f63" opacity=".85"/>
  <circle cx="87" cy="93" r="4.5" fill="#f4f0dc"/><circle cx="113" cy="93" r="4.5" fill="#f4f0dc"/>
  <circle cx="88" cy="94" r="2.2" fill="#111"/><circle cx="114" cy="94" r="2.2" fill="#111"/>
  <path d="M73 79 L96 86 M127 79 L104 86" stroke="#55604a" stroke-width="4" stroke-linecap="round"/>
  <path d="M78 114 Q100 136 124 112 Q100 124 78 114Z" fill="#3a2a1c"/>
  <path d="M83 116 L87 122 M91 119 L93 125 M100 121 L101 127 M108 120 L107 126 M117 116 L113 122" stroke="#d7c46a" stroke-width="3"/>
  <path d="M60 94 L42 70 L64 72 L48 42 L74 56 L70 24 L90 46 L100 14 L110 46 L130 24 L126 56 L152 42 L136 72 L158 70 L140 94 Q138 60 100 58 Q62 60 60 94Z" fill="#e4e8d0" stroke="#9fb07c" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`,

  alicia: () => `
<svg viewBox="0 0 200 460" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="452" rx="66" ry="8" fill="#000" opacity=".35"/>
  <path d="M62 84 Q54 160 68 214 L132 214 Q146 160 138 84Z" fill="#e3c77c"/>
  <rect x="81" y="330" width="14" height="104" fill="#f2efe6"/>
  <rect x="105" y="330" width="14" height="104" fill="#f2efe6"/>
  <path d="M74 434 L96 434 L96 446 L70 446Z M104 434 L126 434 L130 446 L104 446Z" fill="#141414"/>
  <path d="M72 162 Q100 150 128 162 L158 340 Q100 358 42 340Z" fill="#7fb0d8" stroke="#4f7fa8" stroke-width="2"/>
  <path d="M80 200 L120 200 L132 332 Q100 342 68 332Z" fill="#f4f1ea"/>
  <path d="M80 200 Q100 210 120 200" stroke="#d8d2c6" stroke-width="2" fill="none"/>
  <path d="M74 168 Q52 220 60 272" stroke="#7fb0d8" stroke-width="17" stroke-linecap="round" fill="none"/>
  <path d="M126 168 Q152 206 144 236" stroke="#7fb0d8" stroke-width="17" stroke-linecap="round" fill="none"/>
  <circle cx="61" cy="278" r="8" fill="#f3dcc6"/>
  <circle cx="144" cy="242" r="8" fill="#f3dcc6"/>
  <path d="M138 218 L150 218 L150 228 Q158 236 156 256 L132 256 Q130 236 138 228Z" fill="#a7d3c7" opacity=".9" stroke="#5f8f84" stroke-width="2"/>
  <rect x="134" y="238" width="20" height="10" fill="#f2e9cf"/>
  <text x="144" y="246" font-size="5.2" text-anchor="middle" font-family="Georgia,serif" fill="#333">BÉBEME</text>
  <rect x="93" y="136" width="14" height="26" fill="#f3dcc6"/>
  <ellipse cx="100" cy="104" rx="30" ry="36" fill="#f6e1cd"/>
  <ellipse cx="88" cy="104" rx="8" ry="9" fill="#fff"/><ellipse cx="112" cy="104" rx="8" ry="9" fill="#fff"/>
  <circle cx="89" cy="105" r="5" fill="#4f7fa8"/><circle cx="111" cy="105" r="5" fill="#4f7fa8"/>
  <circle cx="89" cy="105" r="2.2" fill="#111"/><circle cx="111" cy="105" r="2.2" fill="#111"/>
  <path d="M80 97 Q88 92 96 97 M104 97 Q112 92 120 97" stroke="#7a6a5a" stroke-width="2" fill="none"/>
  <path d="M93 124 Q100 128 107 124" stroke="#c9747a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M68 108 Q64 62 100 62 Q136 62 132 108 Q124 78 100 76 Q78 78 68 108Z" fill="#e3c77c"/>
  <path d="M70 84 Q100 60 130 84" stroke="#1a1a1a" stroke-width="5" fill="none"/>
</svg>`,

  eduardo: () => `
<svg viewBox="0 0 200 460" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="452" rx="70" ry="8" fill="#000" opacity=".35"/>
  <path d="M74 296 L70 436 L96 436 L99 296Z M101 296 L104 436 L130 436 L126 296Z" fill="#1c1a1f"/>
  <path d="M70 330 L98 334 M72 370 L97 372 M103 334 L128 330 M103 372 L127 370" stroke="#46414c" stroke-width="5"/>
  <path d="M64 436 L98 436 L98 448 L60 448Z M102 436 L136 436 L140 448 L102 448Z" fill="#0d0c0e"/>
  <path d="M62 156 Q100 140 138 156 L146 304 Q100 316 54 304Z" fill="#1f1d22" stroke="#0d0c0e" stroke-width="3"/>
  <path d="M64 180 L136 214 M64 214 L136 180 M60 250 L140 250 M58 280 L142 280" stroke="#3c3842" stroke-width="7"/>
  <rect x="94" y="192" width="12" height="10" fill="#9aa1a8"/><rect x="94" y="244" width="12" height="12" fill="#9aa1a8"/><rect x="94" y="274" width="12" height="12" fill="#9aa1a8"/>
  <path d="M66 164 Q44 214 60 262" stroke="#1f1d22" stroke-width="20" stroke-linecap="round" fill="none"/>
  <path d="M134 164 Q160 206 144 254" stroke="#1f1d22" stroke-width="20" stroke-linecap="round" fill="none"/>
  <g stroke="#c3c8cf" stroke-width="3.2" stroke-linecap="round">
    <path d="M60 266 L36 296 M60 266 L48 306 M60 266 L62 310 M60 266 L76 304 M60 266 L30 276 M60 266 L84 288"/>
    <path d="M144 258 L168 290 M144 258 L156 302 M144 258 L140 306 M144 258 L126 298 M144 258 L172 266 M144 258 L120 282"/>
  </g>
  <circle cx="60" cy="266" r="6" fill="#4a4f55"/><circle cx="144" cy="258" r="6" fill="#4a4f55"/>
  <rect x="91" y="128" width="18" height="26" fill="#e6e1dc"/>
  <path d="M72 98 Q72 58 100 58 Q128 58 128 98 Q128 138 100 142 Q72 138 72 98Z" fill="#ece8e2"/>
  <path d="M80 86 L86 100 M118 112 L124 102 M96 126 L104 120 M110 80 L116 84" stroke="#b39a9e" stroke-width="1.6"/>
  <ellipse cx="88" cy="98" rx="10" ry="8" fill="#6a5a70" opacity=".6"/><ellipse cx="112" cy="98" rx="10" ry="8" fill="#6a5a70" opacity=".6"/>
  <circle cx="88" cy="99" r="4" fill="#1a1a1a"/><circle cx="112" cy="99" r="4" fill="#1a1a1a"/>
  <path d="M78 86 Q86 80 96 88 M122 86 Q114 80 104 88" stroke="#1a1a1a" stroke-width="3" fill="none"/>
  <path d="M92 124 Q100 120 108 124" stroke="#4b3a48" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M66 104 L48 84 L64 80 L44 56 L70 62 L60 30 L84 48 L88 16 L102 42 L116 12 L120 44 L142 24 L134 56 L160 52 L140 74 L158 86 L134 92 Q132 66 100 64 Q70 66 66 104Z" fill="#0f0e10" stroke="#2a2830" stroke-width="2" stroke-linejoin="round"/>
</svg>`,

  emily: () => `
<svg viewBox="0 0 200 460" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="452" rx="76" ry="8" fill="#000" opacity=".3"/>
  <path d="M74 66 Q30 140 26 262 Q22 362 30 442 L46 428 L58 446 L72 430 L62 300 Q66 180 98 66Z" fill="#e9eef2" opacity=".42"/>
  <path d="M64 92 Q46 172 58 252 Q70 232 74 182 L126 182 Q130 232 142 252 Q154 172 136 92Z" fill="#26304a"/>
  <path d="M74 170 Q100 160 126 170 L134 230 Q168 330 172 440 L156 430 L146 446 L132 432 L118 448 L104 432 L90 448 L78 432 L64 446 L52 430 L30 440 Q36 330 66 230Z" fill="#e4e9ec" stroke="#b8c4cc" stroke-width="2"/>
  <path d="M60 300 Q100 312 140 300 M50 360 Q100 374 152 360" stroke="#c9d3da" stroke-width="2" fill="none"/>
  <path d="M76 150 Q100 140 124 150 L126 172 Q100 182 74 172Z" fill="#9db6cc"/>
  <path d="M76 160 Q56 210 78 252" stroke="#9db6cc" stroke-width="10" fill="none" stroke-linecap="round"/>
  <g stroke="#5b4a3a" stroke-width="2"><path d="M84 256 L96 232 M86 258 L104 236 M88 258 L88 232"/></g>
  <circle cx="96" cy="230" r="6" fill="#6b4f6e"/><circle cx="105" cy="234" r="5" fill="#7a6a4e"/><circle cx="88" cy="229" r="5" fill="#584865"/>
  <g stroke="#eef0ea" stroke-linecap="round" fill="none">
    <path d="M124 160 L144 208" stroke-width="5"/>
    <path d="M143 210 L147 258 M147 210 L153 256" stroke-width="3"/>
    <path d="M150 260 l-4 14 M152 260 l0 15 M154 259 l4 13 M156 257 l7 9" stroke-width="2"/>
  </g>
  <circle cx="145" cy="209" r="4" fill="#eef0ea"/>
  <rect x="93" y="128" width="14" height="24" fill="#9db6cc"/>
  <path d="M72 96 Q72 58 100 58 Q128 58 128 96 Q128 136 100 140 Q72 136 72 96Z" fill="#a9c1d6"/>
  <ellipse cx="88" cy="96" rx="10" ry="12" fill="#f4f6f8"/><ellipse cx="112" cy="96" rx="10" ry="12" fill="#f4f6f8"/>
  <circle cx="88" cy="98" r="5.5" fill="#1a2033"/><circle cx="112" cy="98" r="5.5" fill="#1a2033"/>
  <path d="M77 90 Q88 80 99 90 M101 90 Q112 80 123 90" stroke="#3b4a66" stroke-width="3" fill="none"/>
  <path d="M78 86 l-4 -5 M84 83 l-2 -6 M116 83 l2 -6 M122 86 l4 -5" stroke="#1a2033" stroke-width="1.8"/>
  <path d="M92 124 Q100 130 108 124 Q100 127 92 124Z" fill="#33415c" stroke="#33415c" stroke-width="2"/>
  <path d="M70 100 Q64 54 100 54 Q136 54 130 100 Q122 70 104 68 Q86 72 70 100Z" fill="#26304a"/>
  <path d="M74 66 Q100 46 126 66" stroke="#e9eef2" stroke-width="5" fill="none"/>
  <circle cx="82" cy="60" r="4" fill="#e9eef2"/><circle cx="100" cy="53" r="4" fill="#e9eef2"/><circle cx="118" cy="60" r="4" fill="#e9eef2"/>
</svg>`,

  jack: () => `
<svg viewBox="0 0 200 460" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="jk-rayas" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="#141414"/><rect width="1.4" height="9" fill="#d8d6cc"/>
    </pattern>
  </defs>
  <ellipse cx="100" cy="452" rx="60" ry="7" fill="#000" opacity=".35"/>
  <path d="M86 280 L82 440 L91 440 L96 280Z M104 280 L109 440 L118 440 L114 280Z" fill="url(#jk-rayas)"/>
  <path d="M82 440 Q60 446 50 436 L58 448 L92 448 L91 440Z M118 440 Q140 446 150 436 L142 448 L108 448 L109 440Z" fill="#111"/>
  <path d="M78 150 Q100 140 122 150 L120 292 L106 334 L100 300 L94 334 L80 292Z" fill="url(#jk-rayas)" stroke="#000" stroke-width="2"/>
  <path d="M80 158 Q50 200 42 252" stroke="url(#jk-rayas)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M120 158 Q160 136 168 92" stroke="url(#jk-rayas)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M42 254 l-8 26 M44 256 l-1 30 M46 256 l7 27 M40 252 l-14 18" stroke="#f4f2ea" stroke-width="3" stroke-linecap="round"/>
  <path d="M168 90 l-12 -24 M170 88 l0 -30 M172 90 l12 -24 M172 94 l20 -12" stroke="#f4f2ea" stroke-width="3" stroke-linecap="round"/>
  <rect x="96" y="124" width="8" height="28" fill="#f4f2ea"/>
  <path d="M100 152 Q86 138 70 144 Q76 150 72 156 Q80 152 86 160 Q92 152 100 156 Q108 152 114 160 Q120 152 128 156 Q124 150 130 144 Q114 138 100 152Z" fill="#111"/>
  <path d="M60 82 Q60 34 100 34 Q140 34 140 82 Q140 128 100 132 Q60 128 60 82Z" fill="#f4f2ea"/>
  <path d="M70 72 Q82 56 96 72 Q90 94 74 88Z" fill="#111"/>
  <path d="M130 72 Q118 56 104 72 Q110 94 126 88Z" fill="#111"/>
  <path d="M97 96 l-2 6 M103 96 l2 6" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M66 104 Q100 134 134 104" stroke="#111" stroke-width="2.5" fill="none"/>
  <path d="M74 108 l-3 7 M84 114 l-2 8 M94 118 l-1 8 M104 118 l1 8 M114 115 l2 8 M124 109 l3 7" stroke="#111" stroke-width="2"/>
</svg>`
};

let _uid = 0;
const uid = p => `${p}${++_uid}`;

const DECORADO = {
  dispensador: { w: 110, h: 230, svg: () => `
<svg viewBox="0 0 110 230">
  <rect x="50" y="110" width="10" height="110" fill="#4a4a44"/><ellipse cx="55" cy="222" rx="34" ry="7" fill="#3a3a35"/>
  <rect x="10" y="20" width="90" height="96" rx="10" fill="#9e2b25" stroke="#5e1612" stroke-width="3"/>
  <rect x="18" y="30" width="74" height="34" fill="#f2e9cf"/>
  <text x="55" y="45" font-size="11" text-anchor="middle" font-family="Georgia,serif" fill="#2a2a2a">TOME SU</text>
  <text x="55" y="59" font-size="11" text-anchor="middle" font-family="Georgia,serif" fill="#2a2a2a">NÚMERO</text>
  <rect x="38" y="80" width="34" height="8" fill="#2a0d0b"/>
  <path d="M44 88 L66 88 L64 132 L46 128Z" fill="#f2e9cf"/>
  <text x="55" y="114" font-size="11" text-anchor="middle" font-family="Courier New,monospace" fill="#2a2a2a">13</text>
</svg>` },

  manual: { w: 120, h: 170, svg: () => `
<svg viewBox="0 0 120 170">
  <rect x="30" y="80" width="60" height="90" fill="#3d3a33"/><rect x="22" y="72" width="76" height="12" fill="#4b473e"/>
  <g transform="rotate(-8 60 40)">
    <rect x="24" y="8" width="72" height="62" rx="3" fill="#4f6b3a" stroke="#2e3f22" stroke-width="2"/>
    <g font-size="8.5" text-anchor="middle" fill="#e6dcae" font-family="Georgia,serif">
      <text x="60" y="28">MANUAL PARA</text><text x="60" y="40">LOS RECIÉN</text><text x="60" y="52">FALLECIDOS</text>
    </g>
  </g>
</svg>` },

  puerta: { w: 220, h: 380, yPared: 70, svg: ({ texto = "" }) => `
<svg viewBox="0 0 220 380">
  <rect width="220" height="380" fill="#2f281d"/>
  <rect x="14" y="14" width="192" height="366" fill="#6f6045"/>
  <rect x="30" y="200" width="160" height="160" fill="none" stroke="#5a4d36" stroke-width="4"/>
  <rect x="36" y="36" width="148" height="128" fill="#c7d2bf" opacity=".8"/>
  <g font-family="Georgia,serif" font-size="15" text-anchor="middle" fill="#262626" letter-spacing="1">
    ${texto.split("|").map((l, i, a) => `<text x="110" y="${100 - (a.length - 1) * 10 + i * 20}">${l}</text>`).join("")}
  </g>
  <circle cx="182" cy="226" r="8" fill="#c9b27a"/>
</svg>` },

  reloj: { w: 150, h: 175, yPared: -200, svg: () => `
<svg viewBox="0 0 150 175">
  <g transform="rotate(-14 75 75)">
    <circle cx="75" cy="75" r="62" fill="#e9dfc2" stroke="#6b5530" stroke-width="8"/>
    ${Array.from({ length: 12 }, (_, i) => `<line x1="75" y1="20" x2="75" y2="${i % 3 ? 28 : 34}" stroke="#333" stroke-width="${i % 3 ? 2 : 4}" transform="rotate(${i * 30} 75 75)"/>`).join("")}
    <path d="M75 75 L75 36" stroke="#222" stroke-width="4" stroke-linecap="round"/>
    <path d="M75 75 L104 90" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <circle cx="75" cy="75" r="5" fill="#222"/>
  </g>
  <path d="M42 128 Q48 166 58 140 Q64 174 74 136 Q80 150 86 134" fill="#e9dfc2" stroke="#6b5530" stroke-width="4"/>
</svg>` },

  mesaTe: { w: 240, h: 180, svg: () => `
<svg viewBox="0 0 240 180">
  <rect x="22" y="150" width="8" height="30" fill="#3b2a20"/><rect x="210" y="150" width="8" height="30" fill="#3b2a20"/>
  <path d="M10 92 L230 92 L238 158 L2 158Z" fill="#e6d7e6"/>
  ${Array.from({ length: 8 }, (_, i) => `<path d="M${18 + i * 28} 92 L${12 + i * 30} 158" stroke="#c7a8c7" stroke-width="7"/>`).join("")}
  <ellipse cx="80" cy="70" rx="30" ry="22" fill="#7fb0d8" stroke="#4f7fa8" stroke-width="2"/>
  <path d="M50 66 Q30 62 26 46" stroke="#7fb0d8" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M108 60 Q126 66 108 80" stroke="#4f7fa8" stroke-width="5" fill="none"/>
  <ellipse cx="80" cy="50" rx="16" ry="5" fill="#4f7fa8"/><circle cx="80" cy="44" r="5" fill="#4f7fa8"/>
  <ellipse cx="170" cy="90" rx="26" ry="5" fill="#f4f1ea"/>
  <path d="M152 70 L188 70 L182 88 L158 88Z" fill="#f4f1ea" stroke="#b8a9b8" stroke-width="2"/>
  <g transform="rotate(12 170 56)"><path d="M154 48 L186 48 L180 64 L160 64Z" fill="#f4f1ea" stroke="#b8a9b8" stroke-width="2"/></g>
  <g transform="rotate(-10 168 34)"><path d="M156 26 L182 26 L178 40 L160 40Z" fill="#e8c86a" stroke="#a88a3a" stroke-width="2"/></g>
</svg>` },

  sonrisa: { w: 220, h: 130, svg: () => `
<svg viewBox="0 0 220 130">
  <ellipse cx="70" cy="30" rx="22" ry="14" fill="#d6e86a"/><ellipse cx="70" cy="30" rx="3" ry="12" fill="#111"/>
  <ellipse cx="150" cy="30" rx="22" ry="14" fill="#d6e86a"/><ellipse cx="150" cy="30" rx="3" ry="12" fill="#111"/>
  <path d="M20 62 Q110 142 200 62 Q110 102 20 62Z" fill="#f4f1e6" stroke="#5a3e6e" stroke-width="3"/>
  ${Array.from({ length: 10 }, (_, i) => `<line x1="${38 + i * 16}" y1="70" x2="${38 + i * 16}" y2="118" stroke="#5a3e6e" stroke-width="2"/>`).join("")}
  <path d="M20 62 Q110 102 200 62" stroke="#5a3e6e" stroke-width="3" fill="none"/>
</svg>` },

  seto: { w: 300, h: 260, svg: () => {
    const id = uid("seto");
    const hojas = Array.from({ length: 70 }, (_, i) => {
      const x = (i * 97) % 280 + 10, y = (i * 53) % 220 + 20;
      return `<circle cx="${x}" cy="${y}" r="${6 + (i % 4) * 2}" fill="${i % 2 ? "#467f3e" : "#28502a"}"/>`;
    }).join("");
    return `
<svg viewBox="0 0 300 260">
  <defs><clipPath id="${id}"><path d="M30 200 Q20 168 60 160 Q100 120 160 140 Q190 150 205 120 Q215 70 230 45 Q240 30 258 34 Q278 40 270 56 Q262 64 248 60 Q238 80 236 120 Q234 160 220 190 Q215 205 222 236 L198 236 L194 205 Q160 212 130 206 L126 236 L102 236 L100 205 Q70 210 30 200Z"/></clipPath></defs>
  <rect x="40" y="236" width="220" height="24" fill="#3b2f22"/>
  <g clip-path="url(#${id})"><rect width="300" height="260" fill="#33613a"/>${hojas}</g>
</svg>`;
  } },

  lapida: { w: 130, h: 170, svg: ({ texto = "R.I.P." }) => `
<svg viewBox="0 0 130 170">
  <path d="M15 166 L15 62 Q15 12 65 12 Q115 12 115 62 L115 166Z" fill="#7d8285" stroke="#4d5255" stroke-width="3"/>
  <text x="65" y="82" font-size="22" text-anchor="middle" font-family="Georgia,serif" fill="#3c4144">${texto}</text>
  <path d="M84 24 L76 50 L88 66 L80 92" stroke="#4d5255" stroke-width="2" fill="none"/>
  <ellipse cx="40" cy="160" rx="26" ry="8" fill="#53663c" opacity=".8"/>
  <rect x="0" y="162" width="130" height="8" fill="#232a1f"/>
</svg>` },

  mariposa: { w: 60, h: 44, svg: () => `
<svg viewBox="0 0 60 44"><g class="alas">
  <path d="M30 22 Q10 0 2 10 Q0 24 28 24Z" fill="#5d9bd6"/><path d="M30 22 Q50 0 58 10 Q60 24 32 24Z" fill="#5d9bd6"/>
  <path d="M29 24 Q12 40 18 42 Q26 42 30 26Z" fill="#3f78b3"/><path d="M31 24 Q48 40 42 42 Q34 42 30 26Z" fill="#3f78b3"/>
</g><rect x="29" y="14" width="2" height="20" fill="#1c2733"/></svg>` },

  calabaza: { w: 130, h: 110, svg: () => `
<svg viewBox="0 0 130 110">
  <ellipse cx="65" cy="64" rx="60" ry="44" fill="#d86d1f"/>
  <ellipse cx="65" cy="64" rx="30" ry="44" fill="none" stroke="#a84f12" stroke-width="3"/>
  <ellipse cx="65" cy="64" rx="48" ry="44" fill="none" stroke="#a84f12" stroke-width="2"/>
  <path d="M62 22 Q60 8 72 4" stroke="#4a5a2a" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g fill="#ffd76a"><path d="M32 54 L52 54 L42 36Z"/><path d="M78 54 L98 54 L88 36Z"/><path d="M60 66 L70 66 L65 58Z"/>
  <path d="M30 76 L42 84 L50 76 L58 86 L66 76 L74 86 L82 76 L90 84 L100 76 Q66 104 30 76Z"/></g>
</svg>` },

  murcielago: { w: 120, h: 60, svg: () => `
<svg viewBox="0 0 120 60"><path d="M60 30 Q50 14 40 22 Q30 6 14 14 Q18 24 4 28 Q22 30 26 44 Q38 34 50 40 Q54 34 60 38 Q66 34 70 40 Q82 34 94 44 Q98 30 116 28 Q102 24 106 14 Q90 6 80 22 Q70 14 60 30Z M55 26 L56 18 L59 25Z M65 26 L64 18 L61 25Z" fill="#0b0b0e"/></svg>` },

  cartel: { w: 280, h: 150, svg: ({ numero = 1 }) => `
<svg viewBox="0 0 280 150">
  <line x1="40" y1="0" x2="60" y2="40" stroke="#555" stroke-width="2"/><line x1="240" y1="0" x2="220" y2="40" stroke="#555" stroke-width="2"/>
  <rect x="20" y="40" width="240" height="100" rx="6" fill="#141712" stroke="#3a4136" stroke-width="4"/>
  <text x="140" y="68" font-size="15" letter-spacing="3" fill="#9aa58f" text-anchor="middle" font-family="Georgia,serif">AHORA ATENDIENDO</text>
  <text class="digito" x="140" y="124" font-size="46" text-anchor="middle" font-family="Courier New,monospace" font-weight="bold">Nº ${String(numero).padStart(2, "0")}</text>
</svg>` },

  silla: { w: 150, h: 220, svg: ({ ocupante = "vacia" }) => {
    const o = OCUPANTES[ocupante] || OCUPANTES.vacia;
    return `
<svg viewBox="0 0 150 220">
  <rect x="22" y="30" width="106" height="100" rx="10" fill="#8a7a3e" stroke="#4f4522" stroke-width="3"/>
  ${o.cuerpo}
  <rect x="14" y="128" width="122" height="22" rx="6" fill="#9b8a4a" stroke="#4f4522" stroke-width="3"/>
  <path d="M28 150 L22 218 M122 150 L128 218 M40 150 L44 210 M110 150 L106 210" stroke="#55534c" stroke-width="5"/>
  ${o.piernas}
</svg>`;
  } },

  cuadro: { w: 360, h: 260, yPared: -180, svg: () => `
<svg viewBox="0 0 360 260">
  <rect width="360" height="260" fill="#2b1f14"/>
  <rect x="16" y="16" width="328" height="228" fill="#1b2436"/>
  <circle cx="250" cy="82" r="46" fill="#efe9c9"/>
  <path d="M40 70 q20 -20 40 0 q20 -20 40 0 q10 10 -4 14 M190 140 q16 -16 34 0 q16 -16 34 0" stroke="#7d8aa6" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M16 244 L16 206 Q120 180 180 196 Q240 180 344 206 L344 244Z" fill="#0f140f"/>
  <path d="M120 204 Q150 120 196 112 Q236 106 240 132 Q242 154 216 152 Q198 150 204 134" stroke="#0f140f" stroke-width="16" fill="none" stroke-linecap="round"/>
</svg>` }
};

const OCUPANTES = {
  vacia: { cuerpo: "", piernas: "" },
  cabeza: {
    cuerpo: `<path d="M45 62 Q75 52 105 62 L110 134 L40 134Z" fill="#5a4630"/>
      <path d="M68 60 L75 84 L82 60Z" fill="#d9d2bf"/><path d="M73 64 L77 64 L78 84 L75 88 L72 84Z" fill="#7a2b22"/>
      <rect x="70" y="48" width="10" height="12" fill="#3b2a1e"/>
      <circle cx="75" cy="42" r="12" fill="#3b2a1e"/><path d="M70 30 L72 22 L75 29 L78 21 L80 30" stroke="#111" stroke-width="2" fill="none"/>
      <circle cx="71" cy="40" r="1.6" fill="#eee"/><circle cx="79" cy="40" r="1.6" fill="#eee"/>
      <path d="M69 47 L81 47 M71 45 L71 49 M75 45 L75 49 M79 45 L79 49" stroke="#d9d2bf" stroke-width="1"/>`,
    piernas: `<path d="M50 140 L50 206 L68 206 L70 140Z M80 140 L82 206 L100 206 L100 140Z" fill="#4a3a28"/>
      <path d="M44 206 L70 206 L70 214 L42 214Z M80 206 L106 206 L108 214 L80 214Z" fill="#1a1a1a"/>`
  },
  esqueleto: {
    cuerpo: `<circle cx="75" cy="46" r="20" fill="#ede8d8"/>
      <circle cx="67" cy="44" r="5" fill="#222"/><circle cx="83" cy="44" r="5" fill="#222"/>
      <path d="M66 58 L84 58 M70 56 L70 62 M75 56 L75 62 M80 56 L80 62" stroke="#222" stroke-width="1.5"/>
      <g stroke="#ede8d8" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M75 66 L75 132"/><path d="M58 80 Q75 72 92 80 M56 94 Q75 86 94 94 M58 108 Q75 100 92 108"/>
        <path d="M60 72 L46 108 L62 130 M90 72 L104 108 L88 130"/>
      </g>`,
    piernas: `<g stroke="#ede8d8" stroke-width="4" stroke-linecap="round"><path d="M62 140 L58 208 M88 140 L92 208"/><path d="M52 210 L62 210 M90 210 L100 210"/></g>`
  },
  fantasma: {
    cuerpo: `<path d="M42 130 Q38 50 75 34 Q112 50 108 130Z" fill="#eef2ea" opacity=".75"/>
      <ellipse cx="65" cy="66" rx="6" ry="9" fill="#1b1f1a"/><ellipse cx="86" cy="66" rx="6" ry="9" fill="#1b1f1a"/>
      <ellipse cx="76" cy="90" rx="7" ry="9" fill="#1b1f1a"/>`,
    piernas: `<path d="M40 150 Q50 176 60 158 Q70 180 80 158 Q90 180 100 158 Q106 172 110 150Z" fill="#eef2ea" opacity=".6"/>`
  }
};
