import { VOCAB_VISUALS_PART1_A } from './vocabVisualsPart1A';
import { VOCAB_VISUALS_PART1_B } from './vocabVisualsPart1B';

export interface VocabVisual {
  svg: string;
  memoryHookVi: string;
  visualCue: string;
  accentColor: string;
}

/**
 * Wraps unique scene artwork inside a light/dark-safe 320x180 card canvas.
 * Zero <defs> IDs are used so rendering 12+ SVGs simultaneously in Match Dash never collides.
 */
function cardSvg(bg: string, blobColor: string, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" rx="16" fill="${bg}"/><circle cx="46" cy="34" r="54" fill="${blobColor}" opacity="0.22"/><circle cx="286" cy="154" r="62" fill="${blobColor}" opacity="0.18"/>${inner}</svg>`;
}

const VISUALS_01_30: Record<string, VocabVisual> = {
  V001: {
    svg: cardSvg(
      '#fef3c7',
      '#f59e0b',
      `<rect x="64" y="148" width="192" height="12" rx="3" fill="#78350f"/>
       <rect x="78" y="106" width="76" height="42" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
       <line x1="116" y1="106" x2="116" y2="122" stroke="#fde68a" stroke-width="6"/>
       <rect x="164" y="106" width="76" height="42" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <line x1="202" y1="106" x2="202" y2="122" stroke="#fde68a" stroke-width="6"/>
       <rect x="98" y="64" width="76" height="42" rx="4" fill="#ea580c" stroke="#9a3412" stroke-width="2.5"/>
       <line x1="136" y1="64" x2="136" y2="80" stroke="#fed7aa" stroke-width="6"/>
       <rect x="122" y="24" width="76" height="40" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <line x1="160" y1="24" x2="160" y2="38" stroke="#fef3c7" stroke-width="6"/>`
    ),
    memoryHookVi: 'Thấy các thùng các-tông xếp chồng tầng tầng lớp lớp lên pallet gỗ là nhớ ngay "be stacked on"!',
    visualCue: 'Thùng xếp chồng nhiều tầng',
    accentColor: '#f59e0b',
  },
  V002: {
    svg: cardSvg(
      '#e0f2fe',
      '#38bdf8',
      `<rect x="0" y="132" width="320" height="48" fill="#cbd5e1"/>
       <line x1="24" y1="126" x2="296" y2="126" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
       <g stroke="#0f172a" stroke-width="3" fill="none">
         <circle cx="62" cy="126" r="18"/><circle cx="128" cy="126" r="18"/>
         <circle cx="194" cy="126" r="18"/><circle cx="260" cy="126" r="18"/>
         <path d="M62 126 L74 88 L90 88" stroke="#0284c7" stroke-width="3.5"/>
         <path d="M128 126 L140 88 L156 88" stroke="#0284c7" stroke-width="3.5"/>
         <path d="M194 126 L206 88 L222 88" stroke="#0284c7" stroke-width="3.5"/>
         <path d="M260 126 L272 88 L288 88" stroke="#0284c7" stroke-width="3.5"/>
       </g>
       <path d="M40 54 L280 54" stroke="#0284c7" stroke-width="3" stroke-dasharray="8 6"/>
       <polygon points="280,48 294,54 280,60" fill="#0284c7"/>`
    ),
    memoryHookVi: 'Bốn chiếc xe đạp xếp thẳng hàng tăm tắp dọc theo thanh sắt -> "be lined up along"!',
    visualCue: 'Xếp thẳng hàng dọc theo lối',
    accentColor: '#0ea5e9',
  },
  V003: {
    svg: cardSvg(
      '#ecfdf5',
      '#34d399',
      `<rect x="202" y="24" width="22" height="140" rx="4" fill="#64748b"/>
       <line x1="176" y1="98" x2="298" y2="98" stroke="#475569" stroke-width="5"/>
       <line x1="264" y1="98" x2="264" y2="164" stroke="#475569" stroke-width="5"/>
       <!-- Person leaning diagonally against wall/post -->
       <circle cx="176" cy="54" r="16" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
       <path d="M174 72 L152 118 L178 122 L198 78 Z" fill="#2563eb"/>
       <line x1="186" y1="86" x2="202" y2="102" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
       <line x1="158" y1="118" x2="132" y2="162" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
       <line x1="172" y1="120" x2="154" y2="162" stroke="#334155" stroke-width="9" stroke-linecap="round"/>
       <path d="M126 70 Q144 58 156 72" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="4 3"/>`
    ),
    memoryHookVi: 'Hình dáng người nghiêng vai tựa lưng vào cột tường -> "lean against" (dựa vào)!',
    visualCue: 'Nghiêng người tựa vào cột',
    accentColor: '#10b981',
  },
  V004: {
    svg: cardSvg(
      '#eff6ff',
      '#60a5fa',
      `<rect x="188" y="22" width="106" height="142" rx="4" fill="#92400e"/>
       <rect x="196" y="34" width="90" height="32" fill="#fef3c7"/>
       <rect x="196" y="76" width="90" height="32" fill="#fef3c7"/>
       <rect x="196" y="118" width="90" height="32" fill="#fef3c7"/>
       <rect x="206" y="40" width="16" height="26" rx="2" fill="#ef4444"/>
       <rect x="228" y="42" width="14" height="24" rx="2" fill="#3b82f6"/>
       <rect x="248" y="38" width="16" height="28" rx="2" fill="#10b981"/>
       <!-- Person stretching arm upward to top shelf -->
       <circle cx="108" cy="70" r="16" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
       <path d="M92 88 L124 88 L130 148 L86 148 Z" fill="#0ea5e9"/>
       <path d="M120 94 L162 66 L204 52" fill="none" stroke="#fed7aa" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M150 48 L194 34" stroke="#ef4444" stroke-width="3" stroke-dasharray="5 3"/>
       <polygon points="194,29 204,31 196,39" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Cánh tay vươn dài hướng thẳng lên món đồ trên kệ cao nhất -> "reach for" (với tay lấy)!',
    visualCue: 'Giơ tay với đồ trên kệ cao',
    accentColor: '#3b82f6',
  },
  V005: {
    svg: cardSvg(
      '#f1f5f9',
      '#94a3b8',
      `<ellipse cx="160" cy="112" rx="56" ry="16" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <rect x="155" y="128" width="10" height="34" fill="#475569"/>
       <line x1="132" y1="162" x2="188" y2="162" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
       <!-- Empty chairs left and right -->
       <rect x="64" y="90" width="32" height="10" rx="3" fill="#0ea5e9"/>
       <rect x="62" y="64" width="8" height="84" rx="2" fill="#0284c7"/>
       <line x1="92" y1="100" x2="92" y2="148" stroke="#0284c7" stroke-width="5"/>
       <rect x="224" y="90" width="32" height="10" rx="3" fill="#0ea5e9"/>
       <rect x="250" y="64" width="8" height="84" rx="2" fill="#0284c7"/>
       <line x1="228" y1="100" x2="228" y2="148" stroke="#0284c7" stroke-width="5"/>
       <!-- Dashed empty seat rings -->
       <circle cx="80" cy="46" r="14" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4 3"/>
       <line x1="70" y1="36" x2="90" y2="56" stroke="#ef4444" stroke-width="2.5"/>
       <circle cx="240" cy="46" r="14" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4 3"/>
       <line x1="230" y1="36" x2="250" y2="56" stroke="#ef4444" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Hai chiếc ghế trống trơn có vòng gạch chéo phía trên không một bóng người ngồi -> "unoccupied"!',
    visualCue: 'Bàn ghế trống không có người',
    accentColor: '#64748b',
  },
  V006: {
    svg: cardSvg(
      '#dcfce7',
      '#22c55e',
      `<rect x="0" y="114" width="320" height="66" fill="#475569"/>
       <!-- Zebra crosswalk stripes -->
       <rect x="34" y="128" width="44" height="14" rx="2" fill="#ffffff"/>
       <rect x="104" y="128" width="44" height="14" rx="2" fill="#ffffff"/>
       <rect x="174" y="128" width="44" height="14" rx="2" fill="#ffffff"/>
       <rect x="244" y="128" width="44" height="14" rx="2" fill="#ffffff"/>
       <!-- Walking person silhouette -->
       <circle cx="152" cy="44" r="15" fill="#0f172a"/>
       <path d="M150 62 L144 102" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
       <path d="M148 70 L178 88" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
       <path d="M148 70 L122 86" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
       <path d="M144 102 L120 138" stroke="#0f172a" stroke-width="9" stroke-linecap="round"/>
       <path d="M144 102 L174 136" stroke="#0f172a" stroke-width="9" stroke-linecap="round"/>
       <polygon points="246,34 274,62 246,90 218,62" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
       <circle cx="246" cy="52" r="4" fill="#0f172a"/><line x1="246" y1="56" x2="246" y2="74" stroke="#0f172a" stroke-width="3"/>`
    ),
    memoryHookVi: 'Người đang sải bước trên vạch kẻ trắng qua đường kèm biển báo vàng -> "pedestrian" (người đi bộ)!',
    visualCue: 'Người đi bộ qua vạch kẻ đường',
    accentColor: '#10b981',
  },
  V007: {
    svg: cardSvg(
      '#f0f9ff',
      '#0284c7',
      `<polygon points="26,158 294,158 294,132 230,132 230,108 166,108 166,84 102,84 102,158" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
       <!-- Bold highlighted handrail/railing -->
       <line x1="68" y1="42" x2="292" y2="112" stroke="#ea580c" stroke-width="10" stroke-linecap="round"/>
       <line x1="92" y1="50" x2="92" y2="128" stroke="#c2410c" stroke-width="6"/>
       <line x1="156" y1="70" x2="156" y2="108" stroke="#c2410c" stroke-width="6"/>
       <line x1="220" y1="90" x2="220" y2="132" stroke="#c2410c" stroke-width="6"/>
       <line x1="280" y1="108" x2="280" y2="146" stroke="#c2410c" stroke-width="6"/>
       <circle cx="156" cy="68" r="14" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 3"/>`
    ),
    memoryHookVi: 'Thanh tay vịn màu cam nổi bật chạy dọc bậc thang -> "railing" (lan can / tay vịn)!',
    visualCue: 'Tay vịn lan can dọc cầu thang',
    accentColor: '#0ea5e9',
  },
  V008: {
    svg: cardSvg(
      '#e0f2fe',
      '#0284c7',
      `<rect x="0" y="102" width="320" height="78" fill="#38bdf8"/>
       <path d="M20 124 Q45 118 70 124 T120 124" fill="none" stroke="#bae6fd" stroke-width="3"/>
       <!-- Wooden pier/dock -->
       <rect x="0" y="138" width="218" height="22" fill="#92400e"/>
       <rect x="52" y="114" width="14" height="32" rx="2" fill="#78350f"/>
       <rect x="168" y="114" width="14" height="32" rx="2" fill="#78350f"/>
       <!-- Boat moored with yellow rope -->
       <polygon points="104,88 264,88 244,116 122,116" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
       <rect x="150" y="64" width="66" height="24" rx="4" fill="#ef4444"/>
       <path d="M122 100 Q94 124 66 124" fill="none" stroke="#facc15" stroke-width="4"/>
       <circle cx="66" cy="124" r="5" fill="#facc15"/>`
    ),
    memoryHookVi: 'Con thuyền trắng buộc dây thừng vàng neo chặt vào cọc cầu tàu gỗ -> "be docked at"!',
    visualCue: 'Thuyền buộc dây neo tại cầu tàu',
    accentColor: '#0284c7',
  },
  V009: {
    svg: cardSvg(
      '#fefce8',
      '#facc15',
      `<circle cx="268" cy="40" r="22" fill="#f59e0b"/>
       <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
         <line x1="234" y1="40" x2="220" y2="40"/><line x1="244" y1="62" x2="232" y2="74"/>
         <line x1="268" y1="70" x2="268" y2="84"/>
       </g>
       <!-- Large shade umbrella casting cool dark shadow below -->
       <ellipse cx="144" cy="156" rx="88" ry="14" fill="#64748b" opacity="0.45"/>
       <line x1="144" y1="68" x2="144" y2="156" stroke="#334155" stroke-width="5"/>
       <path d="M56 76 Q144 12 232 76 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>
       <rect x="108" y="132" width="72" height="10" rx="3" fill="#b45309"/>
       <rect x="118" y="142" width="8" height="16" fill="#78350f"/>
       <rect x="162" y="142" width="8" height="16" fill="#78350f"/>`
    ),
    memoryHookVi: 'Chiếc ô lớn chắn nắng mặt trời, phủ bóng mát dịu xuống chiếc ghế bên dưới -> "be shaded by"!',
    visualCue: 'Che bóng mát dưới tán ô',
    accentColor: '#10b981',
  },
  V010: {
    svg: cardSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<rect x="0" y="0" width="320" height="22" fill="#334155"/>
       <!-- Three hanging pendant lamps suspended from ceiling -->
       <line x1="82" y1="22" x2="82" y2="86" stroke="#475569" stroke-width="3"/>
       <path d="M56 106 Q82 72 108 106 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
       <circle cx="82" cy="110" r="9" fill="#fef08a"/>

       <line x1="160" y1="22" x2="160" y2="66" stroke="#475569" stroke-width="3"/>
       <path d="M132 88 Q160 52 188 88 Z" fill="#6366f1" stroke="#4338ca" stroke-width="2.5"/>
       <circle cx="160" cy="92" r="10" fill="#fef08a"/>

       <line x1="238" y1="22" x2="238" y2="96" stroke="#475569" stroke-width="3"/>
       <path d="M212 116 Q238 82 264 116 Z" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
       <circle cx="238" cy="120" r="9" fill="#fef08a"/>
       <!-- Light cones -->
       <polygon points="62,112 102,112 116,168 48,168" fill="#fde047" opacity="0.22"/>
       <polygon points="138,94 182,94 202,168 118,168" fill="#fde047" opacity="0.22"/>
       <polygon points="218,122 258,122 272,168 204,168" fill="#fde047" opacity="0.22"/>`
    ),
    memoryHookVi: 'Ba chùm đèn thả dây treo lơ lửng từ trần nhà xuống -> "be suspended from"!',
    visualCue: 'Đèn treo lơ lửng từ trần',
    accentColor: '#8b5cf6',
  },
  V011: {
    svg: cardSvg(
      '#dcfce7',
      '#16a34a',
      `<rect x="164" y="48" width="128" height="106" rx="26" fill="#15803d"/>
       <circle cx="182" cy="64" r="24" fill="#16a34a"/>
       <circle cx="228" cy="54" r="26" fill="#22c55e"/>
       <circle cx="272" cy="66" r="24" fill="#16a34a"/>
       <!-- Giant garden shears snipping leaves -->
       <line x1="58" y1="84" x2="176" y2="108" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
       <line x1="58" y1="126" x2="176" y2="100" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
       <circle cx="116" cy="105" r="7" fill="#f59e0b"/>
       <circle cx="48" cy="82" r="12" fill="none" stroke="#ef4444" stroke-width="5"/>
       <circle cx="48" cy="128" r="12" fill="none" stroke="#ef4444" stroke-width="5"/>
       <!-- Snipped falling leaves -->
       <ellipse cx="144" cy="144" rx="7" ry="4" fill="#22c55e" transform="rotate(25 144 144)"/>
       <ellipse cx="164" cy="158" rx="6" ry="3.5" fill="#16a34a" transform="rotate(-20 164 158)"/>`
    ),
    memoryHookVi: 'Chiếc kéo lớn cắt tỉa gọn bụi cây xanh với lá rụng bay ra -> "trim" (cắt tỉa)!',
    visualCue: 'Dùng kéo cắt tỉa hàng rào cây',
    accentColor: '#10b981',
  },
  V012: {
    svg: cardSvg(
      '#f1f5f9',
      '#64748b',
      `<rect x="0" y="116" width="320" height="64" fill="#334155"/>
       <!-- Brick/paver pattern being laid -->
       <rect x="18" y="126" width="44" height="18" rx="2" fill="#94a3b8"/>
       <rect x="68" y="126" width="44" height="18" rx="2" fill="#cbd5e1"/>
       <rect x="118" y="126" width="44" height="18" rx="2" fill="#94a3b8"/>
       <rect x="42" y="148" width="44" height="18" rx="2" fill="#cbd5e1"/>
       <rect x="92" y="148" width="44" height="18" rx="2" fill="#94a3b8"/>
       <!-- Road roller machine -->
       <rect x="188" y="64" width="76" height="44" rx="6" fill="#eab308" stroke="#854d0e" stroke-width="3"/>
       <rect x="200" y="42" width="44" height="24" rx="3" fill="#bae6fd" stroke="#854d0e" stroke-width="2.5"/>
       <circle cx="182" cy="116" r="24" fill="#475569" stroke="#1e293b" stroke-width="4"/>
       <circle cx="256" cy="122" r="18" fill="#1e293b"/>`
    ),
    memoryHookVi: 'Xe lu vàng đang cán phẳng mặt đường và lát gạch mới -> "pave" (lát đường / trải nhựa)!',
    visualCue: 'Xe lu trải nhựa lát mặt đường',
    accentColor: '#f59e0b',
  },
  V013: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Balance scale comparing Bar A vs Bar B side by side -->
       <rect x="40" y="34" width="102" height="114" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="3"/>
       <rect x="58" y="96" width="24" height="36" rx="3" fill="#93c5fd"/>
       <rect x="94" y="68" width="24" height="64" rx="3" fill="#3b82f6"/>
       <rect x="178" y="34" width="102" height="114" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="3"/>
       <rect x="196" y="84" width="24" height="48" rx="3" fill="#6ee7b7"/>
       <rect x="232" y="50" width="24" height="82" rx="3" fill="#10b981"/>
       <circle cx="160" cy="91" r="18" fill="#4f46e5"/>
       <path d="M150 86 L170 86 M150 96 L170 96" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Hai bảng biểu đặt cạnh nhau để đối chiếu số liệu A và B -> "comparative" (mang tính so sánh)!',
    visualCue: 'Đặt 2 biểu đồ cạnh nhau so sánh',
    accentColor: '#6366f1',
  },
  V014: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Shield + steady clockwork gear + 100% check -->
       <path d="M160 22 L226 46 L220 108 Q214 146 160 164 Q106 146 100 108 L94 46 Z" fill="#10b981" stroke="#047857" stroke-width="3"/>
       <polyline points="130,92 152,114 194,68" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <g fill="#f59e0b">
         <polygon points="54,70 58,82 70,82 60,89 64,101 54,94 44,101 48,89 38,82 50,82"/>
         <polygon points="266,70 270,82 282,82 272,89 276,101 266,94 256,101 260,89 250,82 262,82"/>
       </g>`
    ),
    memoryHookVi: 'Chiếc khiên xanh tích dấu chuẩn chỉnh kèm 2 ngôi sao vàng -> vận hành "reliably" (đáng tin cậy)!',
    visualCue: 'Khiên tích xanh ổn định đáng tin',
    accentColor: '#10b981',
  },
  V015: {
    svg: cardSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Clipboard checklist + large magnifying glass -->
       <rect x="68" y="28" width="112" height="130" rx="8" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <rect x="102" y="18" width="44" height="18" rx="4" fill="#64748b"/>
       <polyline points="86,66 94,74 108,58" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <line x1="118" y1="68" x2="160" y2="68" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <polyline points="86,100 94,108 108,92" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <line x1="118" y1="102" x2="160" y2="102" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <circle cx="208" cy="84" r="34" fill="#bae6fd" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="6"/>
       <line x1="232" y1="108" x2="262" y2="144" stroke="#1e3a8a" stroke-width="11" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Kính lúp soi sát từng dòng trên bảng kiểm tra an toàn -> "inspection" (sự kiểm tra / thanh tra)!',
    visualCue: 'Kính lúp soi kỹ bảng kiểm tra',
    accentColor: '#3b82f6',
  },
  V016: {
    svg: cardSvg(
      '#ecfdf5',
      '#22c55e',
      `<!-- Receipt on left + curved green return arrow + dollar coin back to wallet -->
       <rect x="40" y="42" width="70" height="96" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="3"/>
       <line x1="54" y1="64" x2="96" y2="64" stroke="#94a3b8" stroke-width="4"/>
       <line x1="54" y1="82" x2="90" y2="82" stroke="#94a3b8" stroke-width="4"/>
       <line x1="54" y1="100" x2="84" y2="100" stroke="#94a3b8" stroke-width="4"/>
       <path d="M126 62 Q178 24 222 62" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
       <polygon points="222,50 236,66 214,68" fill="#16a34a"/>
       <path d="M226 122 Q176 156 126 122" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
       <polygon points="126,134 114,118 136,116" fill="#16a34a"/>
       <circle cx="242" cy="92" r="32" fill="#facc15" stroke="#ca8a04" stroke-width="3.5"/>
       <text x="242" y="103" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#713f12">$</text>`
    ),
    memoryHookVi: 'Nộp hóa đơn chi phí rồi mũi tên xanh hoàn tiền đô-la quay về ví -> "reimbursement" (hoàn tiền)!',
    visualCue: 'Nộp hóa đơn nhận tiền hoàn lại',
    accentColor: '#10b981',
  },
  V017: {
    svg: cardSvg(
      '#fef3c7',
      '#f97316',
      `<!-- Speeding stopwatch with lightning bolt -->
       <line x1="34" y1="66" x2="86" y2="66" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>
       <line x1="22" y1="92" x2="78" y2="92" stroke="#fb923c" stroke-width="5" stroke-linecap="round"/>
       <line x1="42" y1="118" x2="86" y2="118" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>
       <circle cx="168" cy="94" r="54" fill="#ffffff" stroke="#ea580c" stroke-width="6"/>
       <rect x="154" y="24" width="28" height="14" rx="4" fill="#ea580c"/>
       <line x1="168" y1="94" x2="168" y2="60" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
       <line x1="168" y1="94" x2="196" y2="94" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
       <polygon points="254,44 232,92 252,92 240,136 280,80 258,80" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Đồng hồ bấm giờ lao vút với tia sét vàng -> nhanh chóng, kịp thời = "prompt"!',
    visualCue: 'Đồng hồ tốc độ kèm tia sét',
    accentColor: '#f97316',
  },
  V018: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Open book with glowing lightbulb and spark rays -->
       <path d="M58 118 Q108 102 160 120 Q212 102 262 118 L262 152 Q212 136 160 154 Q108 136 58 152 Z" fill="#ffffff" stroke="#4f46e5" stroke-width="3"/>
       <line x1="160" y1="120" x2="160" y2="154" stroke="#4f46e5" stroke-width="3"/>
       <circle cx="160" cy="64" r="28" fill="#fde047" stroke="#eab308" stroke-width="3"/>
       <rect x="148" y="90" width="24" height="12" rx="3" fill="#64748b"/>
       <text x="160" y="74" text-anchor="middle" font-size="28" font-weight="bold" font-family="serif" fill="#4338ca">i</text>
       <g stroke="#eab308" stroke-width="4" stroke-linecap="round">
         <line x1="160" y1="16" x2="160" y2="28"/><line x1="112" y1="36" x2="122" y2="44"/>
         <line x1="208" y1="36" x2="198" y2="44"/><line x1="106" y1="68" x2="120" y2="68"/>
         <line x1="214" y1="68" x2="200" y2="68"/>
       </g>`
    ),
    memoryHookVi: 'Quyển sách mở tỏa ra bóng đèn sáng rực chữ "i" -> đầy thông tin bổ ích = "informative"!',
    visualCue: 'Sách mở tỏa sáng bóng đèn tri thức',
    accentColor: '#6366f1',
  },
  V019: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Empty store shelves with red zero badge -->
       <rect x="52" y="34" width="216" height="118" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="4"/>
       <line x1="52" y1="74" x2="268" y2="74" stroke="#64748b" stroke-width="4"/>
       <line x1="52" y1="114" x2="268" y2="114" stroke="#64748b" stroke-width="4"/>
       <!-- Dashed ghost box outlines showing missing items -->
       <rect x="74" y="44" width="38" height="24" rx="3" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="4 3"/>
       <rect x="142" y="44" width="38" height="24" rx="3" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="4 3"/>
       <rect x="208" y="44" width="38" height="24" rx="3" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="4 3"/>
       <circle cx="160" cy="96" r="30" fill="#ef4444" stroke="#ffffff" stroke-width="4"/>
       <text x="160" y="107" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#ffffff">0</text>`
    ),
    memoryHookVi: 'Kệ kho trống trơn chỉ còn bóng mờ và con số 0 đỏ rực -> "out of stock" (hết hàng)!',
    visualCue: 'Kệ hàng trống trơn số 0',
    accentColor: '#ef4444',
  },
  V020: {
    svg: cardSvg(
      '#fef3c7',
      '#f59e0b',
      `<!-- Calendar with date crossed out and curved arrow jumping to new date -->
       <rect x="64" y="26" width="192" height="132" rx="12" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <rect x="64" y="26" width="192" height="32" rx="12" fill="#f59e0b"/>
       <rect x="64" y="44" width="192" height="14" fill="#f59e0b"/>
       <circle cx="104" cy="24" r="6" fill="#334155"/><circle cx="216" cy="24" r="6" fill="#334155"/>
       <!-- Old date crossed out -->
       <rect x="86" y="76" width="44" height="44" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="2.5"/>
       <text x="108" y="106" text-anchor="middle" font-size="20" font-weight="bold" font-family="sans-serif" fill="#ef4444">12</text>
       <line x1="90" y1="80" x2="126" y2="116" stroke="#ef4444" stroke-width="3"/>
       <!-- New date highlighted -->
       <rect x="190" y="96" width="46" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
       <text x="213" y="127" text-anchor="middle" font-size="20" font-weight="bold" font-family="sans-serif" fill="#15803d">19</text>
       <path d="M132 82 Q174 58 206 90" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
       <polygon points="212,96 196,90 208,80" fill="#2563eb"/>`
    ),
    memoryHookVi: 'Gạch bỏ ngày 12 trên lịch và bắn mũi tên dời sang ngày 19 -> "reschedule" (dời lịch)!',
    visualCue: 'Mũi tên chuyển ngày trên lịch',
    accentColor: '#f59e0b',
  },
  V021: {
    svg: cardSvg(
      '#fdf4ff',
      '#a855f7',
      `<!-- Org chart crown leader overseeing 3 team members -->
       <circle cx="160" cy="54" r="22" fill="#7c3aed"/>
       <polygon points="146,32 152,20 160,28 168,20 174,32" fill="#facc15"/>
       <line x1="160" y1="76" x2="160" y2="104" stroke="#7c3aed" stroke-width="4"/>
       <line x1="78" y1="104" x2="242" y2="104" stroke="#7c3aed" stroke-width="4"/>
       <line x1="78" y1="104" x2="78" y2="126" stroke="#7c3aed" stroke-width="4"/>
       <line x1="160" y1="104" x2="160" y2="126" stroke="#7c3aed" stroke-width="4"/>
       <line x1="242" y1="104" x2="242" y2="126" stroke="#7c3aed" stroke-width="4"/>
       <circle cx="78" cy="142" r="16" fill="#c084fc"/>
       <circle cx="160" cy="142" r="16" fill="#c084fc"/>
       <circle cx="242" cy="142" r="16" fill="#c084fc"/>`
    ),
    memoryHookVi: 'Người đội vương miện đứng đầu sơ đồ chỉ huy 3 thành viên bên dưới -> "be in charge of" (phụ trách)!',
    visualCue: 'Người đứng đầu phụ trách nhóm',
    accentColor: '#9333ea',
  },
  V022: {
    svg: cardSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Battery/fuel gauge nearly empty at red 5% with warning triangle -->
       <rect x="46" y="56" width="184" height="76" rx="12" fill="#ffffff" stroke="#334155" stroke-width="5"/>
       <rect x="230" y="78" width="16" height="32" rx="4" fill="#334155"/>
       <rect x="58" y="68" width="22" height="52" rx="4" fill="#ef4444"/>
       <polygon points="266,34 298,86 234,86" fill="#facc15" stroke="#b45309" stroke-width="3"/>
       <text x="266" y="78" text-anchor="middle" font-size="28" font-weight="bold" font-family="sans-serif" fill="#78350f">!</text>
       <text x="150" y="104" text-anchor="middle" font-size="24" font-weight="bold" font-family="sans-serif" fill="#ef4444">1%</text>`
    ),
    memoryHookVi: 'Cục pin tụt xuống vạch đỏ 1% kèm tam giác cảnh báo sắp cạn kiệt -> "run out of" (dùng hết)!',
    visualCue: 'Vạch pin đỏ 1% sắp cạn kiệt',
    accentColor: '#ef4444',
  },
  V023: {
    svg: cardSvg(
      '#e0f2fe',
      '#0ea5e9',
      `<!-- Magnifying glass zooming into an eye/question mark inside a folder -->
       <path d="M54 52 L116 52 L130 66 L216 66 L216 146 L54 146 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
       <circle cx="176" cy="96" r="38" fill="#ffffff" fill-opacity="0.88" stroke="#0284c7" stroke-width="7"/>
       <text x="176" y="110" text-anchor="middle" font-size="38" font-weight="bold" font-family="sans-serif" fill="#0284c7">?</text>
       <line x1="204" y1="124" x2="246" y2="162" stroke="#0369a1" stroke-width="12" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Đưa kính lúp soi sâu vào dấu chấm hỏi trong tập hồ sơ -> "look into" (điều tra / xem xét)!',
    visualCue: 'Soi kính lúp tìm hiểu dấu hỏi',
    accentColor: '#0ea5e9',
  },
  V024: {
    svg: cardSvg(
      '#f0fdf4',
      '#22c55e',
      `<!-- Document with red pen scanning line-by-line with checkmarks -->
       <rect x="86" y="24" width="132" height="136" rx="10" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <line x1="106" y1="54" x2="176" y2="54" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
       <polyline points="184,50 190,58 202,44" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <line x1="106" y1="84" x2="176" y2="84" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
       <polyline points="184,80 190,88 202,74" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <line x1="106" y1="114" x2="176" y2="114" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
       <polyline points="184,110 190,118 202,104" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
       <!-- Circular double-check arrow around doc -->
       <path d="M242 54 A54 54 0 0 1 238 134" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
       <polygon points="232,140 248,136 236,124" fill="#16a34a"/>`
    ),
    memoryHookVi: 'Rà soát từng dòng văn bản và tích xanh kiểm tra lại một lượt -> "go over" (xem lại / rà soát)!',
    visualCue: 'Rà soát từng dòng tích xanh',
    accentColor: '#10b981',
  },
  V025: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Printer with crumpled zigzag paper stuck and red X -->
       <rect x="78" y="72" width="164" height="72" rx="10" fill="#475569"/>
       <rect x="104" y="42" width="112" height="32" rx="4" fill="#94a3b8"/>
       <circle cx="220" cy="92" r="7" fill="#ef4444"/>
       <!-- Crumpled zigzag paper jammed inside slot -->
       <polygon points="116,124 204,124 192,140 208,154 126,162 138,144 114,136" fill="#ffffff" stroke="#ef4444" stroke-width="3"/>
       <path d="M138 138 L156 146 L172 134 L188 148" fill="none" stroke="#ef4444" stroke-width="3"/>
       <circle cx="256" cy="54" r="20" fill="#ef4444"/>
       <path d="M248 46 L264 62 M264 46 L248 62" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Tờ giấy nhăn nhúm zigzag mắc kẹt cứng trong khe máy in báo đèn đỏ -> "be jammed" (bị kẹt)!',
    visualCue: 'Giấy nhăn mắc kẹt trong máy in',
    accentColor: '#ef4444',
  },
  V026: {
    svg: cardSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Relay baton handoff from Person A to Person B -->
       <circle cx="78" cy="60" r="18" fill="#94a3b8"/>
       <path d="M54 84 Q78 78 102 84 L108 144 L48 144 Z" fill="#64748b"/>
       <circle cx="242" cy="60" r="18" fill="#2563eb"/>
       <path d="M218 84 Q242 78 266 84 L272 144 L212 144 Z" fill="#1d4ed8"/>
       <!-- Bright baton passing across -->
       <rect x="122" y="88" width="76" height="16" rx="8" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
       <path d="M126 62 L188 62" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
       <polygon points="188,52 204,62 188,72" fill="#2563eb"/>`
    ),
    memoryHookVi: 'Người mới nhận gậy tiếp sức màu vàng từ người cũ để gánh vác công việc -> "take over" (tiếp quản)!',
    visualCue: 'Nhận gậy tiếp quản công việc',
    accentColor: '#3b82f6',
  },
  V027: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Timeline with finish flag and glowing dot strictly BEFORE the flag -->
       <line x1="36" y1="112" x2="284" y2="112" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <!-- Finish flag at right -->
       <line x1="232" y1="42" x2="232" y2="112" stroke="#1e293b" stroke-width="5"/>
       <polygon points="232,42 278,56 232,72" fill="#ef4444"/>
       <!-- Highlighted zone BEFORE flag -->
       <rect x="52" y="96" width="128" height="32" rx="16" fill="#6366f1" opacity="0.25"/>
       <circle cx="116" cy="112" r="18" fill="#4f46e5" stroke="#ffffff" stroke-width="4"/>
       <path d="M174 72 L134 72" stroke="#4f46e5" stroke-width="5" stroke-linecap="round"/>
       <polygon points="134,62 118,72 134,82" fill="#4f46e5"/>`
    ),
    memoryHookVi: 'Điểm tròn tím nằm ở vùng TRƯỚC lá cờ hạn chót trên trục thời gian -> "prior to" (= before)!',
    visualCue: 'Nằm trước mốc cờ hạn chót',
    accentColor: '#6366f1',
  },
  V028: {
    svg: cardSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Pulsing live target dot on timeline center -->
       <line x1="34" y1="90" x2="286" y2="90" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
       <circle cx="160" cy="90" r="54" fill="#06b6d4" opacity="0.16"/>
       <circle cx="160" cy="90" r="36" fill="#06b6d4" opacity="0.32"/>
       <circle cx="160" cy="90" r="20" fill="#0891b2" stroke="#ffffff" stroke-width="4"/>
       <!-- Downward pointer arrow at exact NOW -->
       <polygon points="160,54 146,30 174,30" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Chấm tròn phát sóng xanh ngay giữa tâm mũi tên đỏ "ngay lúc này" -> "currently" (hiện tại)!',
    visualCue: 'Chấm phát sóng ngay lúc này',
    accentColor: '#06b6d4',
  },
  V029: {
    svg: cardSvg(
      '#f0fdf4',
      '#22c55e',
      `<!-- Group of multiple people icons + plural badge (Many -> V số nhiều) -->
       <g fill="#16a34a">
         <circle cx="76" cy="64" r="14"/><rect x="60" y="82" width="32" height="36" rx="10"/>
         <circle cx="128" cy="56" r="15"/><rect x="110" y="75" width="36" height="42" rx="10"/>
         <circle cx="182" cy="64" r="14"/><rect x="166" y="82" width="32" height="36" rx="10"/>
         <circle cx="234" cy="58" r="14"/><rect x="218" y="76" width="32" height="40" rx="10"/>
       </g>
       <rect x="86" y="132" width="148" height="30" rx="15" fill="#15803d"/>
       <text x="160" y="153" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff">++ (+ V)</text>`
    ),
    memoryHookVi: 'Cả đám đông nhiều người đứng cùng nhau -> "a number of" (= nhiều, chia động từ SỐ NHIỀU)!',
    visualCue: 'Nhiều người (+ động từ số nhiều)',
    accentColor: '#10b981',
  },
  V030: {
    svg: cardSvg(
      '#eff6ff',
      '#2563eb',
      `<!-- Single giant digital counter box showing one number (184) -> V số ít -->
       <rect x="68" y="34" width="184" height="84" rx="14" fill="#1e3a8a" stroke="#60a5fa" stroke-width="4"/>
       <text x="160" y="90" text-anchor="middle" font-size="44" font-weight="bold" font-family="monospace" fill="#fde047"># 184</text>
       <rect x="92" y="132" width="136" height="30" rx="15" fill="#2563eb"/>
       <text x="160" y="153" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff">1 (+ V-s)</text>`
    ),
    memoryHookVi: 'Một bảng đếm điện tử duy nhất hiển thị CON SỐ #184 -> "the number of" (chia động từ SỐ ÍT)!',
    visualCue: 'Một con số duy nhất (+ V số ít)',
    accentColor: '#2563eb',
  },
};

const VISUALS_31_60: Record<string, VocabVisual> = {
  V031: {
    svg: cardSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Pause symbol pushing clock forward -->
       <circle cx="106" cy="92" r="46" fill="#ffffff" stroke="#ea580c" stroke-width="5"/>
       <rect x="90" y="70" width="12" height="44" rx="4" fill="#ea580c"/>
       <rect x="110" y="70" width="12" height="44" rx="4" fill="#ea580c"/>
       <path d="M164 92 L222 92" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>
       <polygon points="222,78 242,92 222,106" fill="#ea580c"/>
       <circle cx="268" cy="92" r="24" fill="#fed7aa" stroke="#ea580c" stroke-width="3.5"/>
       <line x1="268" y1="92" x2="268" y2="76" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="268" y1="92" x2="280" y2="92" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Nút tạm dừng màu cam đẩy đồng hồ lùi về phía sau -> "postpone" (hoãn lại)!',
    visualCue: 'Nút tạm dừng đẩy lịch về sau',
    accentColor: '#f97316',
  },
  V032: {
    svg: cardSvg(
      '#eef2ff',
      '#4f46e5',
      `<!-- Blueprint paper transforming into spinning gears in motion -->
       <rect x="34" y="42" width="84" height="98" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
       <line x1="50" y1="66" x2="102" y2="66" stroke="#2563eb" stroke-width="4"/>
       <line x1="50" y1="86" x2="94" y2="86" stroke="#60a5fa" stroke-width="4"/>
       <line x1="50" y1="106" x2="88" y2="106" stroke="#60a5fa" stroke-width="4"/>
       <path d="M130 92 L166 92" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/>
       <polygon points="166,82 182,92 166,102" fill="#4f46e5"/>
       <!-- Meshing gears running -->
       <circle cx="222" cy="84" r="28" fill="none" stroke="#4f46e5" stroke-width="10" stroke-dasharray="12 8"/>
       <circle cx="222" cy="84" r="10" fill="#4f46e5"/>
       <circle cx="266" cy="122" r="20" fill="none" stroke="#10b981" stroke-width="8" stroke-dasharray="9 6"/>
       <circle cx="266" cy="122" r="7" fill="#10b981"/>`
    ),
    memoryHookVi: 'Bản kế hoạch trên giấy được đưa vào bánh răng vận hành thực tế -> "implement" (triển khai / thực thi)!',
    visualCue: 'Đưa bản kế hoạch vào bánh răng chạy',
    accentColor: '#4f46e5',
  },
  V033: {
    svg: cardSvg(
      '#fefce8',
      '#eab308',
      `<!-- Tunnel / arch process arrow going through wrench transformation -->
       <path d="M40 128 Q160 12 280 128" fill="none" stroke="#cbd5e1" stroke-width="26" stroke-linecap="round"/>
       <path d="M40 128 Q160 12 280 128" fill="none" stroke="#eab308" stroke-width="6" stroke-dasharray="10 8"/>
       <polygon points="274,114 290,134 266,134" fill="#eab308"/>
       <!-- Wrench and hard hat inside process -->
       <path d="M132 104 Q160 66 188 104 Z" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
       <rect x="124" y="102" width="72" height="10" rx="5" fill="#d97706"/>
       <circle cx="160" cy="134" r="16" fill="#3b82f6"/>
       <polyline points="152,134 158,140 168,128" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Đi xuyên qua đường hầm mũ bảo hộ sửa chữa để đổi mới -> "undergo" (trải qua tu sửa / kiểm tra)!',
    visualCue: 'Trải qua quá trình tu sửa',
    accentColor: '#eab308',
  },
  V034: {
    svg: cardSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Glass showcase pedestal with spotlights shining on exhibited vases -->
       <polygon points="84,18 60,136 124,136" fill="#fde047" opacity="0.25"/>
       <polygon points="236,18 196,136 260,136" fill="#fde047" opacity="0.25"/>
       <rect x="46" y="42" width="228" height="114" rx="10" fill="#ffffff" fill-opacity="0.7" stroke="#db2777" stroke-width="3"/>
       <line x1="46" y1="112" x2="274" y2="112" stroke="#db2777" stroke-width="4"/>
       <!-- Items showcased neatly -->
       <ellipse cx="96" cy="92" rx="16" ry="20" fill="#ec4899"/>
       <rect x="88" y="64" width="16" height="12" rx="2" fill="#be185d"/>
       <polygon points="160,62 178,110 142,110" fill="#8b5cf6"/>
       <circle cx="224" cy="90" r="20" fill="#0ea5e9"/>
       <rect x="76" y="126" width="168" height="14" rx="4" fill="#fbcfe8"/>`
    ),
    memoryHookVi: 'Đèn chiếu rọi vào các món gốm đặt đẹp mắt trong tủ kính -> "be displayed on" (được trưng bày)!',
    visualCue: 'Sản phẩm đặt trong tủ kính trưng bày',
    accentColor: '#ec4899',
  },
  V035: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Two hands passing golden keys / envelope directly from left to right -->
       <path d="M24 102 L106 102 Q122 102 122 114 Q122 126 106 126 L24 126 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>
       <path d="M296 108 L214 108 Q198 108 198 120 Q198 132 214 132 L296 132 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>
       <!-- Document envelope handed across -->
       <rect x="116" y="62" width="88" height="58" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="3.5"/>
       <polyline points="116,66 160,96 204,66" fill="none" stroke="#10b981" stroke-width="3"/>
       <path d="M126 40 L186 40" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
       <polygon points="186,32 200,40 186,48" fill="#059669"/>`
    ),
    memoryHookVi: 'Hai bàn tay trao tận tay phong bì hồ sơ từ người này sang người kia -> "hand over" (bàn giao / trao tay)!',
    visualCue: 'Trao tận tay hồ sơ giữa 2 người',
    accentColor: '#10b981',
  },
  V036: {
    svg: cardSvg(
      '#fef3c7',
      '#f59e0b',
      `<!-- Steel building skeleton + crane hook + orange traffic cones -->
       <rect x="44" y="68" width="96" height="86" fill="none" stroke="#475569" stroke-width="4"/>
       <line x1="44" y1="96" x2="140" y2="96" stroke="#475569" stroke-width="3"/>
       <line x1="44" y1="124" x2="140" y2="124" stroke="#475569" stroke-width="3"/>
       <line x1="92" y1="68" x2="92" y2="154" stroke="#475569" stroke-width="3"/>
       <!-- Crane boom -->
       <line x1="234" y1="24" x2="234" y2="154" stroke="#eab308" stroke-width="10"/>
       <line x1="124" y1="36" x2="278" y2="36" stroke="#eab308" stroke-width="8"/>
       <line x1="154" y1="36" x2="154" y2="86" stroke="#334155" stroke-width="3"/>
       <rect x="140" y="86" width="28" height="18" fill="#f97316"/>
       <!-- Traffic cone -->
       <polygon points="196,126 184,156 208,156" fill="#f97316"/>
       <rect x="190" y="138" width="12" height="5" fill="#ffffff"/>`
    ),
    memoryHookVi: 'Cần cẩu vàng đang cẩu dầm thép bên khung tòa nhà dang dở và cọc tiêu cam -> "under construction"!',
    visualCue: 'Cần cẩu và khung tòa nhà đang xây',
    accentColor: '#f59e0b',
  },
  V037: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Broken elevator/vending machine with sparks and red cross sign -->
       <rect x="86" y="24" width="148" height="134" rx="10" fill="#64748b" stroke="#1e293b" stroke-width="3"/>
       <rect x="102" y="42" width="54" height="106" fill="#cbd5e1"/>
       <rect x="164" y="42" width="54" height="106" fill="#cbd5e1"/>
       <!-- Red diagonal warning tape across doors -->
       <line x1="88" y1="54" x2="232" y2="138" stroke="#ef4444" stroke-width="14"/>
       <line x1="232" y1="54" x2="88" y2="138" stroke="#ef4444" stroke-width="14"/>
       <!-- Electric sparks -->
       <polygon points="248,46 270,38 258,62 276,68 244,78 254,58" fill="#facc15" stroke="#b45309" stroke-width="2"/>`
    ),
    memoryHookVi: 'Cửa thang máy bị dán dấu X đỏ chéo và tóe tia lửa hỏng -> "be out of order" (bị hỏng)!',
    visualCue: 'Máy móc bị gạch chéo đỏ hỏng hóc',
    accentColor: '#ef4444',
  },
  V038: {
    svg: cardSvg(
      '#fdf4ff',
      '#c084fc',
      `<!-- Row of gray identical circles + 1 glowing golden star breaking the barrier -->
       <line x1="24" y1="108" x2="296" y2="108" stroke="#94a3b8" stroke-width="4" stroke-dasharray="8 6"/>
       <circle cx="62" cy="134" r="16" fill="#94a3b8"/>
       <circle cx="116" cy="134" r="16" fill="#94a3b8"/>
       <circle cx="170" cy="134" r="16" fill="#94a3b8"/>
       <circle cx="224" cy="134" r="16" fill="#94a3b8"/>
       <!-- One special golden star allowed above the rule line -->
       <path d="M262 134 Q262 84 262 68" stroke="#9333ea" stroke-width="5" stroke-dasharray="5 3"/>
       <polygon points="262,24 271,46 294,46 276,60 282,82 262,68 242,82 248,60 230,46 253,46" fill="#facc15" stroke="#9333ea" stroke-width="3"/>`
    ),
    memoryHookVi: 'Tất cả đứng dưới vạch quy định, chỉ duy nhất 1 ngôi sao vàng được vượt rào ưu ái -> "make an exception"!',
    visualCue: 'Một ngôi sao đặc biệt vượt rào quy định',
    accentColor: '#a855f7',
  },
  V039: {
    svg: cardSvg(
      '#fff7ed',
      '#fb923c',
      `<!-- Hand pushing a task box away down a road toward a distant horizon -->
       <rect x="44" y="84" width="66" height="52" rx="8" fill="#fb923c" stroke="#c2410c" stroke-width="3"/>
       <line x1="58" y1="104" x2="96" y2="104" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
       <line x1="58" y1="120" x2="86" y2="120" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
       <!-- Triple forward arrows pushing it further away -->
       <polyline points="134,88 156,110 134,132" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="168,88 190,110 168,132" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="202,88 224,110 202,132" fill="none" stroke="#fb923c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
       <!-- Smaller distant box later -->
       <rect x="246" y="96" width="38" height="30" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="4 3"/>`
    ),
    memoryHookVi: 'Ba mũi tên đẩy chiếc hộp công việc lùi tít ra xa về sau -> "put off" (trì hoãn = postpone)!',
    visualCue: 'Đẩy hộp công việc lùi ra xa',
    accentColor: '#f97316',
  },
  V040: {
    svg: cardSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Messy tilted books -> arrow -> neatly aligned sparkling stack -->
       <rect x="34" y="102" width="48" height="16" rx="2" fill="#ef4444" transform="rotate(-22 58 110)"/>
       <rect x="48" y="122" width="48" height="16" rx="2" fill="#f59e0b" transform="rotate(14 72 130)"/>
       <rect x="36" y="76" width="44" height="14" rx="2" fill="#3b82f6" transform="rotate(28 58 83)"/>
       <path d="M120 106 L166 106" stroke="#0891b2" stroke-width="6" stroke-linecap="round"/>
       <polygon points="166,96 182,106 166,116" fill="#0891b2"/>
       <!-- Crisp aligned stack with sparkles -->
       <rect x="206" y="122" width="66" height="18" rx="3" fill="#ef4444"/>
       <rect x="206" y="102" width="66" height="18" rx="3" fill="#f59e0b"/>
       <rect x="206" y="82" width="66" height="18" rx="3" fill="#3b82f6"/>
       <path d="M240 46 L244 58 L256 62 L244 66 L240 78 L236 66 L224 62 L236 58 Z" fill="#facc15"/>`
    ),
    memoryHookVi: 'Đống hồ sơ nghiêng ngả lộn xộn được xếp thẳng hàng lấp lánh -> "straighten up" (dọn gọn gàng)!',
    visualCue: 'Từ lộn xộn thành xếp ngay ngắn',
    accentColor: '#06b6d4',
  },
  V041: {
    svg: cardSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Gift box with golden ribbon + $0 tag -->
       <rect x="92" y="74" width="108" height="78" rx="8" fill="#ec4899" stroke="#9d174d" stroke-width="3"/>
       <rect x="84" y="54" width="124" height="24" rx="6" fill="#f472b6" stroke="#9d174d" stroke-width="3"/>
       <rect x="136" y="54" width="20" height="98" fill="#fde047"/>
       <ellipse cx="132" cy="44" rx="18" ry="12" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
       <ellipse cx="160" cy="44" rx="18" ry="12" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
       <!-- $0 price tag -->
       <circle cx="242" cy="76" r="32" fill="#10b981" stroke="#ffffff" stroke-width="4"/>
       <text x="242" y="86" text-anchor="middle" font-size="26" font-weight="bold" font-family="sans-serif" fill="#ffffff">$0</text>`
    ),
    memoryHookVi: 'Hộp quà tặng thắt nơ vàng gắn mác $0 (tặng kèm không tính tiền) -> "complimentary" (miễn phí)!',
    visualCue: 'Hộp quà tặng gắn mác $0',
    accentColor: '#ec4899',
  },
  V042: {
    svg: cardSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Dotted flight/trip route connecting 3 numbered pins + airplane -->
       <path d="M52 134 Q112 40 164 102 T270 54" fill="none" stroke="#2563eb" stroke-width="5" stroke-dasharray="8 6"/>
       <!-- Pin 1 -->
       <circle cx="52" cy="134" r="18" fill="#ef4444" stroke="#ffffff" stroke-width="3"/>
       <text x="52" y="140" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff">1</text>
       <!-- Pin 2 -->
       <circle cx="164" cy="102" r="18" fill="#f59e0b" stroke="#ffffff" stroke-width="3"/>
       <text x="164" y="108" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff">2</text>
       <!-- Pin 3 -->
       <circle cx="270" cy="54" r="18" fill="#10b981" stroke="#ffffff" stroke-width="3"/>
       <text x="270" y="60" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff">3</text>
       <!-- Small plane -->
       <polygon points="104,54 128,62 110,72 114,62" fill="#1e3a8a"/>`
    ),
    memoryHookVi: 'Tuyến bay nối các chặng 1 → 2 → 3 trên bản đồ chuyến đi -> "itinerary" (lịch trình chuyến đi)!',
    visualCue: 'Lộ trình bay nối các điểm 1-2-3',
    accentColor: '#3b82f6',
  },
  V043: {
    svg: cardSvg(
      '#fefce8',
      '#f59e0b',
      `<!-- Paint roller turning a dull gray wall into bright fresh teal with sparkles -->
       <rect x="44" y="34" width="232" height="114" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
       <rect x="44" y="34" width="136" height="114" rx="10" fill="#2dd4bf"/>
       <!-- Paint roller -->
       <rect x="158" y="48" width="26" height="62" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
       <path d="M184 79 L204 79 L204 124" fill="none" stroke="#475569" stroke-width="5"/>
       <rect x="196" y="122" width="16" height="36" rx="6" fill="#dc2626"/>
       <path d="M88 54 L92 66 L104 70 L92 74 L88 86 L84 74 L72 70 L84 66 Z" fill="#ffffff"/>`
    ),
    memoryHookVi: 'Con lăn sơn tân trang bức tường xám cũ thành màu xanh tươi sáng -> "renovate" (cải tạo / tân trang)!',
    visualCue: 'Con lăn sơn mới bức tường cũ',
    accentColor: '#14b8a6',
  },
  V044: {
    svg: cardSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<!-- Wide hall outline expanding outward with arrows fitting many people comfortably -->
       <rect x="64" y="42" width="192" height="100" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="4" stroke-dasharray="8 4"/>
       <g fill="#8b5cf6">
         <circle cx="102" cy="78" r="11"/><rect x="90" y="92" width="24" height="28" rx="6"/>
         <circle cx="140" cy="78" r="11"/><rect x="128" y="92" width="24" height="28" rx="6"/>
         <circle cx="178" cy="78" r="11"/><rect x="166" y="92" width="24" height="28" rx="6"/>
         <circle cx="216" cy="78" r="11"/><rect x="204" y="92" width="24" height="28" rx="6"/>
       </g>
       <!-- Expand arrows -->
       <path d="M52 92 L28 92" stroke="#ec4899" stroke-width="5" stroke-linecap="round"/>
       <polygon points="28,83 14,92 28,101" fill="#ec4899"/>
       <path d="M268 92 L292 92" stroke="#ec4899" stroke-width="5" stroke-linecap="round"/>
       <polygon points="292,83 306,92 292,101" fill="#ec4899"/>`
    ),
    memoryHookVi: 'Khán phòng mở rộng hai bên đủ sức chứa thoải mái tất cả khách mời -> "accommodate" (chứa được / đáp ứng)!',
    visualCue: 'Không gian mở rộng chứa đủ khách',
    accentColor: '#8b5cf6',
  },
  V045: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Official certificate with gold ribbon seal and wrench-shield icon -->
       <rect x="66" y="28" width="188" height="124" rx="10" fill="#ffffff" stroke="#059669" stroke-width="4"/>
       <line x1="92" y1="58" x2="202" y2="58" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
       <line x1="92" y1="80" x2="178" y2="80" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <line x1="92" y1="100" x2="164" y2="100" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <!-- Golden guarantee ribbon -->
       <polygon points="204,116 196,158 214,146 232,158 224,116" fill="#ef4444"/>
       <circle cx="214" cy="108" r="24" fill="#facc15" stroke="#b45309" stroke-width="3.5"/>
       <polyline points="204,108 211,115 225,100" fill="none" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Tờ chứng nhận đóng dấu ruy-băng vàng cam kết sửa chữa miễn phí -> "warranty" (giấy bảo hành)!',
    visualCue: 'Phiếu chứng nhận đóng dấu vàng',
    accentColor: '#10b981',
  },
  V046: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Cracked gear wheel + warning lightning + smoke puff -->
       <circle cx="152" cy="100" r="44" fill="none" stroke="#475569" stroke-width="14" stroke-dasharray="16 10"/>
       <circle cx="152" cy="100" r="16" fill="#94a3b8"/>
       <!-- Jagged red crack across gear -->
       <polyline points="124,62 152,96 142,108 176,140" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
       <!-- Smoke cloud and warning triangle -->
       <circle cx="222" cy="54" r="16" fill="#cbd5e1"/><circle cx="242" cy="46" r="20" fill="#94a3b8"/>
       <polygon points="82,42 110,88 54,88" fill="#facc15" stroke="#b45309" stroke-width="3"/>
       <text x="82" y="80" text-anchor="middle" font-size="26" font-weight="bold" font-family="sans-serif" fill="#78350f">!</text>`
    ),
    memoryHookVi: 'Bánh răng nứt gãy bốc khói kèm biển tam giác báo lỗi -> "malfunction" (sự cố kỹ thuật / trục trặc)!',
    visualCue: 'Bánh răng nứt gãy bốc khói báo lỗi',
    accentColor: '#ef4444',
  },
  V047: {
    svg: cardSvg(
      '#eff6ff',
      '#2563eb',
      `<!-- Rocket-powered shipping parcel blazing right with flame trails -->
       <polygon points="36,88 86,74 72,92 86,110" fill="#f97316"/>
       <polygon points="52,90 86,82 78,92 86,102" fill="#facc15"/>
       <!-- Parcel box flying fast -->
       <rect x="92" y="54" width="102" height="76" rx="8" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>
       <line x1="143" y1="54" x2="143" y2="84" stroke="#fde68a" stroke-width="12"/>
       <!-- Rocket nose cone and fast arrows -->
       <polygon points="194,54 246,92 194,130" fill="#2563eb"/>
       <polyline points="256,74 274,92 256,110" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
       <polyline points="274,74 292,92 274,110" fill="none" stroke="#60a5fa" stroke-width="6" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Gắn tên lửa đẩy bưu kiện phóng vù vù về phía trước -> "expedite" (đẩy nhanh tiến độ / giao hỏa tốc)!',
    visualCue: 'Gắn tên lửa đẩy gói hàng chạy gấp',
    accentColor: '#2563eb',
  },
  V048: {
    svg: cardSvg(
      '#f0f9ff',
      '#0ea5e9',
      `<!-- Building A on left moving along curved arrow to larger Building B on right -->
       <rect x="44" y="84" width="54" height="68" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2.5" stroke-dasharray="5 3"/>
       <rect x="56" y="98" width="12" height="12" fill="#f8fafc"/><rect x="74" y="98" width="12" height="12" fill="#f8fafc"/>
       <!-- Big curved relocation arc -->
       <path d="M84 70 Q160 12 226 52" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
       <polygon points="228,40 242,58 218,60" fill="#0284c7"/>
       <!-- New taller office building -->
       <rect x="210" y="64" width="74" height="88" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
       <g fill="#bae6fd">
         <rect x="224" y="80" width="14" height="14"/><rect x="252" y="80" width="14" height="14"/>
         <rect x="224" y="104" width="14" height="14"/><rect x="252" y="104" width="14" height="14"/>
       </g>`
    ),
    memoryHookVi: 'Di dời từ tòa nhà cũ nét đứt sang trụ sở xanh cao lớn mới -> "relocate" (chuyển địa điểm)!',
    visualCue: 'Chuyển từ tòa nhà cũ sang chỗ mới',
    accentColor: '#0ea5e9',
  },
  V049: {
    svg: cardSvg(
      '#fdf4ff',
      '#a855f7',
      `<!-- Stage / conference hall with giant map pin on top -->
       <rect x="64" y="96" width="192" height="58" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3.5"/>
       <polygon points="52,96 160,56 268,96" fill="#8b5cf6"/>
       <rect x="136" y="116" width="48" height="38" rx="4" fill="#c4b5fd"/>
       <!-- Location pin hovering above hall -->
       <path d="M160 14 C142 14 130 26 130 42 C130 62 160 84 160 84 C160 84 190 62 190 42 C190 26 178 14 160 14 Z" fill="#ec4899" stroke="#ffffff" stroke-width="3"/>
       <circle cx="160" cy="40" r="10" fill="#ffffff"/>`
    ),
    memoryHookVi: 'Ghim định vị màu hồng cắm thẳng lên tòa hội trường tổ chức sự kiện -> "venue" (địa điểm tổ chức)!',
    visualCue: 'Ghim định vị trên hội trường sự kiện',
    accentColor: '#9333ea',
  },
  V050: {
    svg: cardSvg(
      '#fffbeb',
      '#f59e0b',
      `<!-- Steaming coffee cup + croissant + cupcake on serving tray -->
       <rect x="44" y="138" width="232" height="14" rx="7" fill="#475569"/>
       <!-- Coffee cup with steam -->
       <rect x="70" y="84" width="54" height="54" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="3.5"/>
       <path d="M124 96 Q142 108 124 122" fill="none" stroke="#b45309" stroke-width="5"/>
       <path d="M86 68 Q82 56 90 46" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
       <path d="M106 68 Q102 56 110 46" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
       <!-- Cupcake / pastries -->
       <polygon points="184,104 242,104 232,138 194,138" fill="#d97706"/>
       <path d="M178 104 Q192 70 213 76 Q234 70 248 104 Z" fill="#f472b6"/>
       <circle cx="213" cy="68" r="8" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Khay phục vụ gồm tách cà phê nóng hổi và bánh ngọt giờ giải lao -> "refreshments" (đồ ăn nhẹ & thức uống)!',
    visualCue: 'Khay trà cà phê và bánh ngọt',
    accentColor: '#f59e0b',
  },
  V051: {
    svg: cardSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Perforated ticket coupon with % and scissors icon -->
       <path d="M46 46 H274 V76 A14 14 0 0 0 274 104 V134 H46 V104 A14 14 0 0 0 46 76 Z" fill="#f43f5e" stroke="#be123c" stroke-width="3.5"/>
       <line x1="126" y1="48" x2="126" y2="132" stroke="#ffffff" stroke-width="3.5" stroke-dasharray="6 5"/>
       <text x="86" y="102" text-anchor="middle" font-size="34" font-weight="bold" font-family="sans-serif" fill="#fde047">%</text>
       <text x="200" y="102" text-anchor="middle" font-size="32" font-weight="bold" font-family="sans-serif" fill="#ffffff">$50</text>`
    ),
    memoryHookVi: 'Tấm vé có đường đục lỗ xé ghi % và $50 để đổi quà/giảm giá -> "voucher" (phiếu quà tặng / phiếu giảm giá)!',
    visualCue: 'Tấm phiếu đục lỗ giảm giá $50',
    accentColor: '#f43f5e',
  },
  V052: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Calendar showing today (10) booking ahead to date (17) with checkmark -->
       <rect x="44" y="42" width="96" height="96" rx="12" fill="#4f46e5"/>
       <text x="92" y="104" text-anchor="middle" font-size="36" font-weight="bold" font-family="sans-serif" fill="#ffffff">10</text>
       <circle cx="124" cy="54" r="14" fill="#10b981" stroke="#ffffff" stroke-width="3"/>
       <polyline points="118,54 122,58 130,49" fill="none" stroke="#ffffff" stroke-width="3"/>
       <path d="M150 90 L184 90" stroke="#6366f1" stroke-width="5" stroke-dasharray="6 4"/>
       <polygon points="184,82 198,90 184,98" fill="#6366f1"/>
       <rect x="204" y="54" width="76" height="72" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="3" stroke-dasharray="5 3"/>
       <text x="242" y="102" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#6366f1">17</text>`
    ),
    memoryHookVi: 'Đặt chốt tích xanh từ ngày 10 cho sự kiện tận ngày 17 -> "in advance" (đặt trước / trước thời hạn)!',
    visualCue: 'Chốt tích xanh từ sớm trước hạn',
    accentColor: '#6366f1',
  },
  V053: {
    svg: cardSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Stormy rain cloud obstacle vs bold green arrow powering straight through -->
       <circle cx="96" cy="64" r="24" fill="#64748b"/><circle cx="122" cy="58" r="28" fill="#475569"/><circle cx="146" cy="68" r="20" fill="#64748b"/>
       <polygon points="116,84 106,112 122,112 114,136 138,102 122,102" fill="#facc15"/>
       <!-- Strong arrow breaking right past the storm -->
       <path d="M44 134 L256 134" stroke="#10b981" stroke-width="12" stroke-linecap="round"/>
       <polygon points="256,114 288,134 256,154" fill="#10b981"/>`
    ),
    memoryHookVi: 'Mặc cho mây giông sấm sét cản đường, mũi tên xanh vẫn lao thẳng tới -> "notwithstanding" (bất chấp = despite)!',
    visualCue: 'Mũi tên xanh vượt thẳng qua bão',
    accentColor: '#3b82f6',
  },
  V054: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Golden key unlocking a green door -> ONLY IF you have the key -->
       <circle cx="88" cy="92" r="26" fill="none" stroke="#f59e0b" stroke-width="9"/>
       <line x1="114" y1="92" x2="176" y2="92" stroke="#f59e0b" stroke-width="9" stroke-linecap="round"/>
       <line x1="148" y1="92" x2="148" y2="112" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
       <line x1="168" y1="92" x2="168" y2="108" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
       <!-- Unlocked gate on right -->
       <rect x="208" y="42" width="72" height="106" rx="10" fill="#10b981" stroke="#047857" stroke-width="3.5"/>
       <circle cx="244" cy="94" r="14" fill="#ffffff"/>
       <polyline points="237,94 242,99 252,88" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Cửa xanh chỉ mở khi bạn đưa đúng chìa khóa điều kiện -> "provided that" (miễn là / với điều kiện là)!',
    visualCue: 'Chìa khóa điều kiện mở cửa xanh',
    accentColor: '#10b981',
  },
  V055: {
    svg: cardSvg(
      '#eef2ff',
      '#4f46e5',
      `<!-- Rulebook + blue shield with bold green checkmark matching every rule -->
       <rect x="52" y="38" width="94" height="112" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="3.5"/>
       <rect x="52" y="38" width="18" height="112" rx="4" fill="#4f46e5"/>
       <line x1="84" y1="68" x2="132" y2="68" stroke="#94a3b8" stroke-width="5"/>
       <line x1="84" y1="90" x2="132" y2="90" stroke="#94a3b8" stroke-width="5"/>
       <line x1="84" y1="112" x2="120" y2="112" stroke="#94a3b8" stroke-width="5"/>
       <!-- Matching compliance shield -->
       <path d="M224 34 L274 52 L270 102 Q264 138 224 152 Q184 138 178 102 L174 52 Z" fill="#10b981" stroke="#047857" stroke-width="3"/>
       <polyline points="200,92 218,110 250,74" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
       <line x1="150" y1="94" x2="172" y2="94" stroke="#4f46e5" stroke-width="5"/>`
    ),
    memoryHookVi: 'Cuốn sổ quy định khớp chặt với chiếc khiên tích xanh đạt chuẩn -> "in compliance with" (tuân thủ theo)!',
    visualCue: 'Sổ quy định khớp khiên tích xanh',
    accentColor: '#4f46e5',
  },
  V056: {
    svg: cardSvg(
      '#fef2f2',
      '#dc2626',
      `<!-- Heavy steel vault padlock and tight laser grid bars -->
       <rect x="40" y="34" width="240" height="116" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
       <g stroke="#ef4444" stroke-width="2.5" opacity="0.55">
         <line x1="80" y1="34" x2="80" y2="150"/><line x1="120" y1="34" x2="120" y2="150"/>
         <line x1="200" y1="34" x2="200" y2="150"/><line x1="240" y1="34" x2="240" y2="150"/>
       </g>
       <path d="M132 82 V60 A28 28 0 0 1 188 60 V82" fill="none" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
       <rect x="116" y="78" width="88" height="66" rx="10" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
       <circle cx="160" cy="108" r="9" fill="#fef08a"/>
       <rect x="156" y="114" width="8" height="16" rx="2" fill="#fef08a"/>`
    ),
    memoryHookVi: 'Ổ khóa thép to dày giữa hàng rào laser đỏ rực không kẽ hở -> "stringent" (nghiêm ngặt / khắt khe)!',
    visualCue: 'Ổ khóa thép và lưới bảo vệ nghiêm ngặt',
    accentColor: '#dc2626',
  },
  V057: {
    svg: cardSvg(
      '#fff1f2',
      '#e11d48',
      `<!-- Red star asterisk stamp + bold exclamation badge (100% required) -->
       <circle cx="160" cy="90" r="60" fill="#e11d48" stroke="#ffffff" stroke-width="6"/>
       <text x="160" y="108" text-anchor="middle" font-size="60" font-weight="bold" font-family="sans-serif" fill="#ffffff">!</text>
       <circle cx="244" cy="48" r="24" fill="#facc15" stroke="#b45309" stroke-width="3"/>
       <text x="244" y="55" text-anchor="middle" font-size="14" font-weight="bold" font-family="sans-serif" fill="#78350f">100%</text>
       <text x="76" y="64" text-anchor="middle" font-size="44" font-weight="bold" font-family="sans-serif" fill="#e11d48">*</text>`
    ),
    memoryHookVi: 'Dấu chấm than đỏ to tướng kèm dấu sao * bắt buộc 100% phải điền/tham gia -> "mandatory" (bắt buộc)!',
    visualCue: 'Biển chấm than đỏ bắt buộc 100%',
    accentColor: '#e11d48',
  },
  V058: {
    svg: cardSvg(
      '#f8fafc',
      '#64748b',
      `<!-- Pencil writing dashed outline calendar box with ? (erasable, not final) -->
       <rect x="64" y="38" width="144" height="106" rx="14" fill="#ffffff" stroke="#6366f1" stroke-width="4" stroke-dasharray="10 7"/>
       <text x="136" y="108" text-anchor="middle" font-size="52" font-weight="bold" font-family="sans-serif" fill="#818cf8">?</text>
       <!-- Yellow pencil with pink eraser -->
       <g transform="rotate(-35 232 94)">
         <rect x="218" y="42" width="22" height="84" rx="3" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
         <rect x="218" y="28" width="22" height="16" rx="4" fill="#f472b6"/>
         <polygon points="218,126 240,126 229,148" fill="#fed7aa"/>
         <polygon points="225,140 233,140 229,148" fill="#1e293b"/>
       </g>`
    ),
    memoryHookVi: 'Lịch vẽ bằng nét đứt kèm dấu ? và bút chì có tẩy (chưa chốt cứng) -> "tentative" (tạm thời / dự kiến)!',
    visualCue: 'Khung nét đứt viết bằng bút chì',
    accentColor: '#6366f1',
  },
  V059: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Puzzle pieces clicking together cleanly + green thumbs-up / check circle -->
       <rect x="64" y="64" width="70" height="70" rx="10" fill="#3b82f6"/>
       <circle cx="136" cy="99" r="16" fill="#3b82f6"/>
       <rect x="148" y="64" width="70" height="70" rx="10" fill="#10b981"/>
       <circle cx="148" cy="99" r="16" fill="#ecfdf5"/>
       <path d="M138 42 L152 42" stroke="#10b981" stroke-width="4"/>
       <circle cx="256" cy="60" r="26" fill="#16a34a" stroke="#ffffff" stroke-width="4"/>
       <polyline points="244,60 253,69 270,50" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Hai mảnh ghép khớp khít hoàn hảo kèm dấu tích xanh làm được -> "feasible" (khả thi)!',
    visualCue: 'Hai mảnh ghép khớp khít tích xanh',
    accentColor: '#10b981',
  },
  V060: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Skill mastery meter maxed out at 5 golden stars + mortarboard / medal -->
       <rect x="42" y="106" width="236" height="24" rx="12" fill="#e2e8f0"/>
       <rect x="42" y="106" width="222" height="24" rx="12" fill="#6366f1"/>
       <!-- 5 bright gold stars -->
       <g fill="#facc15" stroke="#ca8a04" stroke-width="1.5">
         <polygon points="68,46 73,60 88,60 76,69 80,83 68,74 56,83 60,69 48,60 63,60"/>
         <polygon points="114,46 119,60 134,60 122,69 126,83 114,74 102,83 106,69 94,60 109,60"/>
         <polygon points="160,46 165,60 180,60 168,69 172,83 160,74 148,83 152,69 140,60 155,60"/>
         <polygon points="206,46 211,60 226,60 214,69 218,83 206,74 194,83 198,69 186,60 201,60"/>
         <polygon points="252,46 257,60 272,60 260,69 264,83 252,74 240,83 244,69 232,60 247,60"/>
       </g>`
    ),
    memoryHookVi: 'Thanh kỹ năng đầy ắp 5 ngôi sao vàng chói lọi -> "proficient" (thành thạo / giỏi chuyên môn)!',
    visualCue: 'Thanh kỹ năng đạt chuẩn 5 sao',
    accentColor: '#6366f1',
  },
};

const VISUALS_61_90: Record<string, VocabVisual> = {
  V061: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Tiny bar dwarfed by a gigantic towering green bar + coin stacks -->
       <line x1="44" y1="152" x2="276" y2="152" stroke="#334155" stroke-width="4"/>
       <rect x="64" y="132" width="42" height="20" rx="4" fill="#cbd5e1"/>
       <rect x="134" y="28" width="96" height="124" rx="8" fill="#10b981" stroke="#047857" stroke-width="3.5"/>
       <path d="M182 124 L182 54" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
       <polygon points="164,66 182,42 200,66" fill="#ffffff"/>
       <circle cx="256" cy="54" r="22" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
       <text x="256" y="63" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#713f12">+++</text>`
    ),
    memoryHookVi: 'Cột xanh cao khổng lồ áp đảo hoàn toàn cột bé xíu bên cạnh -> "considerable" (đáng kể / rất lớn)!',
    visualCue: 'Cột xanh to khổng lồ vượt trội',
    accentColor: '#10b981',
  },
  V062: {
    svg: cardSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Warm pink heart glowing above someone sharing an umbrella for a friend -->
       <path d="M160 66 C160 44 128 36 128 58 C128 76 160 94 160 94 C160 94 192 76 192 58 C192 36 160 44 160 66 Z" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
       <!-- Two people smiling under a warm golden arc -->
       <path d="M68 118 Q160 74 252 118" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
       <circle cx="118" cy="126" r="14" fill="#fb7185"/>
       <rect x="104" y="142" width="28" height="24" rx="8" fill="#f43f5e"/>
       <circle cx="202" cy="126" r="14" fill="#60a5fa"/>
       <rect x="188" y="142" width="28" height="24" rx="8" fill="#3b82f6"/>`
    ),
    memoryHookVi: 'Trái tim hồng ấm áp che chở quan tâm đến đồng nghiệp -> "considerate" (chu đáo — khác considerable)!',
    visualCue: 'Trái tim ấm áp quan tâm người khác',
    accentColor: '#ec4899',
  },
  V063: {
    svg: cardSvg(
      '#f8fafc',
      '#94a3b8',
      `<!-- Massive circle vs microscopic 0.1% dot under magnifying glass -->
       <circle cx="102" cy="96" r="56" fill="#3b82f6" opacity="0.25" stroke="#3b82f6" stroke-width="3"/>
       <text x="102" y="103" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#1d4ed8">99.9%</text>
       <!-- Magnifying glass zooming on a tiny speck -->
       <circle cx="222" cy="86" r="34" fill="#ffffff" stroke="#64748b" stroke-width="5"/>
       <circle cx="222" cy="86" r="4.5" fill="#ef4444"/>
       <line x1="246" y1="110" x2="274" y2="142" stroke="#475569" stroke-width="9" stroke-linecap="round"/>
       <text x="222" y="146" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ef4444">0.1%</text>`
    ),
    memoryHookVi: 'Chấm đỏ bé tí 0.1% phải soi kính lúp mới thấy bên cạnh khối 99.9% -> "negligible" (không đáng kể)!',
    visualCue: 'Chấm tí hon 0.1% không đáng kể',
    accentColor: '#64748b',
  },
  V064: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Complete 360-degree 4-color pie ring embracing everything -->
       <circle cx="160" cy="90" r="62" fill="none" stroke="#e2e8f0" stroke-width="18"/>
       <path d="M160 28 A62 62 0 0 1 222 90" fill="none" stroke="#3b82f6" stroke-width="18"/>
       <path d="M222 90 A62 62 0 0 1 160 152" fill="none" stroke="#10b981" stroke-width="18"/>
       <path d="M160 152 A62 62 0 0 1 98 90" fill="none" stroke="#f59e0b" stroke-width="18"/>
       <path d="M98 90 A62 62 0 0 1 160 28" fill="none" stroke="#ec4899" stroke-width="18"/>
       <circle cx="160" cy="90" r="36" fill="#ffffff"/>
       <text x="160" y="98" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#312e81">360°</text>`
    ),
    memoryHookVi: 'Vòng tròn 360° khép kín đủ 4 màu không sót mảng nào -> "comprehensive" (toàn diện / đầy đủ)!',
    visualCue: 'Vòng tròn 360° bao phủ mọi khía cạnh',
    accentColor: '#6366f1',
  },
  V065: {
    svg: cardSvg(
      '#e0f2fe',
      '#0ea5e9',
      `<!-- 3-step roadmap with ONLY Step #1 lit up brightly -->
       <line x1="68" y1="92" x2="252" y2="92" stroke="#cbd5e1" stroke-width="6"/>
       <!-- Step 1 glowing -->
       <circle cx="72" cy="92" r="34" fill="#0ea5e9" opacity="0.24"/>
       <circle cx="72" cy="92" r="24" fill="#0284c7" stroke="#ffffff" stroke-width="4"/>
       <text x="72" y="100" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#ffffff">1</text>
       <!-- Step 2 and 3 faded -->
       <circle cx="164" cy="92" r="20" fill="#ffffff" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 3"/>
       <text x="164" y="99" text-anchor="middle" font-size="18" font-weight="bold" font-family="sans-serif" fill="#94a3b8">2</text>
       <circle cx="248" cy="92" r="20" fill="#ffffff" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 3"/>
       <text x="248" y="99" text-anchor="middle" font-size="18" font-weight="bold" font-family="sans-serif" fill="#94a3b8">3</text>`
    ),
    memoryHookVi: 'Mới chỉ sáng đèn ở bước khởi đầu số 1, bước 2-3 vẫn còn mờ -> "preliminary" (sơ bộ / ban đầu)!',
    visualCue: 'Chỉ mới ở bước đầu tiên số 1',
    accentColor: '#0ea5e9',
  },
  V066: {
    svg: cardSvg(
      '#eff6ff',
      '#2563eb',
      `<!-- Giant HQ skyscraper branching down to smaller child subsidiary buildings -->
       <rect x="128" y="20" width="64" height="68" rx="6" fill="#1e3a8a"/>
       <g fill="#93c5fd">
         <rect x="140" y="32" width="12" height="10"/><rect x="168" y="32" width="12" height="10"/>
         <rect x="140" y="50" width="12" height="10"/><rect x="168" y="50" width="12" height="10"/>
       </g>
       <line x1="160" y1="88" x2="160" y2="108" stroke="#2563eb" stroke-width="4"/>
       <line x1="86" y1="108" x2="234" y2="108" stroke="#2563eb" stroke-width="4"/>
       <line x1="86" y1="108" x2="86" y2="122" stroke="#2563eb" stroke-width="4"/>
       <line x1="234" y1="108" x2="234" y2="122" stroke="#2563eb" stroke-width="4"/>
       <!-- Two child subsidiary buildings highlighted in amber -->
       <rect x="58" y="122" width="56" height="40" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
       <rect x="206" y="122" width="56" height="40" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Tòa tập đoàn mẹ lớn màu xanh tỏa nhánh xuống các tòa công ty con màu cam -> "subsidiary" (công ty con)!',
    visualCue: 'Tòa nhà con trực thuộc tập đoàn mẹ',
    accentColor: '#2563eb',
  },
  V067: {
    svg: cardSvg(
      '#f0fdf4',
      '#16a34a',
      `<!-- 5 out of 5 green checkmark votes all raised together in 100% unity -->
       <g fill="#16a34a" stroke="#ffffff" stroke-width="3">
         <circle cx="56" cy="80" r="22"/><circle cx="108" cy="64" r="22"/>
         <circle cx="160" cy="56" r="24"/><circle cx="212" cy="64" r="22"/>
         <circle cx="264" cy="80" r="22"/>
       </g>
       <g fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
         <polyline points="47,80 53,86 65,74"/><polyline points="99,64 105,70 117,58"/>
         <polyline points="150,56 157,63 171,48"/><polyline points="203,64 209,70 221,58"/>
         <polyline points="255,80 261,86 273,74"/>
       </g>
       <rect x="104" y="124" width="112" height="32" rx="16" fill="#15803d"/>
       <text x="160" y="146" text-anchor="middle" font-size="18" font-weight="bold" font-family="sans-serif" fill="#ffffff">5 / 5 ✓</text>`
    ),
    memoryHookVi: 'Cả 5/5 lá phiếu đều giơ tích xanh đồng thuận tuyệt đối 100% -> "unanimous" (nhất trí hoàn toàn)!',
    visualCue: '5/5 phiếu đồng thuận tuyệt đối',
    accentColor: '#16a34a',
  },
  V068: {
    svg: cardSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<!-- Two contrasting blocks (Blue Circle vs Orange Square) separated by bold ≠ -->
       <rect x="34" y="42" width="102" height="96" rx="14" fill="#3b82f6"/>
       <circle cx="85" cy="90" r="26" fill="#ffffff"/>
       <rect x="184" y="42" width="102" height="96" rx="14" fill="#f97316"/>
       <polygon points="235,64 261,114 209,114" fill="#ffffff"/>
       <circle cx="160" cy="90" r="24" fill="#1e293b" stroke="#ffffff" stroke-width="4"/>
       <text x="160" y="99" text-anchor="middle" font-size="26" font-weight="bold" font-family="sans-serif" fill="#fde047">≠</text>`
    ),
    memoryHookVi: 'Khối xanh hình tròn đối lập hoàn toàn khối cam hình tam giác với dấu ≠ -> "as opposed to" (trái ngược với)!',
    visualCue: 'Hai cực đối lập nhau qua dấu ≠',
    accentColor: '#8b5cf6',
  },
  V069: {
    svg: cardSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Red brick barrier blocking the road, yet green curve leaps OVER it and keeps going -->
       <rect x="136" y="88" width="48" height="62" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
       <line x1="136" y1="108" x2="184" y2="108" stroke="#fecaca" stroke-width="2.5"/>
       <line x1="136" y1="128" x2="184" y2="128" stroke="#fecaca" stroke-width="2.5"/>
       <!-- Dynamic green arrow vaulting over the red wall -->
       <path d="M40 132 Q160 12 264 114" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>
       <polygon points="274,124 250,122 268,100" fill="#10b981"/>`
    ),
    memoryHookVi: 'Bức tường đỏ chặn ngang, dẫu vậy mũi tên xanh vẫn bật nhảy vượt qua -> "nevertheless" (tuy nhiên / dẫu vậy)!',
    visualCue: 'Vượt qua rào cản để đi tiếp',
    accentColor: '#f97316',
  },
  V070: {
    svg: cardSvg(
      '#fff7ed',
      '#ea580c',
      `<!-- Chain reaction dominoes knocking each other over (Cause -> Effect) -->
       <rect x="52" y="64" width="26" height="84" rx="5" fill="#fb923c" stroke="#c2410c" stroke-width="3" transform="rotate(20 65 148)"/>
       <rect x="118" y="64" width="26" height="84" rx="5" fill="#f97316" stroke="#c2410c" stroke-width="3" transform="rotate(36 131 148)"/>
       <rect x="192" y="64" width="26" height="84" rx="5" fill="#ea580c" stroke="#9a3412" stroke-width="3" transform="rotate(58 205 148)"/>
       <path d="M52 44 L250 44" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>
       <polygon points="250,34 268,44 250,54" fill="#ea580c"/>`
    ),
    memoryHookVi: 'Quân domino đầu ngã kéo đổ dây chuyền các quân sau -> "consequently" (do đó / kết quả là)!',
    visualCue: 'Hiệu ứng domino nhân quả dây chuyền',
    accentColor: '#ea580c',
  },
  V071: {
    svg: cardSvg(
      '#f0fdf4',
      '#22c55e',
      `<!-- Stacking bonus + blocks upward in same positive direction -->
       <rect x="52" y="106" width="60" height="44" rx="8" fill="#86efac" stroke="#16a34a" stroke-width="3"/>
       <rect x="130" y="74" width="60" height="76" rx="8" fill="#4ade80" stroke="#16a34a" stroke-width="3"/>
       <rect x="208" y="38" width="60" height="112" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
       <text x="82" y="135" text-anchor="middle" font-size="24" font-weight="bold" font-family="sans-serif" fill="#14532d">+</text>
       <text x="160" y="118" text-anchor="middle" font-size="28" font-weight="bold" font-family="sans-serif" fill="#14532d">++</text>
       <text x="238" y="102" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#ffffff">+++</text>`
    ),
    memoryHookVi: 'Bậc thang cộng dồn +, ++, +++ ngày càng bổ sung thêm lợi ích -> "furthermore" (hơn nữa / ngoài ra)!',
    visualCue: 'Cộng dồn thêm ý cùng chiều ++',
    accentColor: '#16a34a',
  },
  V072: {
    svg: cardSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Two parallel horizontal lanes running simultaneously synced to a center clock -->
       <rect x="34" y="36" width="252" height="42" rx="21" fill="#0ea5e9"/>
       <polygon points="244,47 264,57 244,67" fill="#ffffff"/>
       <circle cx="72" cy="57" r="12" fill="#fde047"/>
       <rect x="34" y="102" width="252" height="42" rx="21" fill="#8b5cf6"/>
       <polygon points="244,113 264,123 244,133" fill="#ffffff"/>
       <circle cx="72" cy="123" r="12" fill="#f472b6"/>
       <!-- Sync clock bridging both lanes -->
       <circle cx="160" cy="90" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
       <line x1="160" y1="90" x2="160" y2="75" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="160" y1="90" x2="172" y2="90" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Hai làn đường song song cùng chạy chung một nhịp đồng hồ -> "meanwhile" (trong khi đó)!',
    visualCue: 'Hai việc diễn ra song song cùng lúc',
    accentColor: '#06b6d4',
  },
  V073: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Road fork splitting: top path = green check; bottom path = red warning triangle -->
       <path d="M36 90 H116 L196 48 H240" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M116 90 L196 132 H240" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <circle cx="262" cy="48" r="22" fill="#10b981"/>
       <polyline points="252,48 259,55 274,40" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
       <polygon points="262,108 286,150 238,150" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
       <text x="262" y="143" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#ffffff">!</text>`
    ),
    memoryHookVi: 'Ngã rẽ 2 chiều: làm đúng thì xanh ✓, NẾU KHÔNG THÌ dính cảnh báo đỏ ! -> "otherwise"!',
    visualCue: 'Ngã rẽ: đi đường kia sẽ gặp cảnh báo',
    accentColor: '#ef4444',
  },
  V074: {
    svg: cardSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Two identical rising graphs mirrored symmetrically with = between them -->
       <rect x="34" y="42" width="102" height="96" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="3.5"/>
       <polyline points="50,118 76,94 96,102 122,64" fill="none" stroke="#6366f1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <rect x="184" y="42" width="102" height="96" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="3.5"/>
       <polyline points="200,118 226,94 246,102 272,64" fill="none" stroke="#6366f1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <circle cx="160" cy="90" r="20" fill="#6366f1"/>
       <text x="160" y="99" text-anchor="middle" font-size="26" font-weight="bold" font-family="sans-serif" fill="#ffffff">=</text>`
    ),
    memoryHookVi: 'Hai biểu đồ tăng trưởng giống hệt nhau nối bằng dấu = -> "likewise" (tương tự như vậy)!',
    visualCue: 'Hai biểu đồ y hệt nhau nối dấu =',
    accentColor: '#6366f1',
  },
  V075: {
    svg: cardSvg(
      '#f0f9ff',
      '#0284c7',
      `<!-- Rain cloud on left -> arrow -> open umbrella adapting on right -->
       <circle cx="72" cy="64" r="20" fill="#64748b"/><circle cx="96" cy="58" r="24" fill="#475569"/><circle cx="116" cy="66" r="18" fill="#64748b"/>
       <g stroke="#38bdf8" stroke-width="4" stroke-linecap="round">
         <line x1="72" y1="94" x2="66" y2="112"/><line x1="94" y1="94" x2="88" y2="112"/><line x1="114" y1="94" x2="108" y2="112"/>
       </g>
       <path d="M140 90 L176 90" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
       <polygon points="176,80 192,90 176,100" fill="#0284c7"/>
       <!-- Umbrella opened to match the rain -->
       <path d="M198 94 Q244 40 290 94 Z" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
       <path d="M244 94 V134 Q244 146 232 144" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Trời đổ mưa nên lập tức bung ô ứng phó cho phù hợp -> "accordingly" (vì vậy / cho phù hợp tình hình)!',
    visualCue: 'Trời mưa thì bung ô cho phù hợp',
    accentColor: '#0284c7',
  },
  V076: {
    svg: cardSvg(
      '#fefce8',
      '#eab308',
      `<!-- Hourglass dripping sand while temporary bridge card works alongside -->
       <rect x="66" y="34" width="76" height="10" rx="4" fill="#92400e"/>
       <rect x="66" y="138" width="76" height="10" rx="4" fill="#92400e"/>
       <polygon points="74,44 134,44 104,91" fill="#fde047" stroke="#b45309" stroke-width="3"/>
       <polygon points="104,91 134,138 74,138" fill="#fef9c3" stroke="#b45309" stroke-width="3"/>
       <polygon points="88,138 120,138 104,114" fill="#eab308"/>
       <!-- Temporary pass/activity card during wait -->
       <rect x="176" y="56" width="104" height="70" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
       <circle cx="204" cy="84" r="12" fill="#bae6fd"/>
       <line x1="224" y1="80" x2="264" y2="80" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
       <line x1="224" y1="98" x2="254" y2="98" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Trong lúc đồng hồ cát đang chảy chờ đợi, dùng tạm thẻ xanh kế bên -> "in the meantime" (trong lúc chờ)!',
    visualCue: 'Đồng hồ cát chờ kèm thẻ dùng tạm',
    accentColor: '#eab308',
  },
  V077: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Dartboard bullseye with arrow hitting the exact dead-center dot -->
       <circle cx="152" cy="92" r="64" fill="#ffffff" stroke="#ef4444" stroke-width="10"/>
       <circle cx="152" cy="92" r="38" fill="#ffffff" stroke="#ef4444" stroke-width="10"/>
       <circle cx="152" cy="92" r="14" fill="#ef4444"/>
       <!-- Dart hitting exact bullseye -->
       <line x1="154" y1="90" x2="246" y2="34" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
       <polygon points="240,26 266,22 254,44" fill="#3b82f6"/>`
    ),
    memoryHookVi: 'Phi tiêu cắm trúng phóc chấm hồng tâm duy nhất -> "specifically" (cụ thể là / nhắm đích danh)!',
    visualCue: 'Phi tiêu trúng chính xác hồng tâm',
    accentColor: '#ef4444',
  },
  V078: {
    svg: cardSvg(
      '#fff1f2',
      '#f43f5e',
      `<!-- Two receipts side by side showing $500 vs $740 with giant red ≠ -->
       <rect x="34" y="38" width="98" height="106" rx="8" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <text x="83" y="96" text-anchor="middle" font-size="24" font-weight="bold" font-family="monospace" fill="#16a34a">$500</text>
       <rect x="188" y="38" width="98" height="106" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="3"/>
       <text x="237" y="96" text-anchor="middle" font-size="24" font-weight="bold" font-family="monospace" fill="#e11d48">$740</text>
       <circle cx="160" cy="91" r="24" fill="#e11d48" stroke="#ffffff" stroke-width="4"/>
       <text x="160" y="100" text-anchor="middle" font-size="28" font-weight="bold" font-family="sans-serif" fill="#ffffff">≠</text>`
    ),
    memoryHookVi: 'Tờ đơn đặt ghi $500 nhưng hóa đơn ghi $740 vênh nhau dấu ≠ đỏ -> "discrepancy" (sự chênh lệch / sai khác)!',
    visualCue: 'Hai tờ hóa đơn lệch giá $500 ≠ $740',
    accentColor: '#e11d48',
  },
  V079: {
    svg: cardSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Crisp itemized paper invoice with #4821, line items, and total $ box -->
       <rect x="86" y="20" width="148" height="142" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="3.5"/>
       <rect x="86" y="20" width="148" height="32" rx="10" fill="#2563eb"/>
       <rect x="86" y="40" width="148" height="12" fill="#2563eb"/>
       <text x="160" y="42" text-anchor="middle" font-size="14" font-weight="bold" font-family="monospace" fill="#ffffff"># 4821</text>
       <line x1="104" y1="74" x2="174" y2="74" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <text x="214" y="79" text-anchor="end" font-size="13" font-weight="bold" font-family="monospace" fill="#334155">$120</text>
       <line x1="104" y1="98" x2="174" y2="98" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
       <text x="214" y="103" text-anchor="end" font-size="13" font-weight="bold" font-family="monospace" fill="#334155">$380</text>
       <line x1="102" y1="118" x2="218" y2="118" stroke="#cbd5e1" stroke-width="2"/>
       <rect x="144" y="126" width="74" height="24" rx="6" fill="#dcfce7"/>
       <text x="181" y="143" text-anchor="middle" font-size="14" font-weight="bold" font-family="monospace" fill="#15803d">$500</text>`
    ),
    memoryHookVi: 'Tờ bảng kê mã #4821 liệt kê từng món cộng tổng $500 cần thanh toán -> "invoice" (hóa đơn thanh toán)!',
    visualCue: 'Bảng kê mã số và tổng tiền $500',
    accentColor: '#2563eb',
  },
  V080: {
    svg: cardSvg(
      '#f0f9ff',
      '#0ea5e9',
      `<!-- Corporate shopping cart collecting supply crates from vendor nodes -->
       <path d="M46 48 H74 L94 120 H210 L232 68 H82" fill="none" stroke="#0284c7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
       <rect x="104" y="76" width="40" height="36" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <rect x="152" y="64" width="46" height="48" rx="4" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <circle cx="108" cy="142" r="14" fill="#1e293b"/>
       <circle cx="196" cy="142" r="14" fill="#1e293b"/>
       <!-- Check badge -->
       <circle cx="256" cy="52" r="20" fill="#10b981"/>
       <text x="256" y="60" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#ffffff">$</text>`
    ),
    memoryHookVi: 'Xe đẩy doanh nghiệp thu mua các thùng vật tư về công ty -> "procurement" (hoạt động thu mua / mua sắm)!',
    visualCue: 'Xe đẩy thu mua thùng hàng vật tư',
    accentColor: '#0284c7',
  },
  V081: {
    svg: cardSvg(
      '#fefce8',
      '#ca8a04',
      `<!-- Warehouse boxes with barcode and red laser scanner counting stock -->
       <rect x="44" y="34" width="128" height="114" rx="8" fill="#d97706" stroke="#78350f" stroke-width="3"/>
       <rect x="64" y="62" width="88" height="58" rx="4" fill="#ffffff"/>
       <!-- Barcode lines -->
       <g fill="#0f172a">
         <rect x="74" y="72" width="6" height="38"/><rect x="84" y="72" width="3" height="38"/>
         <rect x="92" y="72" width="8" height="38"/><rect x="104" y="72" width="4" height="38"/>
         <rect x="114" y="72" width="7" height="38"/><rect x="126" y="72" width="3" height="38"/>
         <rect x="134" y="72" width="8" height="38"/>
       </g>
       <!-- Red laser scan beam from handheld scanner -->
       <line x1="68" y1="91" x2="222" y2="91" stroke="#ef4444" stroke-width="4" opacity="0.85"/>
       <path d="M222 72 L268 72 L276 106 L254 106 L246 146 L224 146 L232 104 L222 104 Z" fill="#334155"/>`
    ),
    memoryHookVi: 'Máy quét tia laser đỏ bắn vào mã vạch thùng hàng để kiểm kê kho -> "inventory" (hàng tồn kho / kiểm kê)!',
    visualCue: 'Quét mã vạch kiểm kê thùng hàng kho',
    accentColor: '#d97706',
  },
  V082: {
    svg: cardSvg(
      '#e0f2fe',
      '#0284c7',
      `<!-- Large cargo ship carrying colorful sealed freight containers across ocean -->
       <rect x="0" y="130" width="320" height="50" fill="#38bdf8"/>
       <!-- Containers stacked on deck -->
       <rect x="64" y="68" width="58" height="32" rx="3" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
       <rect x="126" y="68" width="58" height="32" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <rect x="94" y="34" width="58" height="32" rx="3" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <!-- Ship bridge and hull -->
       <rect x="196" y="54" width="42" height="46" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
       <polygon points="36,100 282,100 256,140 58,140" fill="#1e3a8a"/>`
    ),
    memoryHookVi: 'Tàu chở nguyên lô container hàng hóa xuất đi nước ngoài -> "consignment" (lô hàng gửi đi / hàng ký gửi)!',
    visualCue: 'Tàu chở lô hàng container xuất đi',
    accentColor: '#0284c7',
  },
  V083: {
    svg: cardSvg(
      '#f5f3ff',
      '#8b5cf6',
      `<!-- Employee scorecard with A+ grade badge and performance gauge -->
       <rect x="52" y="28" width="144" height="126" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="3.5"/>
       <circle cx="90" cy="64" r="16" fill="#c4b5fd"/>
       <line x1="116" y1="58" x2="176" y2="58" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
       <line x1="116" y1="74" x2="162" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
       <!-- Skill progress bars -->
       <rect x="72" y="96" width="104" height="12" rx="6" fill="#e2e8f0"/>
       <rect x="72" y="96" width="90" height="12" rx="6" fill="#10b981"/>
       <rect x="72" y="120" width="104" height="12" rx="6" fill="#e2e8f0"/>
       <rect x="72" y="120" width="78" height="12" rx="6" fill="#8b5cf6"/>
       <!-- Score circle A+ -->
       <circle cx="242" cy="86" r="36" fill="#7c3aed" stroke="#ffffff" stroke-width="4"/>
       <text x="242" y="98" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#fde047">A+</text>`
    ),
    memoryHookVi: 'Phiếu chấm điểm năng lực nhân viên nhận con dấu A+ -> "appraisal" (sự đánh giá hiệu suất / định giá)!',
    visualCue: 'Phiếu chấm điểm hiệu suất A+',
    accentColor: '#8b5cf6',
  },
  V084: {
    svg: cardSvg(
      '#fef3c7',
      '#d97706',
      `<!-- Golden 10-year service trophy cup on a timeline pedestal -->
       <path d="M116 42 H204 V80 Q204 118 160 118 Q116 118 116 80 Z" fill="#facc15" stroke="#b45309" stroke-width="3.5"/>
       <path d="M116 54 H94 Q88 86 116 88" fill="none" stroke="#d97706" stroke-width="6"/>
       <path d="M204 54 H226 Q232 86 204 88" fill="none" stroke="#d97706" stroke-width="6"/>
       <rect x="150" y="118" width="20" height="22" fill="#d97706"/>
       <rect x="118" y="138" width="84" height="18" rx="5" fill="#78350f"/>
       <text x="160" y="90" text-anchor="middle" font-size="28" font-weight="bold" font-family="sans-serif" fill="#78350f">10</text>`
    ),
    memoryHookVi: 'Chiếc cúp vàng vinh danh 10 năm cống hiến và giữ chức vụ -> "tenure" (nhiệm kỳ / thâm niên công tác)!',
    visualCue: 'Cúp vàng kỷ niệm 10 năm thâm niên',
    accentColor: '#d97706',
  },
  V085: {
    svg: cardSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Monthly envelope with stacked fixed coins + graduation cap (training allowance) -->
       <rect x="46" y="70" width="144" height="84" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="3.5"/>
       <polyline points="46,74 118,118 190,74" fill="none" stroke="#10b981" stroke-width="3.5"/>
       <!-- Graduation cap above envelope -->
       <polygon points="118,22 174,44 118,66 62,44" fill="#1e293b"/>
       <line x1="174" y1="44" x2="174" y2="68" stroke="#f59e0b" stroke-width="3.5"/>
       <!-- Fixed coin stack on right -->
       <ellipse cx="244" cy="136" rx="28" ry="10" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
       <ellipse cx="244" cy="120" rx="28" ry="10" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
       <ellipse cx="244" cy="104" rx="28" ry="10" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
       <text x="244" y="109" text-anchor="middle" font-size="14" font-weight="bold" font-family="sans-serif" fill="#78350f">$</text>`
    ),
    memoryHookVi: 'Phong bì kèm chồng xu cố định và mũ học tập hỗ trợ nhân viên/thực tập -> "stipend" (khoản phụ cấp cố định)!',
    visualCue: 'Phong bì xu phụ cấp đào tạo cố định',
    accentColor: '#10b981',
  },
  V086: {
    svg: cardSvg(
      '#eff6ff',
      '#1d4ed8',
      `<!-- 4-quarter annual financial calendar Q1-Q4 with central dollar emblem -->
       <rect x="48" y="28" width="224" height="126" rx="14" fill="#ffffff" stroke="#1d4ed8" stroke-width="3.5"/>
       <line x1="160" y1="28" x2="160" y2="154" stroke="#cbd5e1" stroke-width="3"/>
       <line x1="48" y1="91" x2="272" y2="91" stroke="#cbd5e1" stroke-width="3"/>
       <text x="104" y="68" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#3b82f6">Q1</text>
       <text x="216" y="68" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#3b82f6">Q2</text>
       <text x="104" y="130" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#3b82f6">Q3</text>
       <text x="216" y="130" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#10b981">Q4</text>
       <circle cx="160" cy="91" r="24" fill="#1d4ed8" stroke="#ffffff" stroke-width="4"/>
       <text x="160" y="100" text-anchor="middle" font-size="24" font-weight="bold" font-family="sans-serif" fill="#fde047">$</text>`
    ),
    memoryHookVi: 'Lịch chia 4 quý Q1–Q4 xoay quanh đồng đô-la tài khóa -> "fiscal" (thuộc về tài chính / tài khóa)!',
    visualCue: 'Lịch 4 quý Q1-Q4 gắn biểu tượng $',
    accentColor: '#1d4ed8',
  },
  V087: {
    svg: cardSvg(
      '#ecfdf5',
      '#16a34a',
      `<!-- Bold upward green earnings arrow + overflowing money bag flowing IN -->
       <path d="M40 144 L106 110 L158 122 L250 42" fill="none" stroke="#16a34a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
       <polygon points="232,36 266,30 256,64" fill="#16a34a"/>
       <!-- Golden coin coins rising -->
       <circle cx="96" cy="64" r="22" fill="#facc15" stroke="#b45309" stroke-width="3"/>
       <text x="96" y="72" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#78350f">$</text>
       <circle cx="242" cy="126" r="26" fill="#10b981" stroke="#047857" stroke-width="3"/>
       <text x="242" y="136" text-anchor="middle" font-size="26" font-weight="bold" font-family="sans-serif" fill="#ffffff">+$</text>`
    ),
    memoryHookVi: 'Đường mũi tên xanh dựng đứng kéo theo dòng tiền +$ đổ về -> "revenue" (doanh thu)!',
    visualCue: 'Mũi tên xanh đi lên thu tiền +$',
    accentColor: '#16a34a',
  },
  V088: {
    svg: cardSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Open wallet with red -$ coins flowing OUTWARD -->
       <rect x="44" y="48" width="114" height="88" rx="14" fill="#92400e" stroke="#451a03" stroke-width="3"/>
       <rect x="118" y="76" width="46" height="32" rx="8" fill="#b45309" stroke="#451a03" stroke-width="2.5"/>
       <circle cx="136" cy="92" r="5" fill="#fde047"/>
       <!-- Outgoing red arrow and minus dollar coins -->
       <path d="M174 92 L226 92" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
       <polygon points="222,76 248,92 222,108" fill="#ef4444"/>
       <circle cx="268" cy="54" r="20" fill="#fee2e2" stroke="#ef4444" stroke-width="3"/>
       <text x="268" y="61" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#dc2626">-$</text>
       <circle cx="268" cy="130" r="20" fill="#fee2e2" stroke="#ef4444" stroke-width="3"/>
       <text x="268" y="137" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#dc2626">-$</text>`
    ),
    memoryHookVi: 'Chiếc ví mở ra với mũi tên đỏ chi các đồng tiền -$ ra ngoài -> "expenditure" (khoản chi tiêu)!',
    visualCue: 'Tiền -$ chảy ra ngoài khỏi ví',
    accentColor: '#ef4444',
  },
  V089: {
    svg: cardSvg(
      '#f1f5f9',
      '#475569',
      `<!-- Tilted legal justice scale weighed down heavily by a dark iron debt weight -->
       <line x1="160" y1="36" x2="160" y2="152" stroke="#334155" stroke-width="7"/>
       <rect x="116" y="148" width="88" height="12" rx="4" fill="#334155"/>
       <!-- Tilted beam -->
       <line x1="66" y1="62" x2="254" y2="96" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
       <circle cx="160" cy="79" r="9" fill="#f59e0b"/>
       <!-- Left pan lighter -->
       <line x1="72" y1="64" x2="72" y2="104" stroke="#64748b" stroke-width="3"/>
       <path d="M46 104 H98 Q72 122 46 104 Z" fill="#94a3b8"/>
       <!-- Right pan weighed down by heavy red/dark obligation weight -->
       <line x1="248" y1="96" x2="248" y2="128" stroke="#64748b" stroke-width="3"/>
       <path d="M216 128 H280 Q248 148 216 128 Z" fill="#dc2626"/>
       <polygon points="232,102 264,102 270,128 226,128" fill="#1e293b"/>
       <text x="248" y="121" text-anchor="middle" font-size="15" font-weight="bold" font-family="sans-serif" fill="#fde047">!</text>`
    ),
    memoryHookVi: 'Cán cân pháp lý trĩu nặng bởi quả tạ trách nhiệm/khoản nợ bên phải -> "liability" (trách nhiệm pháp lý / khoản nợ)!',
    visualCue: 'Cán cân pháp lý trĩu nặng quả tạ nợ',
    accentColor: '#475569',
  },
  V090: {
    svg: cardSvg(
      '#eef2ff',
      '#4f46e5',
      `<!-- Large blue corporate circle absorbing/merging a smaller orange company circle -->
       <circle cx="118" cy="92" r="54" fill="#2563eb" opacity="0.88" stroke="#1e3a8a" stroke-width="3.5"/>
       <!-- Skyscraper icon inside big company -->
       <rect x="98" y="64" width="40" height="54" rx="4" fill="#ffffff" opacity="0.9"/>
       <rect x="106" y="74" width="9" height="9" fill="#2563eb"/><rect x="121" y="74" width="9" height="9" fill="#2563eb"/>
       <rect x="106" y="90" width="9" height="9" fill="#2563eb"/><rect x="121" y="90" width="9" height="9" fill="#2563eb"/>
       <!-- Smaller orange company pulled inward to merge -->
       <circle cx="222" cy="92" r="32" fill="#f97316" stroke="#c2410c" stroke-width="3.5"/>
       <rect x="210" y="78" width="24" height="28" rx="3" fill="#ffffff" opacity="0.9"/>
       <path d="M188 92 L166 92" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>
       <polygon points="168,80 150,92 168,104" fill="#10b981"/>`
    ),
    memoryHookVi: 'Tập đoàn xanh khổng lồ hút sáp nhập công ty nhỏ màu cam về chung một nhà -> "acquisition" (sự mua lại doanh nghiệp)!',
    visualCue: 'Tập đoàn lớn mua lại sáp nhập công ty nhỏ',
    accentColor: '#4f46e5',
  },
};

export const VOCAB_VISUALS: Record<string, VocabVisual> = {
  ...VISUALS_01_30,
  ...VISUALS_31_60,
  ...VISUALS_61_90,
  ...VOCAB_VISUALS_PART1_A,
  ...VOCAB_VISUALS_PART1_B,
};
