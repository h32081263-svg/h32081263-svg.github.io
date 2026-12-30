// Crisp, high-contrast inline SVGs (400x220) readable in both dark and light UI themes.
// Every Part 1 scene and Part 3/4 graphic uses explicit light canvas surfaces and bold outlines.

export const P1_SCENES: Record<string, string> = {
  'L-P1-01': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="20" y="18" width="120" height="82" rx="4" fill="#dbeafe" stroke="#64748b" stroke-width="2"/>
  <line x1="80" y1="18" x2="80" y2="100" stroke="#64748b" stroke-width="2"/>
  <line x1="20" y1="59" x2="140" y2="59" stroke="#64748b" stroke-width="2"/>
  <!-- Desk -->
  <rect x="40" y="148" width="320" height="14" rx="3" fill="#b45309"/>
  <rect x="58" y="162" width="12" height="46" fill="#92400e"/>
  <rect x="330" y="162" width="12" height="46" fill="#92400e"/>
  <!-- Woman seated wearing glasses -->
  <rect x="148" y="135" width="44" height="58" rx="6" fill="#334155"/>
  <circle cx="172" cy="74" r="20" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
  <path d="M152 72 Q156 46 178 52 Q196 56 190 78 Q186 64 170 63 Z" fill="#1e293b"/>
  <!-- Glasses already worn on face -->
  <rect x="174" y="70" width="9" height="6" rx="2" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="184" y="70" width="8" height="6" rx="2" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="172" y1="73" x2="174" y2="73" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Torso and Arms typing -->
  <path d="M150 96 Q172 92 192 98 L198 148 L148 148 Z" fill="#2563eb"/>
  <path d="M180 112 L222 138 L242 142" fill="none" stroke="#fed7aa" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Laptop -->
  <polygon points="236,148 286,148 296,104 288,104 278,142 236,142" fill="#475569"/>
  <rect x="234" y="143" width="54" height="5" rx="1" fill="#1e293b"/>
  <!-- Coffee mug untouched -->
  <rect x="312" y="128" width="18" height="20" rx="2" fill="#ef4444"/>
  <path d="M330 132 Q338 138 330 144" fill="none" stroke="#ef4444" stroke-width="3"/>
  <!-- Stack of folders -->
  <rect x="68" y="138" width="52" height="10" fill="#facc15" stroke="#ca8a04"/>
  <rect x="72" y="128" width="48" height="10" fill="#38bdf8" stroke="#0284c7"/>
</svg>`,

  'L-P1-02': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Patio floor -->
  <rect x="0" y="125" width="400" height="95" fill="#e2e8f0"/>
  <!-- Low railing -->
  <line x1="0" y1="100" x2="400" y2="100" stroke="#475569" stroke-width="4"/>
  <line x1="0" y1="125" x2="400" y2="125" stroke="#475569" stroke-width="3"/>
  <g stroke="#64748b" stroke-width="3">
    <line x1="35" y1="100" x2="35" y2="125"/><line x1="85" y1="100" x2="85" y2="125"/>
    <line x1="135" y1="100" x2="135" y2="125"/><line x1="185" y1="100" x2="185" y2="125"/>
    <line x1="235" y1="100" x2="235" y2="125"/><line x1="285" y1="100" x2="285" y2="125"/>
    <line x1="335" y1="100" x2="335" y2="125"/><line x1="380" y1="100" x2="380" y2="125"/>
  </g>
  <!-- Potted plants -->
  <rect x="22" y="102" width="24" height="24" rx="3" fill="#c2410c"/>
  <circle cx="34" cy="90" r="16" fill="#16a34a"/>
  <rect x="352" y="102" width="24" height="24" rx="3" fill="#c2410c"/>
  <circle cx="364" cy="90" r="16" fill="#16a34a"/>
  <!-- Table 1 with folded umbrella and 2 chairs -->
  <line x1="130" y1="44" x2="130" y2="178" stroke="#334155" stroke-width="4"/>
  <polygon points="130,44 118,98 142,98" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
  <ellipse cx="130" cy="146" rx="44" ry="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <line x1="112" y1="178" x2="148" y2="178" stroke="#334155" stroke-width="4"/>
  <!-- Left and right chairs -->
  <rect x="70" y="138" width="22" height="8" rx="2" fill="#64748b"/>
  <rect x="68" y="114" width="6" height="58" fill="#475569"/>
  <line x1="88" y1="146" x2="88" y2="172" stroke="#475569" stroke-width="4"/>
  <rect x="168" y="138" width="22" height="8" rx="2" fill="#64748b"/>
  <rect x="186" y="114" width="6" height="58" fill="#475569"/>
  <line x1="172" y1="146" x2="172" y2="172" stroke="#475569" stroke-width="4"/>
  <!-- Table 2 with folded umbrella and 2 chairs -->
  <line x1="280" y1="44" x2="280" y2="178" stroke="#334155" stroke-width="4"/>
  <polygon points="280,44 268,98 292,98" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
  <ellipse cx="280" cy="146" rx="44" ry="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <line x1="262" y1="178" x2="298" y2="178" stroke="#334155" stroke-width="4"/>
  <rect x="220" y="138" width="22" height="8" rx="2" fill="#64748b"/>
  <rect x="218" y="114" width="6" height="58" fill="#475569"/>
  <line x1="238" y1="146" x2="238" y2="172" stroke="#475569" stroke-width="4"/>
  <rect x="318" y="138" width="22" height="8" rx="2" fill="#64748b"/>
  <rect x="336" y="114" width="6" height="58" fill="#475569"/>
  <line x1="322" y1="146" x2="322" y2="172" stroke="#475569" stroke-width="4"/>
  <text x="200" y="206" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#475569">Empty Outdoor Patio</text>
</svg>`,

  'L-P1-03': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="0" width="400" height="105" rx="12" fill="#bae6fd"/>
  <!-- Paved path -->
  <polygon points="0,152 400,152 400,220 0,220" fill="#cbd5e1"/>
  <line x1="0" y1="186" x2="400" y2="186" stroke="#f8fafc" stroke-width="3" stroke-dasharray="14 10"/>
  <!-- Trees -->
  <rect x="48" y="88" width="12" height="45" fill="#78350f"/>
  <circle cx="54" cy="70" r="28" fill="#15803d"/>
  <rect x="334" y="86" width="12" height="47" fill="#78350f"/>
  <circle cx="340" cy="68" r="28" fill="#15803d"/>
  <!-- Empty Stone Bench -->
  <rect x="235" y="124" width="70" height="9" rx="2" fill="#94a3b8" stroke="#475569"/>
  <rect x="244" y="133" width="10" height="16" fill="#64748b"/>
  <rect x="286" y="133" width="10" height="16" fill="#64748b"/>
  <!-- Lamppost -->
  <rect x="115" y="54" width="6" height="92" fill="#334155"/>
  <circle cx="118" cy="50" r="8" fill="#fef08a" stroke="#ca8a04"/>
  <!-- Bicycle -->
  <circle cx="148" cy="176" r="22" fill="none" stroke="#1e293b" stroke-width="4"/>
  <circle cx="220" cy="176" r="22" fill="none" stroke="#1e293b" stroke-width="4"/>
  <polyline points="148,176 180,144 212,144 184,176 148,176" fill="none" stroke="#dc2626" stroke-width="4"/>
  <line x1="212" y1="136" x2="220" y2="176" stroke="#dc2626" stroke-width="4"/>
  <line x1="205" y1="134" x2="222" y2="134" stroke="#1e293b" stroke-width="4"/>
  <!-- Man riding with helmet and backpack -->
  <circle cx="190" cy="96" r="12" fill="#fed7aa"/>
  <path d="M177 94 Q190 78 204 94 Z" fill="#f59e0b"/>
  <rect x="164" y="106" width="16" height="26" rx="4" fill="#1d4ed8"/>
  <line x1="186" y1="108" x2="176" y2="144" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
  <line x1="188" y1="116" x2="212" y2="134" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
  <line x1="176" y1="144" x2="186" y2="174" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
</svg>`,

  'L-P1-04': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="176" width="400" height="44" fill="#e2e8f0"/>
  <!-- Metal shelving unit left -->
  <rect x="24" y="26" width="150" height="150" fill="none" stroke="#475569" stroke-width="4"/>
  <line x1="24" y1="76" x2="174" y2="76" stroke="#475569" stroke-width="4"/>
  <line x1="24" y1="126" x2="174" y2="126" stroke="#475569" stroke-width="4"/>
  <!-- Stacked boxes left -->
  <rect x="34" y="42" width="40" height="32" fill="#d97706" stroke="#92400e"/>
  <rect x="80" y="42" width="40" height="32" fill="#f59e0b" stroke="#92400e"/>
  <rect x="126" y="42" width="38" height="32" fill="#d97706" stroke="#92400e"/>
  <rect x="36" y="92" width="58" height="32" fill="#b45309" stroke="#78350f"/>
  <rect x="102" y="92" width="60" height="32" fill="#d97706" stroke="#78350f"/>
  <rect x="34" y="140" width="42" height="34" fill="#f59e0b" stroke="#92400e"/>
  <rect x="84" y="140" width="42" height="34" fill="#d97706" stroke="#92400e"/>
  <rect x="132" y="140" width="34" height="34" fill="#b45309" stroke="#78350f"/>
  <!-- Metal shelving unit right -->
  <rect x="226" y="26" width="150" height="150" fill="none" stroke="#475569" stroke-width="4"/>
  <line x1="226" y1="76" x2="376" y2="76" stroke="#475569" stroke-width="4"/>
  <line x1="226" y1="126" x2="376" y2="126" stroke="#475569" stroke-width="4"/>
  <rect x="236" y="42" width="44" height="32" fill="#f59e0b" stroke="#92400e"/>
  <rect x="288" y="42" width="44" height="32" fill="#d97706" stroke="#92400e"/>
  <rect x="236" y="92" width="62" height="32" fill="#d97706" stroke="#78350f"/>
  <rect x="306" y="92" width="60" height="32" fill="#f59e0b" stroke="#78350f"/>
  <rect x="236" y="140" width="52" height="34" fill="#b45309" stroke="#78350f"/>
  <rect x="296" y="140" width="68" height="34" fill="#d97706" stroke="#78350f"/>
  <!-- Empty parked hand cart in aisle -->
  <rect x="184" y="164" width="32" height="6" fill="#0284c7"/>
  <line x1="186" y1="130" x2="186" y2="164" stroke="#0284c7" stroke-width="3"/>
  <circle cx="190" cy="174" r="5" fill="#1e293b"/>
  <circle cx="212" cy="174" r="5" fill="#1e293b"/>
  <text x="200" y="204" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#475569">Empty Storage Aisle</text>
</svg>`,

  'L-P1-05': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#fefce8" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Kitchen counter and shelf -->
  <rect x="22" y="138" width="110" height="70" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
  <rect x="18" y="132" width="118" height="10" fill="#94a3b8"/>
  <rect x="268" y="42" width="108" height="10" fill="#94a3b8"/>
  <rect x="280" y="22" width="20" height="20" rx="3" fill="#38bdf8"/>
  <rect x="310" y="26" width="22" height="16" rx="2" fill="#fb923c"/>
  <rect x="342" y="20" width="18" height="22" rx="2" fill="#4ade80"/>
  <!-- Worker putting on apron -->
  <circle cx="200" cy="58" r="18" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
  <path d="M182 54 Q200 34 218 54 Z" fill="#334155"/>
  <!-- Shirt -->
  <rect x="174" y="78" width="52" height="68" rx="8" fill="#0284c7"/>
  <!-- White apron being tied around waist -->
  <rect x="182" y="90" width="36" height="84" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
  <path d="M188 90 Q200 72 212 90" fill="none" stroke="#64748b" stroke-width="2.5"/>
  <!-- Arms reaching to tie straps -->
  <path d="M174 88 Q152 106 168 122 L182 118" fill="none" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
  <path d="M226 88 Q248 106 232 122 L218 118" fill="none" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
  <!-- Loose apron straps in hands -->
  <path d="M182 118 Q162 126 154 138" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="3 2"/>
  <path d="M218 118 Q238 126 246 138" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="3 2"/>
  <!-- Legs -->
  <rect x="182" y="174" width="14" height="34" fill="#1e293b"/>
  <rect x="204" y="174" width="14" height="34" fill="#1e293b"/>
  <text x="200" y="213" text-anchor="middle" font-size="10.5" font-family="sans-serif" fill="#475569">Tying Apron Straps</text>
</svg>`,

  'L-P1-06': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Distant buildings -->
  <rect x="25" y="42" width="42" height="58" fill="#94a3b8"/>
  <rect x="74" y="54" width="54" height="46" fill="#cbd5e1"/>
  <rect x="136" y="34" width="38" height="66" fill="#94a3b8"/>
  <!-- Water -->
  <rect x="0" y="100" width="400" height="120" fill="#38bdf8"/>
  <path d="M20 120 Q40 116 60 120 T100 120" fill="none" stroke="#bae6fd" stroke-width="2"/>
  <path d="M260 118 Q285 114 310 118 T360 118" fill="none" stroke="#bae6fd" stroke-width="2"/>
  <!-- Wooden dock on right/bottom -->
  <polygon points="0,174 330,174 360,220 0,220" fill="#b45309"/>
  <line x1="0" y1="186" x2="338" y2="186" stroke="#78350f" stroke-width="2"/>
  <line x1="0" y1="200" x2="348" y2="200" stroke="#78350f" stroke-width="2"/>
  <!-- Dock posts -->
  <rect x="65" y="156" width="12" height="26" fill="#78350f"/>
  <rect x="180" y="156" width="12" height="26" fill="#78350f"/>
  <rect x="295" y="156" width="12" height="26" fill="#78350f"/>
  <!-- Boat 1 moored -->
  <polygon points="88,150 166,150 156,166 96,166" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
  <rect x="112" y="136" width="28" height="14" fill="#ef4444"/>
  <path d="M88 154 Q78 162 72 162" fill="none" stroke="#fef08a" stroke-width="2.5"/>
  <!-- Boat 2 moored -->
  <polygon points="204,146 286,146 276,164 214,164" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
  <rect x="230" y="130" width="32" height="16" fill="#2563eb"/>
  <path d="M204 152 Q196 160 188 162" fill="none" stroke="#fef08a" stroke-width="2.5"/>
  <text x="200" y="212" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#fef3c7">Empty Harbor &amp; Moored Boats</text>
</svg>`,

  'L-P1-07': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="138" width="400" height="82" fill="#86efac"/>
  <!-- Hedge/Bush -->
  <rect x="220" y="72" width="150" height="88" rx="22" fill="#15803d" stroke="#14532d" stroke-width="2"/>
  <circle cx="240" cy="84" r="18" fill="#16a34a"/>
  <circle cx="285" cy="76" r="20" fill="#16a34a"/>
  <circle cx="335" cy="84" r="18" fill="#16a34a"/>
  <!-- Untouched watering can on grass -->
  <rect x="52" y="156" width="34" height="24" rx="4" fill="#0284c7"/>
  <line x1="86" y1="168" x2="104" y2="154" stroke="#0284c7" stroke-width="5"/>
  <path d="M52 160 Q40 166 52 174" fill="none" stroke="#0284c7" stroke-width="3"/>
  <!-- Man kneeling and trimming hedge with shears -->
  <circle cx="164" cy="94" r="15" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
  <path d="M148 90 Q164 76 180 90 Z" fill="#ca8a04"/>
  <path d="M148 110 L182 114 L178 154 L144 152 Z" fill="#f97316"/>
  <path d="M144 152 L168 184 L132 184 Z" fill="#1e3a8a"/>
  <!-- Arms holding shears -->
  <line x1="176" y1="120" x2="210" y2="112" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
  <!-- Shears blades -->
  <line x1="208" y1="112" x2="232" y2="102" stroke="#475569" stroke-width="3.5"/>
  <line x1="208" y1="112" x2="232" y2="122" stroke="#475569" stroke-width="3.5"/>
  <!-- Trimmed leaves falling -->
  <circle cx="222" cy="134" r="3" fill="#15803d"/>
  <circle cx="230" cy="144" r="3" fill="#16a34a"/>
</svg>`,

  'L-P1-08': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="156" width="400" height="64" fill="#e2e8f0"/>
  <!-- Wall presentation screen (blank) -->
  <rect x="112" y="20" width="176" height="76" rx="4" fill="#ffffff" stroke="#334155" stroke-width="3"/>
  <line x1="132" y1="42" x2="268" y2="42" stroke="#e2e8f0" stroke-width="2"/>
  <!-- Back chairs pushed neatly under table -->
  <rect x="108" y="110" width="32" height="24" rx="4" fill="#334155"/>
  <rect x="184" y="110" width="32" height="24" rx="4" fill="#334155"/>
  <rect x="260" y="110" width="32" height="24" rx="4" fill="#334155"/>
  <!-- Long conference table -->
  <polygon points="62,132 338,132 356,162 44,162" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <rect x="78" y="162" width="12" height="42" fill="#78350f"/>
  <rect x="310" y="162" width="12" height="42" fill="#78350f"/>
  <!-- Single notepad on table -->
  <rect x="186" y="140" width="28" height="14" fill="#ffffff" stroke="#94a3b8"/>
  <!-- Front chairs pushed neatly in -->
  <rect x="104" y="154" width="36" height="30" rx="4" fill="#475569" stroke="#1e293b"/>
  <rect x="182" y="154" width="36" height="30" rx="4" fill="#475569" stroke="#1e293b"/>
  <rect x="260" y="154" width="36" height="30" rx="4" fill="#475569" stroke="#1e293b"/>
  <text x="200" y="208" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#475569">Empty Conference Room</text>
</svg>`,

  'L-P1-09': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#fef3c7" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Tall wooden bookshelf -->
  <rect x="210" y="16" width="166" height="190" fill="#92400e" stroke="#78350f" stroke-width="3"/>
  <rect x="220" y="28" width="146" height="34" fill="#fef3c7"/>
  <rect x="220" y="72" width="146" height="34" fill="#fef3c7"/>
  <rect x="220" y="116" width="146" height="34" fill="#fef3c7"/>
  <rect x="220" y="160" width="146" height="34" fill="#fef3c7"/>
  <!-- Books on shelves -->
  <rect x="224" y="34" width="12" height="28" fill="#2563eb"/>
  <rect x="242" y="32" width="14" height="30" fill="#dc2626"/>
  <rect x="260" y="36" width="12" height="26" fill="#16a34a"/>
  <rect x="278" y="34" width="16" height="28" fill="#9333ea"/>
  <rect x="224" y="78" width="16" height="28" fill="#ea580c"/>
  <rect x="244" y="76" width="14" height="30" fill="#0284c7"/>
  <rect x="264" y="80" width="18" height="26" fill="#ca8a04"/>
  <rect x="224" y="122" width="20" height="28" fill="#4f46e5"/>
  <rect x="248" y="120" width="16" height="30" fill="#0d9488"/>
  <!-- Woman standing and reaching up to top shelf -->
  <circle cx="148" cy="70" r="16" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
  <path d="M132 68 Q138 48 160 54 Q168 62 162 72 Z" fill="#451a03"/>
  <path d="M132 88 L166 88 L174 156 L124 156 Z" fill="#0d9488"/>
  <rect x="136" y="156" width="11" height="48" fill="#1e293b"/>
  <rect x="152" y="156" width="11" height="48" fill="#1e293b"/>
  <!-- Raised arm reaching for top book -->
  <path d="M162 94 L196 64 L224 48" fill="none" stroke="#fed7aa" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Holding another book in left arm -->
  <rect x="112" y="114" width="18" height="24" rx="2" fill="#2563eb" stroke="#1e3a8a"/>
</svg>`,

  'L-P1-10': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Road and curb -->
  <rect x="0" y="130" width="400" height="90" fill="#64748b"/>
  <rect x="0" y="120" width="400" height="14" fill="#cbd5e1"/>
  <!-- Yellow ROAD WORK sign -->
  <line x1="68" y1="86" x2="68" y2="128" stroke="#334155" stroke-width="4"/>
  <polygon points="68,42 102,76 68,110 34,76" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/>
  <text x="68" y="74" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="sans-serif" fill="#0f172a">ROAD</text>
  <text x="68" y="84" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="sans-serif" fill="#0f172a">WORK</text>
  <!-- Empty parked bulldozer -->
  <rect x="234" y="72" width="70" height="46" rx="4" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
  <rect x="246" y="80" width="32" height="22" fill="#e0f2fe" stroke="#854d0e"/>
  <rect x="220" y="116" width="96" height="16" rx="8" fill="#1e293b"/>
  <polygon points="304,98 334,126 304,126" fill="#ca8a04" stroke="#854d0e" stroke-width="2"/>
  <!-- Row of orange traffic cones along curb -->
  <g>
    <polygon points="90,140 80,174 100,174" fill="#f97316"/>
    <rect x="76" y="174" width="28" height="5" fill="#ea580c"/>
    <rect x="85" y="154" width="10" height="5" fill="#ffffff"/>
  </g>
  <g transform="translate(65,0)">
    <polygon points="90,140 80,174 100,174" fill="#f97316"/>
    <rect x="76" y="174" width="28" height="5" fill="#ea580c"/>
    <rect x="85" y="154" width="10" height="5" fill="#ffffff"/>
  </g>
  <g transform="translate(130,0)">
    <polygon points="90,140 80,174 100,174" fill="#f97316"/>
    <rect x="76" y="174" width="28" height="5" fill="#ea580c"/>
    <rect x="85" y="154" width="10" height="5" fill="#ffffff"/>
  </g>
  <g transform="translate(195,0)">
    <polygon points="90,140 80,174 100,174" fill="#f97316"/>
    <rect x="76" y="174" width="28" height="5" fill="#ea580c"/>
    <rect x="85" y="154" width="10" height="5" fill="#ffffff"/>
  </g>
  <text x="200" y="206" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#f8fafc">No Workers Present</text>
</svg>`,

  'L-P1-11': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
  <!-- Rain streaks -->
  <g stroke="#64748b" stroke-width="1.5" opacity="0.6">
    <line x1="40" y1="20" x2="32" y2="48"/><line x1="90" y1="14" x2="82" y2="42"/>
    <line x1="300" y1="22" x2="292" y2="50"/><line x1="350" y1="30" x2="342" y2="58"/>
    <line x1="60" y1="80" x2="52" y2="108"/><line x1="330" y1="88" x2="322" y2="116"/>
  </g>
  <rect x="0" y="176" width="400" height="44" fill="#94a3b8"/>
  <!-- Bus stop sign -->
  <rect x="276" y="72" width="6" height="106" fill="#334155"/>
  <rect x="252" y="42" width="54" height="34" rx="4" fill="#1d4ed8" stroke="#ffffff" stroke-width="2"/>
  <text x="279" y="63" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#ffffff">BUS</text>
  <!-- Open umbrella -->
  <path d="M126 84 Q182 32 238 84 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
  <line x1="182" y1="84" x2="182" y2="132" stroke="#1e293b" stroke-width="3"/>
  <!-- Woman already wearing buttoned yellow raincoat -->
  <circle cx="176" cy="96" r="13" fill="#fed7aa"/>
  <polygon points="158,110 194,110 202,168 150,168" fill="#eab308" stroke="#a16207" stroke-width="2"/>
  <line x1="176" y1="110" x2="176" y2="168" stroke="#a16207" stroke-width="1.5"/>
  <rect x="166" y="168" width="8" height="24" fill="#1e293b"/>
  <rect x="180" y="168" width="8" height="24" fill="#1e293b"/>
</svg>`,

  'L-P1-12': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="182" width="400" height="38" fill="#e2e8f0"/>
  <!-- Whiteboard with bar chart -->
  <rect x="150" y="24" width="212" height="114" rx="4" fill="#ffffff" stroke="#475569" stroke-width="3"/>
  <line x1="176" y1="118" x2="340" y2="118" stroke="#334155" stroke-width="2"/>
  <rect x="192" y="88" width="24" height="30" fill="#3b82f6"/>
  <rect x="232" y="68" width="24" height="50" fill="#2563eb"/>
  <rect x="272" y="52" width="24" height="66" fill="#1d4ed8"/>
  <rect x="312" y="40" width="20" height="78" fill="#16a34a"/>
  <!-- Man pointing at chart -->
  <circle cx="122" cy="72" r="15" fill="#fed7aa"/>
  <rect x="106" y="88" width="32" height="58" rx="6" fill="#1e3a8a"/>
  <line x1="136" y1="98" x2="188" y2="76" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
  <rect x="110" y="146" width="10" height="44" fill="#334155"/>
  <rect x="124" y="146" width="10" height="44" fill="#334155"/>
  <!-- Woman standing with tablet looking at chart -->
  <circle cx="62" cy="76" r="14" fill="#fed7aa"/>
  <path d="M48 74 Q62 56 76 74 Z" fill="#7c2d12"/>
  <polygon points="48,92 76,92 82,154 42,154" fill="#7c3aed"/>
  <rect x="74" y="108" width="18" height="24" rx="2" fill="#0f172a" stroke="#94a3b8"/>
  <rect x="52" y="154" width="9" height="36" fill="#1e293b"/>
  <rect x="64" y="154" width="9" height="36" fill="#1e293b"/>
</svg>`,

  'L-P1-13': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#bae6fd" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Grass banks -->
  <rect x="0" y="108" width="400" height="112" fill="#86efac"/>
  <!-- Stream flowing through center -->
  <path d="M168 108 Q186 164 154 220 L248 220 Q222 164 232 108 Z" fill="#0ea5e9"/>
  <!-- Leafy trees -->
  <rect x="44" y="64" width="12" height="52" fill="#78350f"/>
  <circle cx="50" cy="48" r="28" fill="#15803d"/>
  <rect x="342" y="64" width="12" height="52" fill="#78350f"/>
  <circle cx="348" cy="48" r="28" fill="#15803d"/>
  <!-- Wooden arched footbridge spanning stream -->
  <path d="M106 154 Q200 112 294 154" fill="none" stroke="#92400e" stroke-width="14"/>
  <path d="M108 134 Q200 94 292 134" fill="none" stroke="#b45309" stroke-width="4"/>
  <line x1="130" y1="126" x2="130" y2="146" stroke="#78350f" stroke-width="3"/>
  <line x1="165" y1="114" x2="165" y2="134" stroke="#78350f" stroke-width="3"/>
  <line x1="200" y1="110" x2="200" y2="130" stroke="#78350f" stroke-width="3"/>
  <line x1="235" y1="114" x2="235" y2="134" stroke="#78350f" stroke-width="3"/>
  <line x1="270" y1="126" x2="270" y2="146" stroke="#78350f" stroke-width="3"/>
  <!-- Two empty benches on banks -->
  <rect x="24" y="168" width="54" height="10" rx="2" fill="#b45309"/>
  <rect x="30" y="178" width="6" height="14" fill="#78350f"/>
  <rect x="66" y="178" width="6" height="14" fill="#78350f"/>
  <rect x="320" y="168" width="54" height="10" rx="2" fill="#b45309"/>
  <rect x="326" y="178" width="6" height="14" fill="#78350f"/>
  <rect x="362" y="178" width="6" height="14" fill="#78350f"/>
</svg>`,

  'L-P1-14': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#fffbeb" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Cafe counter -->
  <rect x="20" y="142" width="360" height="68" fill="#92400e"/>
  <rect x="16" y="136" width="368" height="10" fill="#d97706"/>
  <!-- Glass pastry display case -->
  <rect x="256" y="84" width="110" height="52" rx="4" fill="#e0f2fe" fill-opacity="0.65" stroke="#475569" stroke-width="2"/>
  <ellipse cx="284" cy="124" rx="14" ry="8" fill="#b45309"/>
  <ellipse cx="322" cy="124" rx="14" ry="8" fill="#d97706"/>
  <ellipse cx="348" cy="124" rx="10" ry="7" fill="#92400e"/>
  <!-- Barista pouring kettle into cup -->
  <circle cx="122" cy="60" r="16" fill="#fed7aa"/>
  <rect x="102" y="78" width="40" height="58" rx="6" fill="#15803d"/>
  <path d="M140 94 L176 96" fill="none" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
  <!-- Kettle tilted pouring liquid -->
  <rect x="172" y="82" width="28" height="22" rx="4" fill="#334155"/>
  <path d="M200 94 L212 104" stroke="#334155" stroke-width="4"/>
  <line x1="212" y1="106" x2="212" y2="122" stroke="#92400e" stroke-width="3" stroke-dasharray="4 2"/>
  <!-- Ceramic cup on counter -->
  <rect x="202" y="118" width="20" height="18" rx="2" fill="#ffffff" stroke="#475569" stroke-width="2"/>
  <path d="M222 122 Q228 127 222 132" fill="none" stroke="#475569" stroke-width="2"/>
</svg>`,

  'L-P1-15': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Brick building facade -->
  <rect x="20" y="16" width="360" height="132" fill="#b91c1c"/>
  <rect x="148" y="64" width="104" height="84" fill="#bae6fd" stroke="#1e293b" stroke-width="3"/>
  <line x1="200" y1="64" x2="200" y2="148" stroke="#1e293b" stroke-width="3"/>
  <!-- Awning -->
  <polygon points="136,48 264,48 274,66 126,66" fill="#1d4ed8"/>
  <!-- Sidewalk -->
  <rect x="0" y="148" width="400" height="72" fill="#cbd5e1"/>
  <!-- Metal bicycle rack with 4 bicycles lined up -->
  <line x1="56" y1="184" x2="344" y2="184" stroke="#475569" stroke-width="4"/>
  <g stroke="#0f172a" stroke-width="3" fill="none">
    <circle cx="96" cy="176" r="14"/><path d="M96 176 L106 150 L118 150"/>
    <circle cx="164" cy="176" r="14"/><path d="M164 176 L174 150 L186 150"/>
    <circle cx="232" cy="176" r="14"/><path d="M232 176 L242 150 L254 150"/>
    <circle cx="300" cy="176" r="14"/><path d="M300 176 L310 150 L322 150"/>
  </g>
  <text x="200" y="210" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#334155">Bicycles Parked in Rack</text>
</svg>`,

  'L-P1-16': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="176" width="400" height="44" fill="#cbd5e1"/>
  <!-- Wooden pallet and cardboard boxes -->
  <rect x="218" y="168" width="142" height="10" fill="#78350f"/>
  <rect x="226" y="116" width="60" height="52" fill="#d97706" stroke="#92400e" stroke-width="2"/>
  <rect x="290" y="116" width="62" height="52" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
  <rect x="252" y="68" width="68" height="48" fill="#d97706" stroke="#92400e" stroke-width="2"/>
  <!-- Worker wearing hard hat and safety vest, writing on clipboard -->
  <circle cx="118" cy="64" r="15" fill="#fed7aa"/>
  <path d="M100 60 Q118 38 136 60 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
  <!-- Reflective vest -->
  <rect x="98" y="82" width="40" height="56" rx="6" fill="#84cc16"/>
  <rect x="98" y="106" width="40" height="6" fill="#f8fafc"/>
  <rect x="98" y="122" width="40" height="6" fill="#f8fafc"/>
  <rect x="104" y="138" width="12" height="44" fill="#1e293b"/>
  <rect x="120" y="138" width="12" height="44" fill="#1e293b"/>
  <!-- Clipboard and pen -->
  <rect x="148" y="96" width="24" height="32" rx="2" fill="#92400e" stroke="#451a03"/>
  <rect x="152" y="101" width="16" height="22" fill="#ffffff"/>
  <line x1="134" y1="100" x2="156" y2="112" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
</svg>`,

  'L-P1-17': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Polished wooden floor -->
  <rect x="0" y="164" width="400" height="56" fill="#d97706"/>
  <line x1="0" y1="180" x2="400" y2="180" stroke="#b45309" stroke-width="1.5"/>
  <line x1="0" y1="198" x2="400" y2="198" stroke="#b45309" stroke-width="1.5"/>
  <!-- Ceiling track lights -->
  <line x1="40" y1="20" x2="360" y2="20" stroke="#334155" stroke-width="4"/>
  <circle cx="95" cy="28" r="5" fill="#facc15" stroke="#334155"/>
  <circle cx="200" cy="28" r="5" fill="#facc15" stroke="#334155"/>
  <circle cx="305" cy="28" r="5" fill="#facc15" stroke="#334155"/>
  <!-- 3 Framed paintings hung neatly in a row -->
  <rect x="52" y="56" width="84" height="68" fill="#fef08a" stroke="#78350f" stroke-width="5"/>
  <circle cx="94" cy="90" r="18" fill="#ef4444"/>
  <rect x="158" y="56" width="84" height="68" fill="#bae6fd" stroke="#78350f" stroke-width="5"/>
  <polygon points="172,114 200,72 228,114" fill="#16a34a"/>
  <rect x="264" y="56" width="84" height="68" fill="#e9d5ff" stroke="#78350f" stroke-width="5"/>
  <rect x="284" y="76" width="44" height="28" fill="#3b82f6"/>
  <text x="200" y="210" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#fffbeb">Empty Gallery Hallway</text>
</svg>`,

  'L-P1-18': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#f0fdf4" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Striped awning -->
  <polygon points="18,18 382,18 390,56 10,56" fill="#dc2626"/>
  <rect x="58" y="18" width="38" height="38" fill="#ffffff"/>
  <rect x="134" y="18" width="38" height="38" fill="#ffffff"/>
  <rect x="210" y="18" width="38" height="38" fill="#ffffff"/>
  <rect x="286" y="18" width="38" height="38" fill="#ffffff"/>
  <!-- Price sign -->
  <rect x="272" y="64" width="76" height="28" rx="3" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
  <text x="310" y="82" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#0f172a">$3 / LB</text>
  <!-- Vendor standing behind crates arranging fruit -->
  <circle cx="142" cy="86" r="15" fill="#fed7aa"/>
  <rect x="122" y="102" width="40" height="46" rx="6" fill="#15803d"/>
  <line x1="158" y1="118" x2="196" y2="142" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
  <!-- Wooden display stand and crates of apples -->
  <rect x="44" y="148" width="312" height="58" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <rect x="64" y="138" width="84" height="34" fill="#d97706" stroke="#78350f" stroke-width="2"/>
  <rect x="160" y="138" width="84" height="34" fill="#d97706" stroke="#78350f" stroke-width="2"/>
  <rect x="256" y="138" width="84" height="34" fill="#d97706" stroke="#78350f" stroke-width="2"/>
  <!-- Red and green apples -->
  <circle cx="84" cy="136" r="8" fill="#ef4444"/><circle cx="104" cy="136" r="8" fill="#ef4444"/><circle cx="124" cy="136" r="8" fill="#ef4444"/>
  <circle cx="182" cy="136" r="8" fill="#22c55e"/><circle cx="202" cy="136" r="8" fill="#22c55e"/><circle cx="222" cy="136" r="8" fill="#22c55e"/>
  <circle cx="278" cy="136" r="8" fill="#f97316"/><circle cx="298" cy="136" r="8" fill="#f97316"/><circle cx="318" cy="136" r="8" fill="#f97316"/>
</svg>`,
};

export const PART3_4_GRAPHICS: Record<string, string> = {
  'P3-G3': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
  <rect x="0" y="0" width="400" height="38" rx="12" fill="#1e3a8a"/>
  <rect x="0" y="24" width="400" height="14" fill="#1e3a8a"/>
  <text x="200" y="24" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#ffffff">HARBORVIEW HOTEL — CONFERENCE ROOMS</text>
  <rect x="14" y="48" width="372" height="28" fill="#e2e8f0"/>
  <g font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a">
    <text x="24" y="66">Room Name</text>
    <text x="138" y="66">Max Seats</text>
    <text x="220" y="66">Half-Day Rate</text>
    <text x="316" y="66">AV Screen</text>
  </g>
  <g font-family="sans-serif" font-size="11" fill="#1e293b">
    <line x1="14" y1="76" x2="386" y2="76" stroke="#cbd5e1"/>
    <text x="24" y="98" font-weight="bold">Maple Room</text><text x="150" y="98">20</text><text x="236" y="98">$180</text><text x="322" y="98">No</text>
    <line x1="14" y1="108" x2="386" y2="108" stroke="#cbd5e1"/>
    <text x="24" y="130" font-weight="bold">Oak Room</text><text x="150" y="130">35</text><text x="236" y="130">$260</text><text x="322" y="130">Yes</text>
    <line x1="14" y1="140" x2="386" y2="140" stroke="#cbd5e1"/>
    <text x="24" y="162" font-weight="bold">Cedar Room</text><text x="150" y="162">60</text><text x="236" y="162">$390</text><text x="322" y="162">Yes</text>
    <line x1="14" y1="172" x2="386" y2="172" stroke="#cbd5e1"/>
    <text x="24" y="194" font-weight="bold">Grand Hall</text><text x="150" y="194">120</text><text x="236" y="194">$650</text><text x="322" y="194">Yes (Dual)</text>
  </g>
</svg>`,

  'P3-G6': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
  <rect x="0" y="0" width="400" height="38" rx="12" fill="#0f766e"/>
  <rect x="0" y="24" width="400" height="14" fill="#0f766e"/>
  <text x="200" y="24" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#ffffff">RIVERSIDE CATERING — CORPORATE PACKAGES</text>
  <rect x="14" y="48" width="372" height="26" fill="#ccfbf1"/>
  <g font-family="sans-serif" font-size="11" font-weight="bold" fill="#134e4a">
    <text x="24" y="65">Package</text>
    <text x="112" y="65">Price / Guest</text>
    <text x="208" y="65">Hot Entrees</text>
    <text x="296" y="65">Dessert Bar</text>
  </g>
  <g font-family="sans-serif" font-size="11" fill="#1e293b">
    <line x1="14" y1="74" x2="386" y2="74" stroke="#cbd5e1"/>
    <text x="24" y="96" font-weight="bold">Bronze</text><text x="128" y="96">$18</text><text x="228" y="96">1</text><text x="308" y="96">No</text>
    <line x1="14" y1="106" x2="386" y2="106" stroke="#cbd5e1"/>
    <text x="24" y="128" font-weight="bold">Silver</text><text x="128" y="128">$25</text><text x="228" y="128">2</text><text x="308" y="128">Yes</text>
    <line x1="14" y1="138" x2="386" y2="138" stroke="#cbd5e1"/>
    <text x="24" y="160" font-weight="bold">Gold</text><text x="128" y="160">$34</text><text x="228" y="160">3</text><text x="308" y="160">Yes</text>
    <line x1="14" y1="170" x2="386" y2="170" stroke="#cbd5e1"/>
    <text x="24" y="192" font-weight="bold">Executive</text><text x="128" y="192">$45</text><text x="228" y="192">4</text><text x="308" y="192">Yes + Coffee</text>
  </g>
</svg>`,

  'P4-G2': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#0f172a" stroke="#475569" stroke-width="2"/>
  <rect x="0" y="0" width="400" height="36" rx="12" fill="#1e293b"/>
  <text x="200" y="23" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#facc15">DEPARTURES — TERMINAL B</text>
  <g font-family="monospace" font-size="11" font-weight="bold" fill="#94a3b8">
    <text x="20" y="58">FLIGHT</text><text x="96" y="58">DESTINATION</text><text x="224" y="58">TIME</text><text x="288" y="58">GATE</text><text x="336" y="58">STATUS</text>
  </g>
  <line x1="16" y1="66" x2="384" y2="66" stroke="#334155"/>
  <g font-family="monospace" font-size="11.5" fill="#f8fafc">
    <text x="20" y="92">TA-204</text><text x="96" y="92">Chicago</text><text x="224" y="92">10:15</text><text x="292" y="92">B4</text><text x="336" y="92" fill="#4ade80">ON TIME</text>
    <text x="20" y="126">TA-318</text><text x="96" y="126">Seattle</text><text x="224" y="126">10:40</text><text x="292" y="126">B9</text><text x="336" y="126" fill="#facc15">DELAYED</text>
    <text x="20" y="160">TA-412</text><text x="96" y="160">Boston</text><text x="224" y="160">11:05</text><text x="292" y="160">B12</text><text x="336" y="160" fill="#4ade80">BOARDING</text>
    <text x="20" y="194">TA-509</text><text x="96" y="194">Denver</text><text x="224" y="194">11:30</text><text x="292" y="194">B7</text><text x="336" y="194" fill="#4ade80">ON TIME</text>
  </g>
</svg>`,

  'P4-G5': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
  <rect width="400" height="220" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
  <text x="200" y="26" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#0f172a">ANNUAL ONLINE SALES BY QUARTER ($K)</text>
  <!-- Axes -->
  <line x1="56" y1="44" x2="56" y2="176" stroke="#334155" stroke-width="2"/>
  <line x1="56" y1="176" x2="368" y2="176" stroke="#334155" stroke-width="2"/>
  <!-- Gridlines and Y labels -->
  <g font-family="sans-serif" font-size="10" fill="#64748b" text-anchor="end">
    <line x1="56" y1="56" x2="368" y2="56" stroke="#e2e8f0"/><text x="48" y="60">200</text>
    <line x1="56" y1="86" x2="368" y2="86" stroke="#e2e8f0"/><text x="48" y="90">150</text>
    <line x1="56" y1="116" x2="368" y2="116" stroke="#e2e8f0"/><text x="48" y="120">100</text>
    <line x1="56" y1="146" x2="368" y2="146" stroke="#e2e8f0"/><text x="48" y="150">50</text>
    <text x="48" y="180">0</text>
  </g>
  <!-- Bars: Q1=120, Q2=145, Q3=130, Q4=195 -->
  <rect x="86" y="104" width="46" height="72" rx="3" fill="#3b82f6"/>
  <text x="109" y="98" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#1e3a8a">$120K</text>
  <text x="109" y="194" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#0f172a">Q1</text>

  <rect x="160" y="89" width="46" height="87" rx="3" fill="#2563eb"/>
  <text x="183" y="83" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#1e3a8a">$145K</text>
  <text x="183" y="194" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#0f172a">Q2</text>

  <rect x="234" y="98" width="46" height="78" rx="3" fill="#f59e0b"/>
  <text x="257" y="92" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#92400e">$130K</text>
  <text x="257" y="194" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#0f172a">Q3</text>

  <rect x="308" y="59" width="46" height="117" rx="3" fill="#16a34a"/>
  <text x="331" y="53" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#14532d">$195K</text>
  <text x="331" y="194" text-anchor="middle" font-size="11" font-weight="bold" font-family="sans-serif" fill="#0f172a">Q4</text>
</svg>`,
};
