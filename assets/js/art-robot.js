/* =========================================================
   Miftah — custom illustrations (robot, covers, barrier)
   ========================================================= */
function heroRobotSvg() {
  return `<svg class="hero-robot-svg" viewBox="0 0 400 380" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="hrBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19998D"/><stop offset="1" stop-color="#0B5F58"/></linearGradient>
      <linearGradient id="hrPlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF7"/><stop offset="1" stop-color="#EFE7D6"/></linearGradient>
      <filter id="hrShadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#0D292B" flood-opacity=".24"/></filter>
    </defs>
    <ellipse cx="200" cy="340" rx="122" ry="19" fill="#0D292B" opacity=".14"/>
    <g class="robot-bob">
      <g filter="url(#hrShadow)">
        <rect x="76" y="152" width="42" height="104" rx="20" fill="#12282B"/>
        <rect x="86" y="163" width="22" height="82" rx="11" fill="#213B3E"/>
        <path d="M88 176h18M88 190h18M88 204h18M88 218h18M88 232h18" stroke="#F46B3C" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="282" y="152" width="42" height="104" rx="20" fill="#12282B"/>
        <rect x="292" y="163" width="22" height="82" rx="11" fill="#213B3E"/>
        <path d="M294 176h18M294 190h18M294 204h18M294 218h18M294 232h18" stroke="#F46B3C" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M142 94 Q112 52 134 34" fill="none" stroke="#102A2B" stroke-width="5" stroke-linecap="round"/>
        <circle cx="134" cy="34" r="11" fill="#F46B3C" opacity=".2"/>
        <circle cx="134" cy="34" r="6.5" fill="#F46B3C"/>
        <rect x="128" y="90" width="144" height="212" rx="48" fill="#073F3B" opacity=".55"/>
        <rect x="126" y="82" width="148" height="214" rx="48" fill="url(#hrBody)"/>
        <rect x="126" y="146" width="7" height="46" rx="3.5" fill="#F46B3C" opacity=".9"/>
        <rect x="267" y="146" width="7" height="46" rx="3.5" fill="#F46B3C" opacity=".9"/>
        <rect x="146" y="102" width="108" height="164" rx="34" fill="url(#hrPlate)"/>
        <rect x="162" y="62" width="76" height="30" rx="13" fill="#112F32"/>
        <circle cx="181" cy="77" r="10" fill="#E6EFEB" stroke="#7F9794" stroke-width="2"/>
        <circle cx="219" cy="77" r="10" fill="#E6EFEB" stroke="#7F9794" stroke-width="2"/>
        <circle cx="179" cy="78" r="4.2" fill="#102A2B"/>
        <circle cx="217" cy="78" r="4.2" fill="#102A2B"/>
        <circle cx="181" cy="75.5" r="1.4" fill="#FFFFFF"/>
        <circle cx="219" cy="75.5" r="1.4" fill="#FFFFFF"/>
        <rect x="180" y="90" width="40" height="12" rx="6" fill="#0A4A45"/>
        <circle cx="163" cy="121" r="4" fill="#F46B3C" class="robot-led"/>
        <circle cx="175" cy="121" r="4" fill="#F5B83D"/>
        <circle cx="187" cy="121" r="4" fill="#3FC3B4" opacity=".9"/>
        <rect x="170" y="136" width="60" height="44" rx="14" fill="#102A2B"/>
        <path d="M180 158h12l6-13 9 26 6-13h11" fill="none" stroke="#FFF4E0" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M160 198h18M160 208h32M240 198h-18M240 208h-32" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round" opacity=".45"/>
        <path d="M174 226h52" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round" opacity=".35"/>
        <circle cx="200" cy="270" r="15" fill="#12282B"/>
        <circle cx="200" cy="270" r="6.5" fill="#F5B83D"/>
      </g>
    </g>
  </svg>`;
}

function barrierSceneSvg(angle = 55, opts = {}) {
  const clip = (opts.id || 'bar') + '-clip';
  return `<svg class="barrier-svg" viewBox="0 0 460 270" role="img" aria-hidden="true">
    <defs><clipPath id="${clip}"><rect x="84" y="163" width="150" height="14" rx="7"/></clipPath></defs>
    <rect x="0" y="222" width="460" height="44" rx="16" fill="#143035"/>
    <path d="M18 244h54M92 244h54M166 244h54M240 244h54M314 244h54M388 244h54" stroke="#FBF3E3" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <rect x="262" y="229" width="6" height="30" rx="3" fill="#FBF3E3" opacity=".65"/>
    <g opacity=".5">
      <line x1="36" y1="58" x2="36" y2="222" stroke="#102A2B" stroke-width="5" stroke-linecap="round"/>
      <circle cx="36" cy="46" r="20" fill="#FBF3E3"/>
      <text x="36" y="53" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-weight="700" font-size="21" fill="#102A2B">P</text>
    </g>
    <g>
      <path d="M306 184 L240 168 L240 202 L306 194 Z" fill="#FFE08A" opacity=".22"/>
      <rect x="306" y="176" width="132" height="42" rx="20" fill="#0F766E"/>
      <path d="M350 156h64a20 20 0 0 1 20 20v10h-98v-16a14 14 0 0 1 14-14Z" fill="#102A2B"/>
      <rect x="360" y="163" width="24" height="17" rx="6" fill="#CFE9E4"/>
      <rect x="390" y="163" width="24" height="17" rx="6" fill="#CFE9E4"/>
      <circle cx="332" cy="216" r="15" fill="#0D2022"/><circle cx="332" cy="216" r="5.5" fill="#F5B83D"/>
      <circle cx="412" cy="216" r="15" fill="#0D2022"/><circle cx="412" cy="216" r="5.5" fill="#F5B83D"/>
      <circle cx="314" cy="188" r="5" fill="#FFE08A"/>
      <rect x="424" y="187" width="10" height="7" rx="4" fill="#FF8A65"/>
    </g>
    <g>
      <rect x="52" y="218" width="64" height="12" rx="6" fill="#0D292B"/>
      <rect x="68" y="130" width="32" height="96" rx="9" fill="#102A2B"/>
      <rect x="68" y="154" width="32" height="10" fill="#F5B83D"/>
      <rect x="68" y="190" width="32" height="7" fill="#F5B83D" opacity=".85"/>
    </g>
    <g ${opts.armId ? `id="${opts.armId}"` : ''} transform="rotate(${-angle} 84 170)">
      <rect x="84" y="163" width="150" height="14" rx="7" fill="#FBF3E3"/>
      <g clip-path="url(#${clip})">
        <path d="M108 158h13l-9 24h-13zM142 158h13l-9 24h-13zM176 158h13l-9 24h-13zM210 158h13l-9 24h-13z" fill="#F46B3C"/>
      </g>
      <rect x="84" y="163" width="150" height="14" rx="7" fill="none" stroke="#102A2B" stroke-width="2" opacity=".18"/>
    </g>
    <circle cx="84" cy="170" r="11" fill="#FBF3E3"/><circle cx="84" cy="170" r="4.5" fill="#102A2B"/>
  </svg>`;
}

function servoCoverHtml(opts = {}) {
  const ghost = opts.ghost === false ? '' : '<span class="cover-ghost">07</span>';
  return `<div class="lesson-cover servo-cover">
    ${ghost}
    <div class="cover-art cover-art-barrier">${barrierSceneSvg(55, { id: 'servo-cover' })}</div>
    <span class="cover-sticker">${I('gauge')} PWM · 0°–180°</span>
  </div>`;
}

function roverTopSvg(prefix = 'rover') {
  return `<svg class="rover-svg" viewBox="0 0 260 300" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="${prefix}-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19998D"/><stop offset="1" stop-color="#0B5F58"/></linearGradient>
      <linearGradient id="${prefix}-plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF7"/><stop offset="1" stop-color="#EDE4D1"/></linearGradient>
    </defs>
    <ellipse cx="130" cy="272" rx="82" ry="12" fill="#0D292B" opacity=".14"/>
    <g class="rover-wheel wheel-left">
      <rect x="24" y="90" width="44" height="114" rx="21" fill="#12282B"/>
      <rect x="33" y="100" width="26" height="94" rx="13" fill="#223C3F"/>
      <path d="M36 114h20M36 130h20M36 146h20M36 162h20M36 178h20" stroke="#F46B3C" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <g class="rover-wheel wheel-right">
      <rect x="192" y="90" width="44" height="114" rx="21" fill="#12282B"/>
      <rect x="201" y="100" width="26" height="94" rx="13" fill="#223C3F"/>
      <path d="M204 114h20M204 130h20M204 146h20M204 162h20M204 178h20" stroke="#F46B3C" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <rect x="66" y="50" width="128" height="208" rx="48" fill="#073F3B" opacity=".5"/>
    <rect x="64" y="44" width="132" height="208" rx="48" fill="url(#${prefix}-body)"/>
    <rect x="64" y="104" width="6.5" height="44" rx="3.2" fill="#F46B3C" opacity=".9"/>
    <rect x="189.5" y="104" width="6.5" height="44" rx="3.2" fill="#F46B3C" opacity=".9"/>
    <rect x="82" y="62" width="96" height="164" rx="32" fill="url(#${prefix}-plate)"/>
    <rect x="98" y="26" width="64" height="28" rx="12" fill="#112F32"/>
    <circle cx="115" cy="40" r="9" fill="#E6EFEB" stroke="#7F9794" stroke-width="2"/>
    <circle cx="145" cy="40" r="9" fill="#E6EFEB" stroke="#7F9794" stroke-width="2"/>
    <circle cx="113.5" cy="41" r="3.8" fill="#102A2B"/><circle cx="143.5" cy="41" r="3.8" fill="#102A2B"/>
    <circle cx="115" cy="38.5" r="1.3" fill="#FFFFFF"/><circle cx="145" cy="38.5" r="1.3" fill="#FFFFFF"/>
    <rect x="112" y="66" width="36" height="10" rx="5" fill="#0A4A45"/>
    <path d="M130 86l-9 14h6v11h6v-11h6z" fill="#0F766E"/>
    <circle cx="94" cy="80" r="3.6" fill="#F46B3C"/><circle cx="166" cy="80" r="3.6" fill="#F5B83D"/>
    <rect x="106" y="122" width="48" height="38" rx="12" fill="#102A2B"/>
    <path d="M114 141h10l5-11 8 22 5-11h8" fill="none" stroke="#FFF4E0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M96 174h22M164 174h-22M96 184h30M164 184h-30" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round" opacity=".42"/>
    <circle cx="130" cy="246" r="14" fill="#12282B"/><circle cx="130" cy="246" r="6" fill="#F5B83D"/>
  </svg>`;
}

function motorCoverHtml(opts = {}) {
  const ghost = opts.ghost === false ? '' : '<span class="cover-ghost">08</span>';
  const prefix = opts.prefix || 'motors-cover';
  return `<div class="lesson-cover motor-cover">
    ${ghost}
    <div class="cover-rover">${roverTopSvg(prefix)}</div>
    <div class="cover-pwm">
      <span class="cp-label">L298N · PWM</span>
      <div class="cp-bars"><i style="height:35%"></i><i style="height:60%"></i><i style="height:85%"></i><i style="height:55%"></i><i style="height:95%"></i><i style="height:70%"></i><i style="height:45%"></i><i style="height:80%"></i></div>
      <strong>200 / 255</strong>
    </div>
    <span class="cover-sticker">${I('motor')} 2 × DC</span>
  </div>`;
}
