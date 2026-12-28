/* =========================================================
   Miftah — Servo diagrams (simulator scene, wiring, dial)
   ========================================================= */
function simBarrierSvg() {
  return `<svg class="sim-scene-svg" viewBox="0 0 560 440" role="img" aria-label="${esc(L(UI['sim.stageAria']))}">
    <defs>
      <clipPath id="sim-bar-clip"><rect x="151" y="245" width="184" height="14" rx="7"/></clipPath>
    </defs>
    <circle cx="462" cy="70" r="30" fill="#F5B83D" opacity=".9"/>
    <circle cx="462" cy="70" r="44" fill="#F5B83D" opacity=".16"/>
    <g fill="#FFFFFF" opacity=".62">
      <rect x="74" y="70" width="66" height="18" rx="9"/><rect x="94" y="56" width="44" height="24" rx="12"/>
      <rect x="330" y="116" width="52" height="15" rx="7.5"/><rect x="346" y="105" width="34" height="20" rx="10"/>
    </g>
    <rect x="0" y="338" width="560" height="82" rx="20" fill="#143035"/>
    <path d="M26 380h52M102 380h52M178 380h52M254 380h52M330 380h52M406 380h52" stroke="#FBF3E3" stroke-width="3.5" stroke-linecap="round" opacity=".33"/>
    <g>
      <path d="M384 344L306 326V368L384 354Z" fill="#FFE08A" opacity=".25"/>
      <rect x="384" y="314" width="134" height="38" rx="18" fill="#1E9284"/>
      <path d="M426 294h66a20 20 0 0 1 20 20v8h-100v-14a14 14 0 0 1 14-14Z" fill="#102A2B"/>
      <rect x="436" y="300" width="24" height="15" rx="5" fill="#CFE9E4"/><rect x="466" y="300" width="24" height="15" rx="5" fill="#CFE9E4"/>
      <circle cx="410" cy="352" r="15" fill="#0B1D1F"/><circle cx="410" cy="352" r="5.5" fill="#F5B83D"/>
      <circle cx="492" cy="352" r="15" fill="#0B1D1F"/><circle cx="492" cy="352" r="5.5" fill="#F5B83D"/>
      <circle cx="392" cy="326" r="5" fill="#FFE08A"/>
      <rect x="504" y="325" width="10" height="6" rx="3" fill="#FF8A65"/>
    </g>
    <g>
      <rect x="112" y="382" width="78" height="13" rx="6.5" fill="#0B2224"/>
      <rect x="136" y="238" width="30" height="146" rx="8" fill="#102A2B"/>
      <rect x="136" y="272" width="30" height="10" fill="#F5B83D"/>
      <rect x="136" y="316" width="30" height="7" fill="#F5B83D" opacity=".85"/>
      <rect x="143" y="254" width="16" height="9" rx="3" fill="#1D4447"/>
    </g>
    <g id="servoGateArm" transform="rotate(0 151 252)">
      <rect x="151" y="245" width="184" height="14" rx="7" fill="#FBF3E3"/>
      <g clip-path="url(#sim-bar-clip)">
        <path d="M178 240h14l-9 24h-14zM214 240h14l-9 24h-14zM250 240h14l-9 24h-14zM286 240h14l-9 24h-14z" fill="#F46B3C"/>
      </g>
      <rect x="151" y="245" width="184" height="14" rx="7" fill="none" stroke="#102A2B" stroke-width="2" opacity=".18"/>
    </g>
    <circle cx="151" cy="252" r="12" fill="#FBF3E3"/><circle cx="151" cy="252" r="5" fill="#102A2B"/>
  </svg>`;
}

function servoDialSvg() {
  const cx = 112, cy = 122, r = 76;
  let ticks = '';
  for (let a = 0; a <= 180; a += 30) {
    const th = Math.PI - a * Math.PI / 180;
    const r1 = a % 90 === 0 ? 64 : 67, r2 = 79;
    ticks += `<line x1="${(cx + r1 * Math.cos(th)).toFixed(1)}" y1="${(cy - r1 * Math.sin(th)).toFixed(1)}" x2="${(cx + r2 * Math.cos(th)).toFixed(1)}" y2="${(cy - r2 * Math.sin(th)).toFixed(1)}" stroke="currentColor" stroke-width="${a % 90 === 0 ? 2.6 : 1.8}" stroke-linecap="round" opacity="${a % 90 === 0 ? .8 : .4}"/>`;
  }
  return `<svg class="dial-svg" viewBox="0 0 224 160" aria-hidden="true">
    <path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="currentColor" stroke-width="2" opacity=".18"/>
    <path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx} ${cy - r}" fill="none" stroke="#F46B3C" stroke-width="5" stroke-linecap="round"/>
    ${ticks}
    <text x="${cx - r - 6}" y="${cy + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity=".65">0°</text>
    <text x="${cx}" y="${cy - r - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity=".65">90°</text>
    <text x="${cx + r + 6}" y="${cy + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity=".65">180°</text>
    <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 56}" stroke="#102A2B" stroke-width="5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 56}" stroke="#F46B3C" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="10" fill="#102A2B"/><circle cx="${cx}" cy="${cy}" r="4" fill="#F46B3C"/>
  </svg>`;
}

function servoWiringSvg() {
  const hit = (d) => `<path class="wire-hit" d="${d}"/>`;
  return `<svg class="wiring-svg" viewBox="0 0 760 430" role="img" aria-label="${esc(L(UI['wiring.diagramTitle']))}">
    <defs>
      <pattern id="sw-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="currentColor" opacity=".1"/></pattern>
      <linearGradient id="sw-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12857A"/><stop offset="1" stop-color="#0A5E57"/></linearGradient>
    </defs>
    <rect x="8" y="8" width="744" height="414" rx="26" fill="url(#sw-dots)" class="diagram-dots"/>
    <g class="diagram-node">
      <rect x="42" y="152" width="228" height="178" rx="24" fill="#083F3B" opacity=".28"/>
      <rect x="40" y="144" width="228" height="178" rx="24" fill="url(#sw-board)"/>
      <rect x="54" y="156" width="42" height="26" rx="6" fill="#C7D3CF"/><rect x="62" y="163" width="14" height="12" rx="2" fill="#91A39F"/>
      <text x="64" y="304" font-family="Space Grotesk, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1.4" fill="#ECF6F1">ARDUINO UNO</text>
      <rect x="244" y="174" width="24" height="122" rx="5" fill="#0A3936"/>
      <g font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#E8F3EE" text-anchor="end">
        <text x="237" y="195">D9</text><text x="237" y="240">5V</text><text x="237" y="285">GND</text>
      </g>
      <circle cx="256" cy="191" r="4.5" fill="#F5B83D"/><circle cx="256" cy="236" r="4.5" fill="#E85342" opacity=".55"/><circle cx="256" cy="281" r="4.5" fill="#9BB0AC"/>
      <circle cx="70" cy="200" r="4" fill="#F5B83D"/><circle cx="84" cy="200" r="4" fill="#F46B3C"/><circle cx="98" cy="200" r="4" fill="#7ED9CE"/>
    </g>
    <g class="diagram-node">
      <rect x="546" y="110" width="144" height="98" rx="17" fill="#173F72"/>
      <rect x="542" y="110" width="152" height="98" rx="17" fill="#2B64A6"/>
      <rect x="562" y="122" width="112" height="22" rx="8" fill="#1B4C86"/>
      <g transform="rotate(-26 617 124)"><rect x="605" y="119" width="46" height="10" rx="5" fill="#F46B3C"/><circle cx="617" cy="124" r="14" fill="#F5B83D"/><circle cx="617" cy="124" r="5" fill="#102A2B"/></g>
      <text x="617" y="190" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1" fill="#ECF4FA">SG90</text>
      <path d="M584 174h-9l-4 7-5-12-4 5h-7" fill="none" stroke="#BFE0F7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g class="diagram-node">
      <rect x="488" y="334" width="176" height="70" rx="17" fill="#083F3B" opacity=".25"/>
      <rect x="486" y="326" width="176" height="70" rx="17" fill="#102A2B"/>
      <text x="576" y="363" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="20" font-weight="700" fill="#FBF3E3">5V DC</text>
      <text x="576" y="380" text-anchor="middle" font-size="9.5" fill="#FBF3E3" opacity=".62">5V · 2A</text>
      <circle cx="524" cy="326" r="6" fill="#E85342"/><text x="524" y="330" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="624" cy="326" r="6" fill="#9BB0AC"/><text x="624" y="330.5" text-anchor="middle" font-size="12" font-weight="700" fill="#102A2B">−</text>
    </g>
    <g class="wire-group" data-wire="signal">
      <path class="wire wire-signal" d="M266 191 C338 191 360 150 430 150 S512 150 548 150"/>
      ${hit('M266 191 C338 191 360 150 430 150 S512 150 548 150')}
      <circle cx="290" cy="188" r="5" fill="#F47A3F" stroke="#FFFDF8" stroke-width="2"/>
    </g>
    <g class="wire-group" data-wire="power">
      <path class="wire wire-power" d="M524 322 C490 286 462 244 494 192 C506 174 528 176 548 176"/>
      ${hit('M524 322 C490 286 462 244 494 192 C506 174 528 176 548 176')}
    </g>
    <g class="wire-group" data-wire="ground">
      <path class="wire wire-gnd" d="M266 281 C312 281 340 332 402 332 S560 332 624 322"/>
      <path class="wire wire-gnd" d="M402 332 C402 262 432 204 474 204 S528 204 548 204"/>
      ${hit('M266 281 C312 281 340 332 402 332 S560 332 624 322')}
      ${hit('M402 332 C402 262 432 204 474 204 S528 204 548 204')}
      <circle cx="402" cy="332" r="7" fill="#3B5153" stroke="#FFFDF8" stroke-width="2.5"/>
    </g>
    <g class="wire-group" data-wire="signal"><circle cx="548" cy="150" r="5" fill="#F47A3F"/></g>
    <g class="wire-group" data-wire="power"><circle cx="548" cy="176" r="5" fill="#E85342"/></g>
    <g class="wire-group" data-wire="ground"><circle cx="548" cy="204" r="5" fill="#3B5153"/></g>
  </svg>`;
}
