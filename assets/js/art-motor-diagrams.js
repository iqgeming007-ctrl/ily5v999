/* =========================================================
   Miftah — Motor diagrams (L298N wiring + H-bridge)
   ========================================================= */
function hBridgeSvg() {
  const sw = (x, y, label, on) => `<g><rect x="${x - 17}" y="${y - 13}" width="34" height="26" rx="8" fill="${on ? '#F46B3C' : 'var(--surface-2)'}" stroke="${on ? '#D95022' : 'var(--line-strong)'}" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="${on ? '#FFFFFF' : 'var(--muted)'}">${label}</text></g>`;
  return `<svg class="hbridge-svg" viewBox="0 0 360 220" role="img" aria-hidden="true">
    <path d="M60 38H300" stroke="#E85342" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 186H300" stroke="var(--wire-gnd)" stroke-width="4" stroke-linecap="round"/>
    <text x="44" y="44" font-size="20" font-weight="700" fill="#E85342">+</text>
    <text x="44" y="193" font-size="22" font-weight="700" fill="var(--wire-gnd)">−</text>
    <g stroke="#F46B3C" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M97 38V63"/><path d="M97 89V133"/><path d="M97 110H150"/>
      <path d="M263 110V133"/><path d="M263 159V186"/><path d="M210 110H263"/>
    </g>
    <g stroke="var(--muted)" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55">
      <path d="M263 38V63"/><path d="M97 159V186"/>
    </g>
    <polygon points="103,49 112,55 103,61" fill="#F46B3C"/>
    <polygon points="124,104 131,110 124,116" fill="#F46B3C"/>
    <polygon points="228,104 235,110 228,116" fill="#F46B3C"/>
    <polygon points="269,166 275,174 263,174" fill="#F46B3C"/>
    ${sw(97, 76, 'S1', true)}
    ${sw(263, 76, 'S2', false)}
    ${sw(97, 146, 'S3', false)}
    ${sw(263, 146, 'S4', true)}
    <circle cx="180" cy="110" r="30" fill="#FBF3E3" stroke="#0F766E" stroke-width="4"/>
    <text x="180" y="117" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="22" font-weight="700" fill="#102A2B">M</text>
  </svg>`;
}

function motorWiringSvg() {
  const hit = (d) => `<path class="wire-hit" d="${d}"/>`;
  const inPin = (y, label, color) => `<text x="188" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#E8F3EE">${label}</text><circle cx="215" cy="${y}" r="4.5" fill="${color}"/>`;
  const lPin = (y, label, color) => `<circle cx="300" cy="${y}" r="5" fill="${color}" stroke="#FBF3E3" stroke-width="2"/><text x="316" y="${y + 4}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#FFF3E4">${label}</text>`;
  const oPin = (y, label) => `<circle cx="512" cy="${y}" r="5" fill="#F5B83D" stroke="#FBF3E3" stroke-width="2"/><text x="496" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#FFF3E4">${label}</text>`;
  const gWires = [
    'M228 366 C268 366 294 370 332 372 S378 372 388 350 L388 324',
    'M484 420 C484 394 446 376 404 374 S388 372 388 372'
  ];
  return `<svg class="wiring-svg" viewBox="0 0 780 500" role="img" aria-label="${esc(L(UI['motors.wiring.title']))}">
    <defs>
      <pattern id="mw-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="currentColor" opacity=".1"/></pattern>
      <linearGradient id="mw-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12857A"/><stop offset="1" stop-color="#0A5E57"/></linearGradient>
      <linearGradient id="mw-l298" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4614B"/><stop offset="1" stop-color="#C6432F"/></linearGradient>
    </defs>
    <rect x="8" y="8" width="764" height="484" rx="26" fill="url(#mw-dots)" class="diagram-dots"/>

    <g class="diagram-node">
      <rect x="28" y="112" width="192" height="288" rx="24" fill="#083F3B" opacity=".28"/>
      <rect x="26" y="104" width="192" height="288" rx="24" fill="url(#mw-board)"/>
      <rect x="40" y="96" width="44" height="28" rx="6" fill="#C7D3CF"/><rect x="48" y="103" width="14" height="14" rx="2" fill="#91A39F"/>
      <text x="46" y="164" font-family="Space Grotesk, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1.2" fill="#ECF6F1">ARDUINO</text>
      <text x="46" y="180" font-family="Space Grotesk, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="2.6" fill="#BFE3DC">UNO</text>
      <circle cx="58" cy="200" r="4" fill="#F5B83D"/><circle cx="72" cy="200" r="4" fill="#F46B3C"/><circle cx="86" cy="200" r="4" fill="#7ED9CE"/>
      <rect x="50" y="222" width="66" height="44" rx="12" fill="#0B4A45"/>
      <path d="M58 244h11l5-11 8 22 5-11h9" fill="none" stroke="#E8F3EE" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="200" y="126" width="28" height="258" rx="6" fill="#0A3936"/>
      ${inPin(142, 'D9', '#F5B83D')}${inPin(170, 'D8', '#9BB0AC')}${inPin(198, 'D7', '#9BB0AC')}
      ${inPin(226, 'D4', '#9BB0AC')}${inPin(254, 'D2', '#9BB0AC')}${inPin(282, 'D3', '#F5B83D')}
      ${inPin(366, 'GND', '#9BB0AC')}
    </g>

    <g class="diagram-node">
      <rect x="302" y="70" width="212" height="246" rx="20" fill="#7E291C" opacity=".28"/>
      <rect x="300" y="62" width="212" height="246" rx="20" fill="url(#mw-l298)"/>
      <rect x="352" y="66" width="104" height="44" rx="10" fill="#1B2E31"/>
      <path d="M368 72v32M386 72v32M404 72v32M422 72v32M440 72v32" stroke="#365055" stroke-width="4" stroke-linecap="round"/>
      <text x="406" y="132" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="1.6" fill="#FFF5E8">L298N</text>
      ${lPin(150, 'ENA', '#1B2E31')}${lPin(178, 'IN1', '#1B2E31')}${lPin(206, 'IN2', '#1B2E31')}
      ${lPin(234, 'IN3', '#1B2E31')}${lPin(262, 'IN4', '#1B2E31')}${lPin(290, 'ENB', '#1B2E31')}
      ${oPin(160, 'OUT1')}${oPin(186, 'OUT2')}${oPin(260, 'OUT3')}${oPin(286, 'OUT4')}
      <text x="352" y="292" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFF3E4">12V</text>
      <text x="388" y="292" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFF3E4">GND</text>
      <text x="424" y="292" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFF3E4">5V</text>
      <rect x="336" y="296" width="104" height="28" rx="6" fill="#1B2E31"/>
      <circle cx="352" cy="310" r="5" fill="#8CA19D"/><circle cx="388" cy="310" r="5" fill="#8CA19D"/><circle cx="424" cy="310" r="5" fill="#8CA19D"/>
    </g>

    <g class="diagram-node">
      <rect x="606" y="128" width="136" height="72" rx="18" fill="#0B5F58"/>
      <rect x="606" y="128" width="136" height="72" rx="18" fill="#0F766E"/>
      <rect x="684" y="146" width="42" height="36" rx="12" fill="#0B5F58"/>
      <circle cx="719" cy="164" r="7" fill="#F5B83D"/>
      <text x="620" y="160" font-family="Space Grotesk, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#ECF6F1">${esc(L(UI['motors.diagram.motorA']))}</text>
      <text x="620" y="176" font-size="10" fill="#BFE3DC">${esc(L(UI['motors.diagram.left']))}</text>
      <circle cx="606" cy="160" r="4.5" fill="#F5B83D"/><circle cx="606" cy="186" r="4.5" fill="#F5B83D"/>
    </g>
    <g class="diagram-node">
      <rect x="606" y="236" width="136" height="72" rx="18" fill="#0B5F58"/>
      <rect x="606" y="236" width="136" height="72" rx="18" fill="#0F766E"/>
      <rect x="684" y="254" width="42" height="36" rx="12" fill="#0B5F58"/>
      <circle cx="719" cy="272" r="7" fill="#F5B83D"/>
      <text x="620" y="268" font-family="Space Grotesk, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#ECF6F1">${esc(L(UI['motors.diagram.motorB']))}</text>
      <text x="620" y="284" font-size="10" fill="#BFE3DC">${esc(L(UI['motors.diagram.right']))}</text>
      <circle cx="606" cy="260" r="4.5" fill="#F5B83D"/><circle cx="606" cy="286" r="4.5" fill="#F5B83D"/>
    </g>

    <g class="diagram-node">
      <rect x="312" y="430" width="204" height="58" rx="16" fill="#083F3B" opacity=".25"/>
      <rect x="310" y="424" width="204" height="58" rx="16" fill="#102A2B"/>
      <text x="412" y="458" text-anchor="middle" direction="ltr" style="direction:ltr;unicode-bidi:isolate" font-family="Space Grotesk, Arial, sans-serif" font-size="19" font-weight="700" fill="#FBF3E3">6–9V</text>
      <circle cx="330" cy="424" r="6" fill="#E85342"/><text x="330" y="428" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="484" cy="424" r="6" fill="#9BB0AC"/><text x="484" y="428.5" text-anchor="middle" font-size="12" font-weight="700" fill="#102A2B">−</text>
    </g>

    <g class="wire-group" data-wire="ena"><path class="wire wire-pwm" d="M228 142 C262 142 272 150 300 150"/>${hit('M228 142 C262 142 272 150 300 150')}</g>
    <g class="wire-group" data-wire="in1"><path class="wire wire-dir" d="M228 170 C262 170 274 178 300 178"/>${hit('M228 170 C262 170 274 178 300 178')}</g>
    <g class="wire-group" data-wire="in2"><path class="wire wire-dir" d="M228 198 C262 198 274 206 300 206"/>${hit('M228 198 C262 198 274 206 300 206')}</g>
    <g class="wire-group" data-wire="in3"><path class="wire wire-dir" d="M228 226 C262 226 274 234 300 234"/>${hit('M228 226 C262 226 274 234 300 234')}</g>
    <g class="wire-group" data-wire="in4"><path class="wire wire-dir" d="M228 254 C262 254 274 262 300 262"/>${hit('M228 254 C262 254 274 262 300 262')}</g>
    <g class="wire-group" data-wire="enb"><path class="wire wire-pwm" d="M228 282 C262 282 274 290 300 290"/>${hit('M228 282 C262 282 274 290 300 290')}</g>
    <g class="wire-group" data-wire="power"><path class="wire wire-power" d="M330 420 C330 390 340 358 352 340 L352 324"/>${hit('M330 420 C330 390 340 358 352 340 L352 324')}</g>
    <g class="wire-group" data-wire="gnd">
      <path class="wire wire-gnd" d="${gWires[0]}"/><path class="wire wire-gnd" d="${gWires[1]}"/>
      ${hit(gWires[0])}${hit(gWires[1])}
      <circle cx="388" cy="372" r="7" fill="var(--wire-gnd)" stroke="var(--surface)" stroke-width="2.5"/>
    </g>
    <g class="wire-group" data-wire="motorA">
      <path class="wire wire-motor" d="M512 160 C548 160 572 160 606 160"/><path class="wire wire-motor" d="M512 186 C548 186 572 186 606 186"/>
      ${hit('M512 160 C548 160 572 160 606 160')}${hit('M512 186 C548 186 572 186 606 186')}
    </g>
    <g class="wire-group" data-wire="motorB">
      <path class="wire wire-motor" d="M512 260 C548 260 572 260 606 260"/><path class="wire wire-motor" d="M512 286 C548 286 572 286 606 286"/>
      ${hit('M512 260 C548 260 572 260 606 260')}${hit('M512 286 C548 286 572 286 606 286')}
    </g>
  </svg>`;
}
