import type { VocabVisual } from './vocabVisuals';

function sceneSvg(bg: string, blob: string, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" rx="16" fill="${bg}"/><circle cx="44" cy="34" r="52" fill="${blob}" opacity="0.22"/><circle cx="284" cy="152" r="58" fill="${blob}" opacity="0.18"/>${inner}</svg>`;
}

export const VOCAB_VISUALS_PART1_A: Record<string, VocabVisual> = {
  V091: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<line x1="160" y1="92" x2="112" y2="164" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <line x1="160" y1="92" x2="208" y2="164" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <line x1="160" y1="92" x2="160" y2="166" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
       <rect x="118" y="54" width="84" height="44" rx="8" fill="#1e293b"/>
       <circle cx="160" cy="76" r="16" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/>
       <circle cx="160" cy="76" r="6" fill="#0f172a"/>
       <rect x="132" y="46" width="22" height="10" rx="3" fill="#475569"/>
       <path d="M90 66 A28 28 0 0 1 114 40" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
       <polygon points="114,34 124,41 112,46" fill="#f59e0b"/>
       <path d="M230 86 A28 28 0 0 1 206 112" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
       <polygon points="206,118 196,111 208,106" fill="#10b981"/>`
    ),
    memoryHookVi: 'Xoay vòng căn chỉnh máy ảnh trên chân tripod -> "adjust" (điều chỉnh cho chuẩn)!',
    visualCue: 'Căn chỉnh máy ảnh trên tripod',
    accentColor: '#6366f1',
  },
  V092: {
    svg: sceneSvg(
      '#fef3c7',
      '#f59e0b',
      `<rect x="64" y="102" width="54" height="46" rx="6" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
       <rect x="202" y="102" width="54" height="46" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
       <rect x="132" y="44" width="56" height="42" rx="6" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <circle cx="160" cy="65" r="8" fill="#fef3c7"/>
       <path d="M122 124 L144 106" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
       <polygon points="140,101 151,101 146,112" fill="#f97316"/>
       <path d="M198 124 L176 106" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
       <polygon points="180,101 169,101 174,112" fill="#f97316"/>
       <path d="M160 88 L160 112" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
       <rect x="134" y="114" width="52" height="42" rx="6" fill="none" stroke="#475569" stroke-width="3" stroke-dasharray="6 4"/>`
    ),
    memoryHookVi: 'Các mảnh bộ phận ghép chụm vào nhau thành một khối hoàn chỉnh -> "assemble" (lắp ráp / tập hợp)!',
    visualCue: 'Lắp ghép các bộ phận lại với nhau',
    accentColor: '#f59e0b',
  },
  V093: {
    svg: sceneSvg(
      '#fff7ed',
      '#fb923c',
      `<rect x="52" y="48" width="216" height="114" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
       <rect x="78" y="92" width="76" height="58" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
       <rect x="174" y="92" width="58" height="70" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
       <!-- Striped awning canopy -->
       <polygon points="36,88 54,42 266,42 284,88" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
       <polygon points="74,88 86,42 116,42 108,88" fill="#ffffff"/>
       <polygon points="142,88 148,42 172,42 178,88" fill="#ffffff"/>
       <polygon points="212,88 204,42 234,42 246,88" fill="#ffffff"/>
       <circle cx="56" cy="88" r="14" fill="#ef4444"/>
       <circle cx="92" cy="88" r="14" fill="#ffffff"/>
       <circle cx="128" cy="88" r="14" fill="#ef4444"/>
       <circle cx="164" cy="88" r="14" fill="#ffffff"/>
       <circle cx="200" cy="88" r="14" fill="#ef4444"/>
       <circle cx="236" cy="88" r="14" fill="#ffffff"/>
       <circle cx="264" cy="88" r="14" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Mái hiên kẻ sọc đỏ-trắng nhô ra che nắng trước cửa tiệm -> "awning" (mái hiên)!',
    visualCue: 'Mái hiên kẻ sọc che nắng cửa hàng',
    accentColor: '#ea580c',
  },
  V094: {
    svg: sceneSvg(
      '#e0f2fe',
      '#38bdf8',
      `<rect x="64" y="20" width="192" height="144" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
       <rect x="116" y="34" width="88" height="72" rx="4" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>
       <line x1="160" y1="34" x2="160" y2="106" stroke="#0284c7" stroke-width="2.5"/>
       <!-- Projecting balcony slab and railing -->
       <rect x="44" y="136" width="232" height="14" rx="3" fill="#475569"/>
       <line x1="52" y1="92" x2="268" y2="92" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
       <g stroke="#334155" stroke-width="3">
         <line x1="64" y1="92" x2="64" y2="136"/><line x1="92" y1="92" x2="92" y2="136"/>
         <line x1="120" y1="92" x2="120" y2="136"/><line x1="148" y1="92" x2="148" y2="136"/>
         <line x1="176" y1="92" x2="176" y2="136"/><line x1="204" y1="92" x2="204" y2="136"/>
         <line x1="232" y1="92" x2="232" y2="136"/><line x1="256" y1="92" x2="256" y2="136"/>
       </g>
       <rect x="70" y="114" width="26" height="22" rx="3" fill="#b45309"/>
       <circle cx="83" cy="106" r="14" fill="#16a34a"/>
       <rect x="220" y="114" width="26" height="22" rx="3" fill="#b45309"/>
       <circle cx="233" cy="106" r="14" fill="#22c55e"/>`
    ),
    memoryHookVi: 'Lan can nhô ra ngoài tầng lầu có chậu cây xanh -> "balcony" (ban công)!',
    visualCue: 'Ban công tầng lầu có chậu cây',
    accentColor: '#0284c7',
  },
  V095: {
    svg: sceneSvg(
      '#fefce8',
      '#facc15',
      `<!-- Tall iced beverage glass + coffee cup -->
       <polygon points="88,46 154,46 144,152 98,152" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
       <polygon points="94,76 148,76 144,152 98,152" fill="#f97316"/>
       <line x1="132" y1="22" x2="118" y2="108" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
       <circle cx="112" cy="96" r="8" fill="#fef9c3" opacity="0.7"/>
       <circle cx="132" cy="116" r="6" fill="#fef9c3" opacity="0.7"/>
       <!-- Coffee mug -->
       <rect x="178" y="84" width="60" height="68" rx="10" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <path d="M238 98 C260 98 260 134 238 134" fill="none" stroke="#475569" stroke-width="5"/>
       <rect x="184" y="92" width="48" height="14" rx="4" fill="#78350f"/>
       <path d="M196 72 Q202 60 196 48" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
       <path d="M214 72 Q220 60 214 48" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Ly nước trái cây có ống hút và tách cà phê nóng -> "beverage" (đồ uống nói chung)!',
    visualCue: 'Ly nước giải khát & tách cà phê',
    accentColor: '#eab308',
  },
  V096: {
    svg: sceneSvg(
      '#f0fdf4',
      '#4ade80',
      `<rect x="180" y="24" width="108" height="136" rx="6" fill="#78350f"/>
       <rect x="190" y="36" width="88" height="32" fill="#fef3c7"/>
       <rect x="190" y="76" width="88" height="32" fill="#fef3c7"/>
       <rect x="190" y="116" width="88" height="32" fill="#fef3c7"/>
       <rect x="196" y="42" width="12" height="26" fill="#ef4444"/><rect x="212" y="40" width="14" height="28" fill="#3b82f6"/>
       <rect x="230" y="44" width="12" height="24" fill="#10b981"/><rect x="246" y="40" width="16" height="28" fill="#f59e0b"/>
       <!-- Person browsing calmly -->
       <circle cx="96" cy="54" r="18" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
       <path d="M74 78 C74 72 118 72 118 78 L124 156 L68 156 Z" fill="#6366f1"/>
       <path d="M112 96 L154 96" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
       <circle cx="156" cy="70" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
       <line x1="166" y1="80" x2="178" y2="92" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Khách hàng thong thả dạo mắt xem lướt qua các kệ sách/hàng -> "browsing" (xem lướt)!',
    visualCue: 'Khách xem lướt hàng hóa trên kệ',
    accentColor: '#16a34a',
  },
  V097: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0284c7',
      `<!-- Cargo ship carrying stacked shipping containers -->
       <path d="M26 146 Q68 134 110 146 T194 146 T294 146 L294 176 L26 176 Z" fill="#38bdf8" opacity="0.55"/>
       <polygon points="46,112 274,112 252,146 66,146" fill="#1e293b"/>
       <rect x="218" y="62" width="38" height="50" rx="3" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
       <rect x="226" y="72" width="22" height="12" fill="#0ea5e9"/>
       <rect x="68" y="84" width="46" height="28" rx="2" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
       <rect x="116" y="84" width="46" height="28" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
       <rect x="164" y="84" width="46" height="28" rx="2" fill="#10b981" stroke="#047857" stroke-width="2"/>
       <rect x="92" y="56" width="46" height="28" rx="2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
       <rect x="140" y="56" width="46" height="28" rx="2" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>`
    ),
    memoryHookVi: 'Tàu thủy chở đầy container hàng hóa lớn -> "cargo" (hàng hóa vận chuyển)!',
    visualCue: 'Tàu chở các thùng container hàng hóa',
    accentColor: '#0284c7',
  },
  V098: {
    svg: sceneSvg(
      '#fef3c7',
      '#d97706',
      `<polygon points="94,70 160,42 226,70 160,98" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>
       <polygon points="94,70 160,98 160,154 94,126" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
       <polygon points="226,70 160,98 160,154 226,126" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <!-- Packing tape & open flaps -->
       <line x1="127" y1="56" x2="193" y2="84" stroke="#fef3c7" stroke-width="8"/>
       <rect x="176" y="106" width="32" height="18" rx="2" fill="#fffbeb"/>
       <line x1="180" y1="112" x2="204" y2="112" stroke="#78350f" stroke-width="2"/>
       <line x1="180" y1="118" x2="198" y2="118" stroke="#78350f" stroke-width="2"/>`
    ),
    memoryHookVi: 'Thùng các-tông dán băng keo vuông vức -> "carton" (thùng giấy các-tông)!',
    visualCue: 'Thùng giấy các-tông dán băng keo',
    accentColor: '#d97706',
  },
  V099: {
    svg: sceneSvg(
      '#fffbeb',
      '#f59e0b',
      `<circle cx="62" cy="42" r="22" fill="#fbbf24"/>
       <rect x="0" y="128" width="320" height="52" fill="#e2e8f0"/>
       <!-- Long dark shadow cast to the right -->
       <polygon points="122,138 292,158 292,134 134,128" fill="#334155" opacity="0.42"/>
       <!-- Tree casting shadow -->
       <rect x="116" y="88" width="16" height="48" fill="#78350f"/>
       <circle cx="124" cy="68" r="28" fill="#16a34a"/>
       <circle cx="106" cy="78" r="18" fill="#22c55e"/>
       <circle cx="142" cy="78" r="18" fill="#15803d"/>
       <line x1="88" y1="54" x2="260" y2="132" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 5"/>`
    ),
    memoryHookVi: 'Mặt trời chiếu xiên khiến thân cây đổ bóng dài xuống mặt đường -> "cast a shadow"!',
    visualCue: 'Cây đổ bóng dài xuống lối đi',
    accentColor: '#d97706',
  },
  V100: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<rect x="44" y="106" width="232" height="52" rx="6" fill="#0f766e"/>
       <rect x="38" y="96" width="244" height="14" rx="4" fill="#14b8a6"/>
       <!-- Cash register & POS screen -->
       <rect x="172" y="54" width="66" height="42" rx="5" fill="#1e293b"/>
       <rect x="180" y="60" width="50" height="24" rx="3" fill="#38bdf8"/>
       <text x="205" y="77" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#0f172a">$24</text>
       <!-- Groceries & card reader -->
       <rect x="74" y="66" width="44" height="30" rx="4" fill="#f59e0b"/>
       <path d="M84 66 Q96 46 108 66" fill="none" stroke="#b45309" stroke-width="4"/>
       <rect x="130" y="74" width="26" height="22" rx="3" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Quầy tính tiền có máy POS hiển thị giá $24 và túi hàng -> "checkout counter" (quầy thanh toán)!',
    visualCue: 'Quầy thanh toán có máy tính tiền',
    accentColor: '#0d9488',
  },
  V101: {
    svg: sceneSvg(
      '#f1f5f9',
      '#64748b',
      `<!-- Sidewalk, raised curb stone, asphalt street & parked wheel -->
       <rect x="0" y="96" width="320" height="34" fill="#cbd5e1"/>
       <rect x="0" y="128" width="320" height="52" fill="#334155"/>
       <!-- Distinct curb edge with yellow/white markings -->
       <rect x="0" y="118" width="320" height="16" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
       <rect x="20" y="120" width="48" height="12" fill="#facc15"/>
       <rect x="116" y="120" width="48" height="12" fill="#facc15"/>
       <rect x="212" y="120" width="48" height="12" fill="#facc15"/>
       <!-- Delivery van parked next to curb -->
       <rect x="136" y="54" width="122" height="62" rx="8" fill="#3b82f6"/>
       <rect x="220" y="64" width="30" height="24" rx="4" fill="#bae6fd"/>
       <circle cx="164" cy="118" r="14" fill="#0f172a" stroke="#e2e8f0" stroke-width="3"/>
       <circle cx="234" cy="118" r="14" fill="#0f172a" stroke="#e2e8f0" stroke-width="3"/>
       <path d="M84 96 L84 114" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
       <polygon points="78,110 90,110 84,120" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Gờ bó vỉa sơn vàng phân cách vỉa hè và lòng đường xe đậu -> "curb" (lề đường / bó vỉa)!',
    visualCue: 'Bó vỉa hè sát bánh xe đậu bên đường',
    accentColor: '#475569',
  },
  V102: {
    svg: sceneSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Glass pastry display case -->
       <rect x="52" y="114" width="216" height="44" rx="6" fill="#78350f"/>
       <polygon points="56,114 78,44 242,44 264,114" fill="#e0f2fe" opacity="0.72" stroke="#0284c7" stroke-width="3"/>
       <line x1="70" y1="80" x2="250" y2="80" stroke="#38bdf8" stroke-width="3"/>
       <!-- Items displayed inside -->
       <ellipse cx="106" cy="74" rx="16" ry="10" fill="#f59e0b"/>
       <ellipse cx="160" cy="74" rx="16" ry="10" fill="#ec4899"/>
       <ellipse cx="214" cy="74" rx="16" ry="10" fill="#d97706"/>
       <rect x="92" y="96" width="28" height="16" rx="4" fill="#fb7185"/>
       <rect x="146" y="96" width="28" height="16" rx="4" fill="#fbbf24"/>
       <rect x="200" y="96" width="28" height="16" rx="4" fill="#a855f7"/>
       <line x1="88" y1="54" x2="78" y2="92" stroke="#ffffff" stroke-width="4" opacity="0.7"/>`
    ),
    memoryHookVi: 'Tủ kính trong suốt trưng bày bánh ngọt thành tầng ngay ngắn -> "display case" (tủ kính trưng bày)!',
    visualCue: 'Tủ kính trưng bày đồ ăn/sản phẩm',
    accentColor: '#ec4899',
  },
  V103: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0ea5e9',
      `<rect x="0" y="122" width="320" height="58" fill="#38bdf8" opacity="0.5"/>
       <!-- Wooden pier -->
       <rect x="194" y="100" width="110" height="14" rx="3" fill="#92400e"/>
       <rect x="210" y="114" width="10" height="44" fill="#78350f"/>
       <rect x="274" y="114" width="10" height="44" fill="#78350f"/>
       <!-- Sailboat tied/docked to pier -->
       <polygon points="48,118 176,118 160,142 64,142" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
       <line x1="112" y1="36" x2="112" y2="118" stroke="#475569" stroke-width="4"/>
       <polygon points="116,42 162,108 116,108" fill="#ef4444"/>
       <polygon points="108,52 72,108 108,108" fill="#3b82f6"/>
       <!-- Rope tied to cleat -->
       <path d="M174 122 Q188 128 202 106" fill="none" stroke="#f59e0b" stroke-width="4"/>`
    ),
    memoryHookVi: 'Thuyền buồm buộc dây neo đậu sát bến tàu gỗ -> "docked" (đang neo đậu tại bến)!',
    visualCue: 'Thuyền buồm buộc dây neo đậu sát bến',
    accentColor: '#0284c7',
  },
  V104: {
    svg: sceneSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<!-- Wooden chair -->
       <rect x="108" y="42" width="10" height="122" rx="3" fill="#78350f"/>
       <rect x="198" y="42" width="10" height="122" rx="3" fill="#78350f"/>
       <rect x="108" y="106" width="100" height="12" rx="3" fill="#92400e"/>
       <rect x="118" y="48" width="80" height="22" rx="3" fill="#b45309"/>
       <!-- Coat/jacket draped over back of chair -->
       <path d="M102 44 C122 32 194 32 214 44 L222 102 L192 108 L184 82 L134 82 L126 112 L94 104 Z" fill="#6366f1" stroke="#312e81" stroke-width="3"/>
       <path d="M144 40 L160 66 L176 40" fill="none" stroke="#c7d2fe" stroke-width="3"/>`
    ),
    memoryHookVi: 'Chiếc áo khoác vắt phủ vắt ngang qua lưng ghế -> "draped over" (vắt/phủ lên trên)!',
    visualCue: 'Áo khoác vắt phủ lên lưng ghế',
    accentColor: '#7c3aed',
  },
  V105: {
    svg: sceneSvg(
      '#faf5ff',
      '#a855f7',
      `<!-- Museum spotlight, framed painting & sculpture pedestal -->
       <polygon points="96,20 144,20 176,120 64,120" fill="#fde047" opacity="0.22"/>
       <rect x="66" y="34" width="104" height="74" rx="4" fill="#78350f"/>
       <rect x="76" y="44" width="84" height="54" fill="#e0f2fe"/>
       <polygon points="82,94 108,62 134,94" fill="#10b981"/>
       <circle cx="142" cy="58" r="9" fill="#f59e0b"/>
       <!-- Sculpture on pedestal -->
       <rect x="206" y="102" width="52" height="58" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
       <ellipse cx="232" cy="74" rx="18" ry="26" fill="#a855f7" stroke="#6b21a8" stroke-width="2.5"/>
       <line x1="48" y1="154" x2="276" y2="154" stroke="#ef4444" stroke-width="3" stroke-dasharray="10 6"/>`
    ),
    memoryHookVi: 'Tranh đóng khung và tượng đặt trên bệ dưới ánh đèn bảo tàng -> "exhibit" (vật trưng bày/triển lãm)!',
    visualCue: 'Tranh & tượng trưng bày trong bảo tàng',
    accentColor: '#9333ea',
  },
  V106: {
    svg: sceneSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Stone basin & arcing water jets -->
       <ellipse cx="160" cy="146" rx="108" ry="18" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
       <rect x="148" y="88" width="24" height="54" fill="#94a3b8"/>
       <ellipse cx="160" cy="90" rx="48" ry="11" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
       <rect x="154" y="64" width="12" height="24" fill="#94a3b8"/>
       <!-- Water arcs -->
       <path d="M160 62 Q132 16 96 138" fill="none" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/>
       <path d="M160 62 Q188 16 224 138" fill="none" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/>
       <path d="M160 62 Q144 36 122 88" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
       <path d="M160 62 Q176 36 198 88" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Đài đá phun tia nước cong vòng tung bọt -> "fountain" (đài phun nước)!',
    visualCue: 'Đài phun nước với các tia nước cong',
    accentColor: '#0891b2',
  },
  V107: {
    svg: sceneSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Presenter gesturing toward projection screen -->
       <rect x="154" y="26" width="132" height="86" rx="6" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <rect x="172" y="76" width="18" height="24" fill="#3b82f6"/>
       <rect x="198" y="62" width="18" height="38" fill="#10b981"/>
       <rect x="224" y="48" width="18" height="52" fill="#f59e0b"/>
       <!-- Presenter with raised pointing arm -->
       <circle cx="86" cy="56" r="18" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
       <path d="M64 80 L108 80 L114 156 L58 156 Z" fill="#1e293b"/>
       <path d="M104 94 L152 68" stroke="#fed7aa" stroke-width="10" stroke-linecap="round"/>
       <path d="M138 48 Q154 44 162 56" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Diễn giả giơ tay ra hiệu hướng về màn hình thuyết trình -> "gesture" (ra hiệu / cử chỉ tay)!',
    visualCue: 'Diễn giả giơ tay ra hiệu về phía bảng',
    accentColor: '#2563eb',
  },
  V108: {
    svg: sceneSvg(
      '#f0f9ff',
      '#0284c7',
      `<!-- Diagonal stairs & prominent metal handrail -->
       <polyline points="42,158 92,158 92,134 142,134 142,110 192,110 192,86 242,86 242,62 284,62" fill="none" stroke="#64748b" stroke-width="5"/>
       <!-- Handrail bar & posts -->
       <line x1="48" y1="108" x2="274" y2="24" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>
       <line x1="72" y1="100" x2="72" y2="156" stroke="#334155" stroke-width="5"/>
       <line x1="164" y1="66" x2="164" y2="110" stroke="#334155" stroke-width="5"/>
       <line x1="252" y1="32" x2="252" y2="62" stroke="#334155" stroke-width="5"/>
       <!-- Hand gripping handrail -->
       <circle cx="154" cy="68" r="13" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Bàn tay nắm dọc thanh tay vịn nghiêng theo bậc cầu thang -> "handrail" (tay vịn cầu thang)!',
    visualCue: 'Bàn tay nắm thanh tay vịn cầu thang',
    accentColor: '#0284c7',
  },
  V109: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Machinery/document under close inspection with magnifying glass -->
       <rect x="64" y="42" width="136" height="106" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
       <circle cx="116" cy="95" r="24" fill="#64748b"/>
       <circle cx="116" cy="95" r="10" fill="#f8fafc"/>
       <circle cx="164" cy="76" r="14" fill="#94a3b8"/>
       <!-- Large magnifying glass inspecting closely -->
       <circle cx="192" cy="86" r="36" fill="#e0f2fe" opacity="0.82" stroke="#0f766e" stroke-width="7"/>
       <line x1="218" y1="112" x2="258" y2="152" stroke="#0f766e" stroke-width="11" stroke-linecap="round"/>
       <path d="M180 86 l8 8 l16 -18" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
    memoryHookVi: 'Soi kính lúp kiểm tra kỹ từng chi tiết máy móc -> "inspect" (kiểm tra kỹ lưỡng)!',
    visualCue: 'Kính lúp kiểm tra kỹ thiết bị',
    accentColor: '#059669',
  },
  V110: {
    svg: sceneSvg(
      '#f1f5f9',
      '#475569',
      `<!-- Aerial 4-way road intersection with crosswalks & traffic light -->
       <rect x="112" y="0" width="96" height="180" fill="#334155"/>
       <rect x="0" y="54" width="320" height="72" fill="#334155"/>
       <line x1="160" y1="0" x2="160" y2="48" stroke="#facc15" stroke-width="4" stroke-dasharray="10 8"/>
       <line x1="160" y1="132" x2="160" y2="180" stroke="#facc15" stroke-width="4" stroke-dasharray="10 8"/>
       <line x1="0" y1="90" x2="104" y2="90" stroke="#facc15" stroke-width="4" stroke-dasharray="10 8"/>
       <line x1="216" y1="90" x2="320" y2="90" stroke="#facc15" stroke-width="4" stroke-dasharray="10 8"/>
       <rect x="122" y="42" width="76" height="6" fill="#ffffff"/>
       <rect x="122" y="132" width="76" height="6" fill="#ffffff"/>
       <rect x="236" y="16" width="22" height="44" rx="5" fill="#0f172a"/>
       <circle cx="247" cy="26" r="5" fill="#ef4444"/>
       <circle cx="247" cy="38" r="5" fill="#facc15"/>
       <circle cx="247" cy="50" r="5" fill="#22c55e"/>
       <rect x="52" y="64" width="34" height="18" rx="4" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Hai con đường cắt vuông góc tạo thành ngã tư có đèn tín hiệu -> "intersection" (giao lộ / ngã tư)!',
    visualCue: 'Ngã tư đường giao nhau có đèn giao thông',
    accentColor: '#334155',
  },
  V111: {
    svg: sceneSvg(
      '#fefce8',
      '#eab308',
      `<rect x="220" y="20" width="66" height="146" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
       <!-- Leaning wooden ladder -->
       <line x1="108" y1="162" x2="196" y2="24" stroke="#b45309" stroke-width="8" stroke-linecap="round"/>
       <line x1="154" y1="162" x2="242" y2="24" stroke="#b45309" stroke-width="8" stroke-linecap="round"/>
       <g stroke="#d97706" stroke-width="6" stroke-linecap="round">
         <line x1="120" y1="142" x2="166" y2="142"/>
         <line x1="134" y1="120" x2="180" y2="120"/>
         <line x1="148" y1="98" x2="194" y2="98"/>
         <line x1="162" y1="76" x2="208" y2="76"/>
         <line x1="176" y1="54" x2="222" y2="54"/>
       </g>`
    ),
    memoryHookVi: 'Chiếc thang gỗ nhiều bậc dựng dựa vào bức tường -> "ladder" (cái thang)!',
    visualCue: 'Cái thang gỗ dựng vào tường',
    accentColor: '#ca8a04',
  },
  V112: {
    svg: sceneSvg(
      '#1e293b',
      '#facc15',
      `<rect x="0" y="148" width="320" height="32" fill="#334155"/>
       <!-- Glowing street lamp post -->
       <polygon points="154,60 226,60 264,148 116,148" fill="#fef08a" opacity="0.22"/>
       <rect x="122" y="42" width="12" height="114" rx="3" fill="#94a3b8"/>
       <rect x="112" y="144" width="32" height="12" rx="3" fill="#64748b"/>
       <path d="M128 46 Q128 24 166 24 L196 24" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
       <rect x="176" y="24" width="36" height="14" rx="5" fill="#cbd5e1"/>
       <ellipse cx="194" cy="40" rx="16" ry="9" fill="#fde047"/>`
    ),
    memoryHookVi: 'Cột đèn đường vươn cao tỏa ánh sáng vàng xuống vỉa hè -> "lamp post" (cột đèn đường)!',
    visualCue: 'Cột đèn đường đang phát sáng',
    accentColor: '#eab308',
  },
  V113: {
    svg: sceneSvg(
      '#dcfce7',
      '#22c55e',
      `<rect x="0" y="92" width="320" height="88" fill="#4ade80"/>
       <path d="M0 112 Q80 96 160 112 T320 112 L320 180 L0 180 Z" fill="#22c55e"/>
       <path d="M0 140 Q100 124 200 140 T320 136 L320 180 L0 180 Z" fill="#16a34a"/>
       <!-- Grass tufts & park bench -->
       <g stroke="#14532d" stroke-width="3" stroke-linecap="round" fill="none">
         <path d="M54 134 L48 118 M54 134 L56 116 M54 134 L64 120"/>
         <path d="M244 148 L238 132 M244 148 L246 130 M244 148 L254 134"/>
         <path d="M148 160 L142 146 M148 160 L150 144 M148 160 L158 148"/>
       </g>
       <circle cx="268" cy="44" r="20" fill="#fde047"/>`
    ),
    memoryHookVi: 'Thảm cỏ xanh mướt trải rộng ngoài công viên/sân vườn -> "lawn" (bãi cỏ)!',
    visualCue: 'Bãi cỏ xanh trải rộng dưới nắng',
    accentColor: '#16a34a',
  },
  V114: {
    svg: sceneSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Retail display shelf stocked with tagged merchandise -->
       <rect x="44" y="34" width="232" height="122" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
       <line x1="44" y1="78" x2="276" y2="78" stroke="#475569" stroke-width="4"/>
       <line x1="44" y1="120" x2="276" y2="120" stroke="#475569" stroke-width="4"/>
       <rect x="62" y="46" width="32" height="30" rx="4" fill="#ef4444"/>
       <rect x="106" y="50" width="32" height="26" rx="4" fill="#3b82f6"/>
       <rect x="150" y="44" width="34" height="32" rx="4" fill="#10b981"/>
       <rect x="196" y="48" width="60" height="28" rx="4" fill="#f59e0b"/>
       <!-- Price tags -->
       <rect x="72" y="90" width="44" height="28" rx="4" fill="#8b5cf6"/>
       <rect x="136" y="88" width="48" height="30" rx="4" fill="#ec4899"/>
       <polygon points="204,90 250,90 258,104 250,118 204,118" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
       <text x="228" y="109" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#713f12">$$$</text>`
    ),
    memoryHookVi: 'Các mặt hàng gắn nhãn giá xếp kín kệ bày bán -> "merchandise" (hàng hóa bày bán)!',
    visualCue: 'Hàng hóa gắn nhãn giá xếp trên kệ',
    accentColor: '#ea580c',
  },
  V115: {
    svg: sceneSvg(
      '#ecfdf5',
      '#22c55e',
      `<!-- Tall grass on right, freshly mowed short grass on left -->
       <rect x="0" y="128" width="168" height="52" fill="#86efac"/>
       <rect x="168" y="114" width="152" height="66" fill="#16a34a"/>
       <!-- Lawnmower pushing right -->
       <line x1="78" y1="62" x2="128" y2="122" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <line x1="66" y1="62" x2="92" y2="62" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
       <rect x="118" y="112" width="76" height="26" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
       <circle cx="132" cy="140" r="14" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
       <circle cx="182" cy="140" r="12" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
       <path d="M206 100 L226 100" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
       <polygon points="224,94 236,100 224,106" fill="#15803d"/>`
    ),
    memoryHookVi: 'Máy cắt cỏ màu đỏ đẩy tới làm phẳng thảm cỏ cao -> "mow" (cắt cỏ)!',
    visualCue: 'Đẩy máy cắt cỏ trên bãi cỏ',
    accentColor: '#16a34a',
  },
  V116: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0284c7',
      `<!-- Elevated deck/balcony overlooking mountains and calm lake -->
       <polygon points="104,106 164,40 224,106" fill="#64748b"/>
       <polygon points="184,106 244,50 304,106" fill="#475569"/>
       <rect x="104" y="106" width="216" height="44" fill="#38bdf8"/>
       <!-- Foreground viewing terrace -->
       <rect x="16" y="118" width="124" height="62" fill="#92400e"/>
       <line x1="20" y1="90" x2="138" y2="90" stroke="#78350f" stroke-width="5"/>
       <line x1="44" y1="90" x2="44" y2="118" stroke="#78350f" stroke-width="4"/>
       <line x1="94" y1="90" x2="94" y2="118" stroke="#78350f" stroke-width="4"/>
       <line x1="134" y1="90" x2="134" y2="118" stroke="#78350f" stroke-width="4"/>
       <!-- Sightline arrow looking out -->
       <path d="M96 66 L176 78" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 4"/>
       <polygon points="174,71 188,80 172,84" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Sân gỗ trên cao hướng tầm nhìn thẳng ra hồ nước và núi -> "overlook" (nhìn ra cảnh)!',
    visualCue: 'Sân trên cao nhìn ra cảnh hồ núi',
    accentColor: '#0284c7',
  },
  V117: {
    svg: sceneSvg(
      '#fef3c7',
      '#f59e0b',
      `<!-- Paved outdoor patio with table, chairs & umbrella -->
       <rect x="0" y="132" width="320" height="48" fill="#cbd5e1"/>
       <line x1="80" y1="132" x2="60" y2="180" stroke="#94a3b8" stroke-width="2"/>
       <line x1="160" y1="132" x2="160" y2="180" stroke="#94a3b8" stroke-width="2"/>
       <line x1="240" y1="132" x2="260" y2="180" stroke="#94a3b8" stroke-width="2"/>
       <!-- Patio umbrella & table -->
       <line x1="160" y1="44" x2="160" y2="152" stroke="#475569" stroke-width="5"/>
       <path d="M74 68 Q160 12 246 68 Z" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
       <ellipse cx="160" cy="116" rx="54" ry="12" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <rect x="76" y="106" width="26" height="38" rx="4" fill="#0ea5e9"/>
       <rect x="218" y="106" width="26" height="38" rx="4" fill="#0ea5e9"/>`
    ),
    memoryHookVi: 'Bàn ghế và dù che đặt trên sân gạch ngoài trời -> "patio" (sân hiên ngoài trời)!',
    visualCue: 'Bàn dù ngoài trời trên sân hiên lát gạch',
    accentColor: '#f97316',
  },
  V118: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0ea5e9',
      `<!-- Wooden pier stretching over water -->
       <rect x="0" y="96" width="320" height="84" fill="#38bdf8"/>
       <path d="M20 132 Q60 122 100 132 T180 132 T260 132" fill="none" stroke="#bae6fd" stroke-width="3"/>
       <!-- Wooden planks perspective -->
       <polygon points="44,162 126,88 194,88 276,162" fill="#b45309" stroke="#78350f" stroke-width="3"/>
       <line x1="64" y1="144" x2="256" y2="144" stroke="#78350f" stroke-width="2.5"/>
       <line x1="84" y1="126" x2="236" y2="126" stroke="#78350f" stroke-width="2.5"/>
       <line x1="104" y1="108" x2="216" y2="108" stroke="#78350f" stroke-width="2.5"/>
       <!-- Pilings -->
       <rect x="114" y="72" width="12" height="36" rx="3" fill="#78350f"/>
       <rect x="194" y="72" width="12" height="36" rx="3" fill="#78350f"/>
       <rect x="56" y="128" width="14" height="44" rx="3" fill="#78350f"/>
       <rect x="250" y="128" width="14" height="44" rx="3" fill="#78350f"/>`
    ),
    memoryHookVi: 'Cầu gỗ có cọc vươn thẳng ra mặt nước -> "pier" (cầu tàu / bến tàu)!',
    visualCue: 'Cầu tàu bằng gỗ vươn ra mặt nước',
    accentColor: '#0284c7',
  },
  V119: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Wooden speaking podium with microphone -->
       <rect x="114" y="148" width="92" height="14" rx="4" fill="#78350f"/>
       <polygon points="122,74 198,74 190,148 130,148" fill="#b45309" stroke="#78350f" stroke-width="3"/>
       <polygon points="104,64 216,64 206,78 114,78" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
       <!-- Microphone gooseneck -->
       <path d="M186 64 Q192 38 166 38" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
       <ellipse cx="162" cy="38" rx="9" ry="6" fill="#334155"/>
       <!-- Sound waves -->
       <path d="M138 30 Q128 38 138 46" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round"/>
       <path d="M126 24 Q112 38 126 52" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Bục gỗ có gắn micro hướng lên diễn giả -> "podium" (bục phát biểu)!',
    visualCue: 'Bục phát biểu bằng gỗ có gắn micro',
    accentColor: '#4f46e5',
  },
  V120: {
    svg: sceneSvg(
      '#fef2f2',
      '#f87171',
      `<!-- Brick wall on right + bicycle propped diagonally against it -->
       <rect x="206" y="22" width="84" height="142" fill="#dc2626" stroke="#991b1b" stroke-width="2.5"/>
       <g stroke="#fecaca" stroke-width="2">
         <line x1="206" y1="50" x2="290" y2="50"/><line x1="206" y1="78" x2="290" y2="78"/>
         <line x1="206" y1="106" x2="290" y2="106"/><line x1="206" y1="134" x2="290" y2="134"/>
       </g>
       <!-- Bicycle propped against wall -->
       <circle cx="94" cy="134" r="24" fill="none" stroke="#1e293b" stroke-width="4.5"/>
       <circle cx="178" cy="134" r="24" fill="none" stroke="#1e293b" stroke-width="4.5"/>
       <path d="M94 134 L132 92 L178 134 M132 92 L182 92 L178 134" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linejoin="round"/>
       <line x1="182" y1="92" x2="204" y2="76" stroke="#334155" stroke-width="5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Xe đạp dựng nghiêng tựa thẳng vào bức tường gạch -> "propped against" (được dựng tựa vào)!',
    visualCue: 'Xe đạp dựng tựa vào tường gạch',
    accentColor: '#dc2626',
  },
  V121: {
    svg: sceneSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<!-- Metal clothing rack with hangers -->
       <line x1="58" y1="44" x2="262" y2="44" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <line x1="68" y1="44" x2="68" y2="152" stroke="#475569" stroke-width="6"/>
       <line x1="252" y1="44" x2="252" y2="152" stroke="#475569" stroke-width="6"/>
       <line x1="48" y1="152" x2="272" y2="152" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <!-- Shirts hanging neatly -->
       <path d="M88 64 L106 54 L124 64 L120 124 L92 124 Z" fill="#ef4444"/>
       <path d="M132 64 L150 54 L168 64 L164 124 L136 124 Z" fill="#3b82f6"/>
       <path d="M176 64 L194 54 L212 64 L208 124 L180 124 Z" fill="#10b981"/>
       <path d="M214 64 L230 54 L244 64 L240 124 L218 124 Z" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Khung giá kim loại treo đầy áo quần thẳng hàng -> "rack" (giá treo / kệ hàng)!',
    visualCue: 'Giá treo quần áo bằng kim loại',
    accentColor: '#7c3aed',
  },
  V122: {
    svg: sceneSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Building facade + metal construction scaffolding -->
       <rect x="64" y="24" width="192" height="140" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.5"/>
       <!-- Scaffolding pipes & X-braces -->
       <g stroke="#ea580c" stroke-width="4.5">
         <line x1="56" y1="36" x2="56" y2="164"/><line x1="160" y1="36" x2="160" y2="164"/><line x1="264" y1="36" x2="264" y2="164"/>
         <line x1="50" y1="68" x2="270" y2="68"/><line x1="50" y1="118" x2="270" y2="118"/>
       </g>
       <g stroke="#fb923c" stroke-width="2.5">
         <line x1="56" y1="68" x2="160" y2="118"/><line x1="160" y1="68" x2="56" y2="118"/>
         <line x1="160" y1="68" x2="264" y2="118"/><line x1="264" y1="68" x2="160" y2="118"/>
       </g>
       <rect x="52" y="62" width="216" height="8" rx="2" fill="#92400e"/>
       <rect x="52" y="112" width="216" height="8" rx="2" fill="#92400e"/>`
    ),
    memoryHookVi: 'Khung giàn sắt đan chéo X dựng dọc mặt ngoài tòa nhà -> "scaffold" (giàn giáo xây dựng)!',
    visualCue: 'Khung giàn giáo sắt dọc tòa nhà',
    accentColor: '#ea580c',
  },
  V123: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<circle cx="268" cy="36" r="20" fill="#fbbf24"/>
       <!-- Lush tree canopy shading a park bench underneath -->
       <ellipse cx="142" cy="148" rx="88" ry="18" fill="#0f172a" opacity="0.22"/>
       <rect x="76" y="76" width="18" height="72" fill="#78350f"/>
       <circle cx="88" cy="56" r="38" fill="#15803d"/>
       <circle cx="132" cy="52" r="40" fill="#16a34a"/>
       <circle cx="174" cy="64" r="30" fill="#22c55e"/>
       <!-- Shaded park bench -->
       <rect x="116" y="118" width="84" height="12" rx="3" fill="#b45309"/>
       <rect x="116" y="102" width="84" height="10" rx="3" fill="#d97706"/>
       <line x1="126" y1="130" x2="126" y2="152" stroke="#475569" stroke-width="5"/>
       <line x1="190" y1="130" x2="190" y2="152" stroke="#475569" stroke-width="5"/>`
    ),
    memoryHookVi: 'Ghế công viên nằm gọn dưới tán cây râm mát -> "shaded" (được che bóng mát)!',
    visualCue: 'Ghế công viên râm mát dưới tán cây',
    accentColor: '#15803d',
  },
  V124: {
    svg: sceneSvg(
      '#f0fdf4',
      '#34d399',
      `<rect x="0" y="138" width="320" height="42" fill="#cbd5e1"/>
       <!-- Tree-lined walkway + two people strolling leisurely -->
       <rect x="38" y="72" width="12" height="66" fill="#78350f"/>
       <circle cx="44" cy="56" r="26" fill="#22c55e"/>
       <rect x="266" y="72" width="12" height="66" fill="#78350f"/>
       <circle cx="272" cy="56" r="26" fill="#16a34a"/>
       <!-- Person 1 -->
       <circle cx="128" cy="64" r="14" fill="#fed7aa"/>
       <rect x="116" y="80" width="24" height="36" rx="6" fill="#3b82f6"/>
       <line x1="122" y1="116" x2="112" y2="148" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
       <line x1="134" y1="116" x2="144" y2="148" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
       <!-- Person 2 -->
       <circle cx="182" cy="68" r="13" fill="#fed7aa"/>
       <rect x="171" y="83" width="22" height="34" rx="6" fill="#ec4899"/>
       <line x1="177" y1="117" x2="168" y2="148" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <line x1="187" y1="117" x2="196" y2="148" stroke="#334155" stroke-width="6" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Hai người thong thả tản bộ dọc hàng cây công viên -> "stroll" (đi dạo thong thả)!',
    visualCue: 'Đi dạo thong thả dọc lối đi hàng cây',
    accentColor: '#10b981',
  },
  V125: {
    svg: sceneSvg(
      '#fefce8',
      '#f59e0b',
      `<rect x="0" y="142" width="320" height="38" fill="#cbd5e1"/>
       <!-- Broom sweeping autumn leaves -->
       <line x1="186" y1="26" x2="132" y2="116" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
       <polygon points="114,114 150,114 162,148 102,148" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
       <line x1="120" y1="118" x2="116" y2="146" stroke="#a16207" stroke-width="2"/>
       <line x1="132" y1="118" x2="132" y2="146" stroke="#a16207" stroke-width="2"/>
       <line x1="144" y1="118" x2="148" y2="146" stroke="#a16207" stroke-width="2"/>
       <!-- Swept leaves & motion curve -->
       <ellipse cx="78" cy="144" rx="12" ry="6" fill="#ea580c"/>
       <ellipse cx="58" cy="136" rx="10" ry="5" fill="#f59e0b"/>
       <path d="M104 128 Q82 118 62 126" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5 3"/>`
    ),
    memoryHookVi: 'Cây chổi quét gọn đống lá rụng trên nền gạch -> "sweep" (quét dọn)!',
    visualCue: 'Cây chổi đang quét lá trên sàn',
    accentColor: '#d97706',
  },
  V126: {
    svg: sceneSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Airport/luggage push trolley loaded with suitcases -->
       <line x1="68" y1="54" x2="96" y2="134" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <line x1="56" y1="54" x2="82" y2="54" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
       <rect x="92" y="128" width="160" height="12" rx="4" fill="#475569"/>
       <circle cx="114" cy="148" r="14" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
       <circle cx="228" cy="148" r="14" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
       <!-- Suitcases on trolley -->
       <rect x="108" y="76" width="66" height="52" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>
       <rect x="178" y="88" width="58" height="40" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <rect x="128" y="48" width="52" height="28" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Xe đẩy 4 bánh chất đầy vali hành lý -> "trolley" (xe đẩy hàng / xe đẩy hành lý)!',
    visualCue: 'Xe đẩy chất đầy vali hành lý',
    accentColor: '#2563eb',
  },
  V127: {
    svg: sceneSvg(
      '#fef3c7',
      '#f97316',
      `<!-- Delivery truck back open + boxes moving down arrow -->
       <rect x="44" y="44" width="136" height="86" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
       <rect x="54" y="54" width="114" height="66" fill="#dbeafe"/>
       <circle cx="88" cy="140" r="16" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
       <rect x="74" y="82" width="40" height="34" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>
       <!-- Box being unloaded onto ground -->
       <rect x="214" y="114" width="48" height="42" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <path d="M148 74 Q198 70 226 100" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
       <polygon points="218,104 234,108 232,92" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Mũi tên chuyển thùng hàng từ thùng xe tải xuống mặt đất -> "unload" (dỡ hàng xuống)!',
    visualCue: 'Dỡ thùng hàng từ xe tải xuống đất',
    accentColor: '#ea580c',
  },
  V128: {
    svg: sceneSvg(
      '#f8fafc',
      '#64748b',
      `<!-- Hanging rail with kitchen utensils: fork, spoon, spatula, whisk -->
       <line x1="42" y1="34" x2="278" y2="34" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <!-- Fork -->
       <line x1="88" y1="38" x2="88" y2="112" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
       <path d="M76 112 L76 144 M88 112 L88 144 M100 112 L100 144 M76 112 L100 112" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
       <!-- Spoon -->
       <line x1="142" y1="38" x2="142" y2="108" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <ellipse cx="142" cy="128" rx="14" ry="22" fill="#94a3b8" stroke="#475569" stroke-width="3"/>
       <!-- Spatula -->
       <line x1="196" y1="38" x2="196" y2="104" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <rect x="178" y="104" width="36" height="44" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
       <!-- Knife -->
       <line x1="246" y1="38" x2="246" y2="92" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
       <path d="M242 92 L254 92 L254 148 Q242 138 242 92 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Dàn nĩa, muỗng, xẻng, dao treo ngay ngắn trong bếp -> "utensil" (dụng cụ nhà bếp/ăn uống)!',
    visualCue: 'Bộ dụng cụ bếp nĩa, muỗng, xẻng treo giá',
    accentColor: '#475569',
  },
  V129: {
    svg: sceneSvg(
      '#fef3c7',
      '#16a34a',
      `<!-- Classic one-wheel garden wheelbarrow filled with soil -->
       <path d="M120 74 Q166 44 214 74 Z" fill="#78350f"/>
       <polygon points="104,74 236,74 216,120 124,120" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
       <line x1="60" y1="84" x2="248" y2="134" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
       <line x1="126" y1="118" x2="114" y2="152" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
       <circle cx="248" cy="136" r="20" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>
       <circle cx="248" cy="136" r="6" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Xe cút kít 1 bánh trước chở đầy đất làm vườn -> "wheelbarrow" (xe cút kít)!',
    visualCue: 'Xe cút kít 1 bánh chở đầy đất',
    accentColor: '#16a34a',
  },
  VE071: {
    svg: sceneSvg(
      '#f1f5f9',
      '#6366f1',
      `<!-- Factory/airport conveyor belt with rollers & moving boxes -->
       <rect x="34" y="108" width="252" height="32" rx="16" fill="#334155" stroke="#0f172a" stroke-width="3"/>
       <circle cx="58" cy="124" r="9" fill="#94a3b8"/><circle cx="108" cy="124" r="9" fill="#94a3b8"/>
       <circle cx="158" cy="124" r="9" fill="#94a3b8"/><circle cx="208" cy="124" r="9" fill="#94a3b8"/>
       <circle cx="258" cy="124" r="9" fill="#94a3b8"/>
       <rect x="64" y="66" width="46" height="40" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <rect x="136" y="74" width="48" height="32" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
       <rect x="208" y="62" width="46" height="44" rx="4" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <path d="M96 42 L214 42" stroke="#6366f1" stroke-width="4" stroke-linecap="round"/>
       <polygon points="212,35 228,42 212,49" fill="#6366f1"/>`
    ),
    memoryHookVi: 'Băng chuyền con lăn đưa các thùng hàng chạy liên tục -> "conveyor" (băng chuyền)!',
    visualCue: 'Băng chuyền con lăn vận chuyển hàng',
    accentColor: '#4f46e5',
  },
  VE079: {
    svg: sceneSvg(
      '#fefce8',
      '#eab308',
      `<!-- Warehouse forklift lifting a pallet -->
       <rect x="66" y="84" width="96" height="54" rx="8" fill="#eab308" stroke="#a16207" stroke-width="3"/>
       <path d="M88 84 L96 44 L148 44 L156 84" fill="none" stroke="#1e293b" stroke-width="5"/>
       <rect x="170" y="34" width="12" height="114" rx="2" fill="#334155"/>
       <path d="M182 114 L256 114" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
       <rect x="192" y="68" width="58" height="42" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
       <circle cx="90" cy="142" r="16" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
       <circle cx="146" cy="142" r="16" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
       <path d="M268 106 L268 62" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <polygon points="262,66 268,52 274,66" fill="#16a34a"/>`
    ),
    memoryHookVi: 'Xe nâng màu vàng nâng cao kiện hàng bằng càng sắt -> "forklift" (xe nâng hàng)!',
    visualCue: 'Xe nâng hàng màu vàng nâng pallet',
    accentColor: '#ca8a04',
  },
  VE112: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0284c7',
      `<!-- Large ocean cargo vessel -->
       <rect x="0" y="132" width="320" height="48" fill="#38bdf8" opacity="0.6"/>
       <polygon points="32,102 288,102 262,144 58,144" fill="#0f172a"/>
       <rect x="76" y="72" width="150" height="30" rx="3" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
       <rect x="108" y="42" width="66" height="30" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
       <rect x="128" y="24" width="22" height="18" fill="#ef4444"/>
       <circle cx="96" cy="87" r="5" fill="#0284c7"/><circle cx="122" cy="87" r="5" fill="#0284c7"/>
       <circle cx="148" cy="87" r="5" fill="#0284c7"/><circle cx="174" cy="87" r="5" fill="#0284c7"/>`
    ),
    memoryHookVi: 'Con tàu thủy cỡ lớn rẽ sóng vượt đại dương -> "vessel" (tàu thủy lớn)!',
    visualCue: 'Tàu thủy lớn chạy trên biển',
    accentColor: '#0369a1',
  },
  VE325: {
    svg: sceneSvg(
      '#eef2ff',
      '#4f46e5',
      `<!-- Data center server rack (left) + restaurant server tray (right) -->
       <rect x="44" y="34" width="104" height="118" rx="8" fill="#1e293b"/>
       <rect x="56" y="46" width="80" height="22" rx="4" fill="#334155"/>
       <circle cx="68" cy="57" r="4" fill="#22c55e"/><circle cx="82" cy="57" r="4" fill="#38bdf8"/>
       <rect x="56" y="78" width="80" height="22" rx="4" fill="#334155"/>
       <circle cx="68" cy="89" r="4" fill="#22c55e"/><circle cx="82" cy="89" r="4" fill="#facc15"/>
       <rect x="56" y="110" width="80" height="22" rx="4" fill="#334155"/>
       <circle cx="68" cy="121" r="4" fill="#22c55e"/>
       <!-- Cloche serving tray -->
       <path d="M188 106 A44 44 0 0 1 276 106 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
       <circle cx="232" cy="58" r="6" fill="#475569"/>
       <rect x="176" y="106" width="112" height="10" rx="5" fill="#334155"/>`
    ),
    memoryHookVi: 'Hai nghĩa TOEIC hay gặp: tủ máy chủ mạng (IT) hoặc khay phục vụ bàn -> "server"!',
    visualCue: 'Tủ máy chủ IT & khay phục vụ bàn',
    accentColor: '#4f46e5',
  },
  VE336: {
    svg: sceneSvg(
      '#f0fdf4',
      '#10b981',
      `<!-- Supermarket aisle perspective between tall shelves -->
       <polygon points="124,42 196,42 264,176 56,176" fill="#e2e8f0"/>
       <polygon points="20,24 124,42 56,176 20,176" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <polygon points="300,24 196,42 264,176 300,176" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
       <path d="M160 154 L160 72" stroke="#10b981" stroke-width="6" stroke-dasharray="10 6" stroke-linecap="round"/>
       <polygon points="150,78 160,58 170,78" fill="#10b981"/>`
    ),
    memoryHookVi: 'Lối đi thẳng tắp ở giữa hai dãy kệ hàng siêu thị -> "aisle" (lối đi giữa kệ/dãy ghế)!',
    visualCue: 'Lối đi giữa hai dãy kệ hàng',
    accentColor: '#059669',
  },
  VE337: {
    svg: sceneSvg(
      '#fff7ed',
      '#ea580c',
      `<!-- Chef/gardener apron with neck strap & front pocket -->
       <path d="M132 52 Q160 18 188 52" fill="none" stroke="#9a3412" stroke-width="5"/>
       <path d="M118 52 L202 52 L218 156 L102 156 Z" fill="#f97316" stroke="#9a3412" stroke-width="3"/>
       <line x1="68" y1="92" x2="112" y2="92" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>
       <line x1="208" y1="92" x2="252" y2="92" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>
       <rect x="132" y="102" width="56" height="34" rx="5" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Chiếc tạp dề có dây vòng cổ và túi trước bụng -> "apron" (tạp dề)!',
    visualCue: 'Tạp dề có dây đeo cổ và túi trước',
    accentColor: '#ea580c',
  },
  VE338: {
    svg: sceneSvg(
      '#fef3c7',
      '#d97706',
      `<!-- Stone architectural archway -->
       <rect x="44" y="24" width="232" height="140" rx="6" fill="#d6d3d1" stroke="#57534e" stroke-width="3"/>
       <path d="M96 164 L96 96 A64 64 0 0 1 224 96 L224 164 Z" fill="#bae6fd" stroke="#78350f" stroke-width="6"/>
       <path d="M112 164 L138 118 L182 118 L208 164 Z" fill="#cbd5e1"/>`
    ),
    memoryHookVi: 'Lối đi uốn cong hình mái vòm đá cổ điển -> "archway" (lối đi mái vòm)!',
    visualCue: 'Cổng lối đi hình mái vòm bằng đá',
    accentColor: '#b45309',
  },
  VE339: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Document + giant paperclip attaching a tag -->
       <rect x="76" y="34" width="116" height="122" rx="8" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <line x1="96" y1="64" x2="172" y2="64" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <line x1="96" y1="88" x2="160" y2="88" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <line x1="96" y1="112" x2="148" y2="112" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <!-- Paperclip -->
       <path d="M194 64 L194 114 A18 18 0 0 0 230 114 L230 56 A12 12 0 0 0 206 56 L206 108 A6 6 0 0 0 218 108 L218 68" fill="none" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Chiếc ghim kẹp đính kèm tệp/nhãn vào hồ sơ -> "attach" (gắn vào / đính kèm)!',
    visualCue: 'Kẹp ghim đính kèm tài liệu',
    accentColor: '#4f46e5',
  },
  VE340: {
    svg: sceneSvg(
      '#eff6ff',
      '#2563eb',
      `<!-- Formal office suit blazer + tie -->
       <polygon points="104,48 160,34 216,48 232,154 88,154" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
       <polygon points="136,42 160,104 184,42" fill="#ffffff"/>
       <polygon points="154,48 166,48 170,94 160,108 150,94" fill="#ef4444"/>
       <circle cx="160" cy="126" r="4" fill="#94a3b8"/>
       <circle cx="160" cy="142" r="4" fill="#94a3b8"/>`
    ),
    memoryHookVi: 'Bộ vest công sở chỉnh tề với cà vạt đỏ -> "attire" (trang phục chỉnh tề)!',
    visualCue: 'Bộ trang phục vest công sở & cà vạt',
    accentColor: '#1d4ed8',
  },
  VE341: {
    svg: sceneSvg(
      '#fef3c7',
      '#b45309',
      `<!-- Wooden staircase banister with vertical balusters -->
       <polygon points="38,162 282,70 282,162" fill="#e2e8f0"/>
       <line x1="38" y1="114" x2="282" y2="24" stroke="#92400e" stroke-width="11" stroke-linecap="round"/>
       <g stroke="#b45309" stroke-width="6">
         <line x1="68" y1="104" x2="68" y2="152"/><line x1="104" y1="90" x2="104" y2="138"/>
         <line x1="140" y1="76" x2="140" y2="124"/><line x1="176" y1="62" x2="176" y2="110"/>
         <line x1="212" y1="48" x2="212" y2="96"/><line x1="248" y1="36" x2="248" y2="84"/>
       </g>`
    ),
    memoryHookVi: 'Hàng trụ gỗ dọc nâng đỡ thanh tay vịn cầu thang -> "banister" (tay vịn & lan can cầu thang)!',
    visualCue: 'Lan can tay vịn cầu thang gỗ',
    accentColor: '#b45309',
  },
  VE342: {
    svg: sceneSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Hanging promotional street banner between two poles -->
       <rect x="44" y="24" width="10" height="140" rx="3" fill="#475569"/>
       <rect x="266" y="24" width="10" height="140" rx="3" fill="#475569"/>
       <line x1="54" y1="44" x2="266" y2="44" stroke="#334155" stroke-width="3"/>
       <polygon points="66,44 254,44 254,116 160,104 66,116" fill="#ec4899" stroke="#9d174d" stroke-width="3"/>
       <polygon points="154,60 160,72 174,72 163,80 167,92 154,84 141,92 145,80 134,72 148,72" fill="#fde047"/>`
    ),
    memoryHookVi: 'Tấm băng rôn hồng căng ngang giữa hai cột đường phố -> "banner" (biểu ngữ / băng rôn)!',
    visualCue: 'Băng rôn biểu ngữ treo giữa hai cột',
    accentColor: '#db2777',
  },
};
