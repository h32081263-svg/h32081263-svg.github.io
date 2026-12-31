import type { VocabVisual } from './vocabVisuals';

function sceneSvg(bg: string, blob: string, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" rx="16" fill="${bg}"/><circle cx="44" cy="34" r="52" fill="${blob}" opacity="0.22"/><circle cx="284" cy="152" r="58" fill="${blob}" opacity="0.18"/>${inner}</svg>`;
}

export const VOCAB_VISUALS_PART1_B: Record<string, VocabVisual> = {
  VE343: {
    svg: sceneSvg(
      '#f0fdf4',
      '#22c55e',
      `<!-- Wooden park bench -->
       <rect x="64" y="64" width="192" height="16" rx="4" fill="#b45309"/>
       <rect x="64" y="84" width="192" height="16" rx="4" fill="#d97706"/>
       <rect x="56" y="108" width="208" height="16" rx="4" fill="#92400e"/>
       <rect x="76" y="60" width="12" height="94" rx="3" fill="#334155"/>
       <rect x="232" y="60" width="12" height="94" rx="3" fill="#334155"/>`
    ),
    memoryHookVi: 'Ghế băng dài bằng gỗ chân sắt đặt trong công viên -> "bench" (ghế dài công viên)!',
    visualCue: 'Ghế băng dài bằng gỗ công viên',
    accentColor: '#16a34a',
  },
  VE344: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Open 3-ring document binder -->
       <rect x="58" y="34" width="204" height="118" rx="8" fill="#4f46e5" stroke="#312e81" stroke-width="3"/>
       <rect x="70" y="42" width="84" height="102" rx="3" fill="#ffffff"/>
       <rect x="166" y="42" width="84" height="102" rx="3" fill="#ffffff"/>
       <ellipse cx="160" cy="64" rx="14" ry="5" fill="none" stroke="#cbd5e1" stroke-width="4"/>
       <ellipse cx="160" cy="94" rx="14" ry="5" fill="none" stroke="#cbd5e1" stroke-width="4"/>
       <ellipse cx="160" cy="124" rx="14" ry="5" fill="none" stroke="#cbd5e1" stroke-width="4"/>
       <line x1="82" y1="64" x2="138" y2="64" stroke="#94a3b8" stroke-width="4"/>
       <line x1="182" y1="64" x2="238" y2="64" stroke="#94a3b8" stroke-width="4"/>`
    ),
    memoryHookVi: 'Bìa kẹp có 3 còng kim loại giữ giấy hồ sơ ở giữa -> "binder" (bìa còng đựng tài liệu)!',
    visualCue: 'Bìa còng 3 vòng kẹp tài liệu',
    accentColor: '#4f46e5',
  },
  VE345: {
    svg: sceneSvg(
      '#fef3c7',
      '#b45309',
      `<!-- Leather office briefcase -->
       <path d="M132 58 L132 42 Q132 34 142 34 L178 34 Q188 34 188 42 L188 58" fill="none" stroke="#78350f" stroke-width="7"/>
       <rect x="64" y="58" width="192" height="96" rx="12" fill="#92400e" stroke="#451a03" stroke-width="3"/>
       <path d="M64 96 L256 96" stroke="#451a03" stroke-width="3"/>
       <rect x="148" y="88" width="24" height="18" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>`
    ),
    memoryHookVi: 'Cặp da công sở có quai xách và khóa đồng vàng ở giữa -> "briefcase" (cặp táp tài liệu)!',
    visualCue: 'Cặp táp da công sở có khóa vàng',
    accentColor: '#92400e',
  },
  VE346: {
    svg: sceneSvg(
      '#fefce8',
      '#eab308',
      `<!-- Standing broom with angled bristles -->
       <line x1="208" y1="24" x2="128" y2="112" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
       <rect x="108" y="106" width="42" height="14" rx="4" fill="#ef4444"/>
       <polygon points="104,120 154,120 166,158 92,158" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
       <line x1="112" y1="124" x2="108" y2="154" stroke="#a16207" stroke-width="2.5"/>
       <line x1="128" y1="124" x2="128" y2="154" stroke="#a16207" stroke-width="2.5"/>
       <line x1="144" y1="124" x2="148" y2="154" stroke="#a16207" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Cây chổi cán gỗ đầu sợi rơm vàng -> "broom" (cây chổi quét)!',
    visualCue: 'Cây chổi quét cán gỗ đầu vàng',
    accentColor: '#ca8a04',
  },
  VE347: {
    svg: sceneSvg(
      '#fff7ed',
      '#d97706',
      `<!-- Cork bulletin board with pinned flyers -->
       <rect x="48" y="28" width="224" height="126" rx="8" fill="#78350f"/>
       <rect x="60" y="40" width="200" height="102" rx="4" fill="#d97706"/>
       <rect x="74" y="54" width="52" height="46" rx="3" fill="#fef08a"/>
       <circle cx="100" cy="58" r="5" fill="#ef4444"/>
       <rect x="138" y="50" width="56" height="58" rx="3" fill="#ffffff"/>
       <circle cx="166" cy="55" r="5" fill="#3b82f6"/>
       <rect x="204" y="64" width="44" height="48" rx="3" fill="#bae6fd"/>
       <circle cx="226" cy="68" r="5" fill="#10b981"/>`
    ),
    memoryHookVi: 'Bảng ghim gỗ gắn nhiều tờ thông báo bằng đinh ghim màu -> "bulletin board" (bảng thông báo)!',
    visualCue: 'Bảng thông báo gắn đầy giấy ghim',
    accentColor: '#b45309',
  },
  VE348: {
    svg: sceneSvg(
      '#f1f5f9',
      '#64748b',
      `<!-- Double-door office/kitchen cabinet -->
       <rect x="78" y="28" width="164" height="128" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="3.5"/>
       <line x1="160" y1="28" x2="160" y2="156" stroke="#334155" stroke-width="3.5"/>
       <line x1="146" y1="78" x2="146" y2="108" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
       <line x1="174" y1="78" x2="174" y2="108" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Chiếc tủ hai cánh có tay nắm đối xứng ở giữa -> "cabinet" (tủ đựng hồ sơ / tủ bếp)!',
    visualCue: 'Tủ hai cánh có tay nắm đóng mở',
    accentColor: '#475569',
  },
  VE349: {
    svg: sceneSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Four-post outdoor fabric tent canopy -->
       <polygon points="56,74 160,26 264,74" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>
       <rect x="64" y="74" width="192" height="12" fill="#0284c7"/>
       <line x1="74" y1="86" x2="74" y2="158" stroke="#334155" stroke-width="6"/>
       <line x1="246" y1="86" x2="246" y2="158" stroke="#334155" stroke-width="6"/>
       <rect x="116" y="122" width="88" height="12" rx="3" fill="#b45309"/>
       <line x1="130" y1="134" x2="130" y2="158" stroke="#78350f" stroke-width="5"/>
       <line x1="190" y1="134" x2="190" y2="158" stroke="#78350f" stroke-width="5"/>`
    ),
    memoryHookVi: 'Mái che vải bốn trụ dựng ngoài trời che nắng mưa -> "canopy" (mái che vải / tán rợp)!',
    visualCue: 'Mái che lều vải 4 trụ ngoài trời',
    accentColor: '#0284c7',
  },
  VE350: {
    svg: sceneSvg(
      '#fef3c7',
      '#d97706',
      `<!-- Wooden plank, hand saw & hammer -->
       <rect x="44" y="114" width="232" height="24" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
       <!-- Hand saw -->
       <polygon points="74,78 198,64 198,94 74,98" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
       <rect x="48" y="72" width="32" height="32" rx="6" fill="#92400e"/>
       <!-- Hammer -->
       <line x1="226" y1="42" x2="254" y2="106" stroke="#b45309" stroke-width="8" stroke-linecap="round"/>
       <rect x="204" y="34" width="44" height="18" rx="4" fill="#334155"/>`
    ),
    memoryHookVi: 'Cưa tay, búa và tấm ván gỗ của người thợ mộc -> "carpenter" (thợ mộc)!',
    visualCue: 'Cưa tay, búa và ván gỗ thợ mộc',
    accentColor: '#b45309',
  },
  VE351: {
    svg: sceneSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Cluttered desk piled messily with tilted papers, cup & folders -->
       <rect x="34" y="132" width="252" height="16" rx="4" fill="#64748b"/>
       <rect x="64" y="88" width="54" height="40" rx="3" fill="#f59e0b" transform="rotate(-14 91 108)"/>
       <rect x="116" y="76" width="58" height="44" rx="3" fill="#ffffff" stroke="#475569" stroke-width="2" transform="rotate(12 145 98)"/>
       <rect x="166" y="88" width="52" height="38" rx="3" fill="#3b82f6" transform="rotate(-18 192 107)"/>
       <rect x="218" y="96" width="34" height="34" rx="4" fill="#ef4444" transform="rotate(20 235 113)"/>
       <path d="M98 48 Q120 34 136 52 Q156 36 176 50" fill="none" stroke="#ef4444" stroke-width="3.5"/>`
    ),
    memoryHookVi: 'Giấy tờ và đồ đạc chất nghiêng ngả lộn xộn kín mặt bàn -> "clutter" (đồ bừa bộn)!',
    visualCue: 'Mặt bàn bừa bộn giấy tờ nghiêng ngả',
    accentColor: '#dc2626',
  },
  VE352: {
    svg: sceneSvg(
      '#f5f5f4',
      '#78716c',
      `<!-- Rounded cobblestone street grid -->
       <g fill="#a8a29e" stroke="#57534e" stroke-width="3">
         <rect x="36" y="34" width="56" height="32" rx="12"/><rect x="102" y="34" width="60" height="32" rx="12"/>
         <rect x="172" y="34" width="54" height="32" rx="12"/><rect x="236" y="34" width="50" height="32" rx="12"/>
         <rect x="52" y="74" width="62" height="32" rx="12"/><rect x="124" y="74" width="56" height="32" rx="12"/>
         <rect x="190" y="74" width="66" height="32" rx="12"/>
         <rect x="34" y="114" width="58" height="32" rx="12"/><rect x="102" y="114" width="66" height="32" rx="12"/>
         <rect x="178" y="114" width="54" height="32" rx="12"/><rect x="242" y="114" width="46" height="32" rx="12"/>
       </g>`
    ),
    memoryHookVi: 'Mặt đường lát kín các viên đá cuội bo tròn sát nhau -> "cobblestone" (đá cuội lát đường)!',
    visualCue: 'Mặt đường lát đá cuội bo tròn',
    accentColor: '#57534e',
  },
  VE353: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Open courtyard surrounded by building wings + center tree -->
       <rect x="24" y="32" width="56" height="122" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
       <rect x="240" y="32" width="56" height="122" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
       <rect x="80" y="42" width="160" height="58" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
       <polygon points="80,100 240,100 264,160 56,160" fill="#fef3c7"/>
       <rect x="154" y="112" width="12" height="32" fill="#78350f"/>
       <circle cx="160" cy="100" r="22" fill="#22c55e"/>`
    ),
    memoryHookVi: 'Khoảng sân trống trồng cây nằm gọn giữa các dãy tòa nhà -> "courtyard" (sân trong)!',
    visualCue: 'Sân trong nằm giữa các tòa nhà',
    accentColor: '#059669',
  },
  VE354: {
    svg: sceneSvg(
      '#f1f5f9',
      '#334155',
      `<!-- Zebra pedestrian crosswalk stripes on dark street -->
       <rect x="0" y="36" width="320" height="108" fill="#1e293b"/>
       <g fill="#ffffff">
         <rect x="52" y="48" width="216" height="14" rx="2"/>
         <rect x="52" y="74" width="216" height="14" rx="2"/>
         <rect x="52" y="100" width="216" height="14" rx="2"/>
         <rect x="52" y="126" width="216" height="14" rx="2"/>
       </g>
       <circle cx="160" cy="60" r="10" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>`
    ),
    memoryHookVi: 'Các vạch sơn trắng song song trên mặt đường cho người đi bộ -> "crosswalk" (vạch sang đường)!',
    visualCue: 'Vạch sơn trắng sang đường cho người đi bộ',
    accentColor: '#334155',
  },
  VE355: {
    svg: sceneSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Plush square throw cushion on sofa -->
       <rect x="34" y="118" width="252" height="38" rx="10" fill="#64748b"/>
       <path d="M104 44 Q160 32 216 44 Q228 88 216 132 Q160 144 104 132 Q92 88 104 44 Z" fill="#f472b6" stroke="#be185d" stroke-width="3.5"/>
       <circle cx="160" cy="88" r="10" fill="#fce7f3" stroke="#be185d" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Chiếc gối vuông êm ái đặt tựa trên ghế sofa -> "cushion" (gối tựa / giảm chấn)!',
    visualCue: 'Gối tựa êm ái đặt trên ghế sofa',
    accentColor: '#db2777',
  },
  VE356: {
    svg: sceneSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Structure being pulled apart outward with red arrows -->
       <rect x="132" y="72" width="56" height="44" rx="5" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4"/>
       <rect x="46" y="66" width="44" height="34" rx="4" fill="#ef4444" transform="rotate(-10 68 83)"/>
       <rect x="230" y="66" width="44" height="34" rx="4" fill="#f59e0b" transform="rotate(10 252 83)"/>
       <rect x="136" y="20" width="48" height="28" rx="4" fill="#3b82f6"/>
       <path d="M126 84 L96 84" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
       <polygon points="100,78 88,84 100,90" fill="#dc2626"/>
       <path d="M194 84 L224 84" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
       <polygon points="220,78 232,84 220,90" fill="#dc2626"/>`
    ),
    memoryHookVi: 'Các bộ phận được tháo rời tách dần ra các hướng -> "dismantle" (tháo dỡ)!',
    visualCue: 'Tháo rời các mảnh cấu trúc ra ngoài',
    accentColor: '#dc2626',
  },
  VE357: {
    svg: sceneSvg(
      '#fef3c7',
      '#b45309',
      `<!-- Chest with middle drawer pulled open -->
       <rect x="78" y="26" width="164" height="132" rx="6" fill="#92400e" stroke="#451a03" stroke-width="3"/>
       <rect x="92" y="38" width="136" height="30" rx="3" fill="#d97706"/>
       <circle cx="160" cy="53" r="5" fill="#fef3c7"/>
       <!-- Open middle drawer -->
       <polygon points="84,82 236,82 252,118 68,118" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>
       <rect x="144" y="100" width="32" height="7" rx="3" fill="#78350f"/>
       <rect x="92" y="124" width="136" height="24" rx="3" fill="#d97706"/>`
    ),
    memoryHookVi: 'Ngăn kéo tủ giữa đang được kéo trượt mở ra -> "drawer" (ngăn kéo bàn/tủ)!',
    visualCue: 'Ngăn kéo tủ đang kéo mở ra',
    accentColor: '#b45309',
  },
  VE358: {
    svg: sceneSvg(
      '#faf5ff',
      '#a855f7',
      `<!-- Three-legged artist easel holding a canvas -->
       <line x1="160" y1="22" x2="104" y2="162" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
       <line x1="160" y1="22" x2="216" y2="162" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
       <line x1="160" y1="22" x2="160" y2="156" stroke="#78350f" stroke-width="5"/>
       <rect x="98" y="42" width="124" height="82" rx="4" fill="#ffffff" stroke="#475569" stroke-width="3"/>
       <circle cx="136" cy="72" r="14" fill="#f59e0b"/>
       <polygon points="114,116 156,74 198,116" fill="#3b82f6"/>
       <rect x="90" y="122" width="140" height="8" rx="3" fill="#78350f"/>`
    ),
    memoryHookVi: 'Giá đỡ 3 chân bằng gỗ nâng khung tranh vẽ -> "easel" (giá vẽ / giá đỡ 3 chân)!',
    visualCue: 'Giá vẽ 3 chân đỡ khung tranh',
    accentColor: '#9333ea',
  },
  VE359: {
    svg: sceneSvg(
      '#e0f2fe',
      '#0284c7',
      `<!-- Diagonal moving escalator with steps & arrows -->
       <polygon points="44,154 226,48 276,48 276,78 96,154" fill="#94a3b8" stroke="#334155" stroke-width="3"/>
       <line x1="48" y1="126" x2="230" y2="24" stroke="#0f172a" stroke-width="9" stroke-linecap="round"/>
       <polyline points="80,146 106,146 106,130 132,130 132,114 158,114 158,98 184,98 184,82 210,82" fill="none" stroke="#1e293b" stroke-width="4"/>
       <path d="M108 70 L166 38" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
       <polygon points="162,32 178,32 170,46" fill="#10b981"/>`
    ),
    memoryHookVi: 'Thang bậc tự động trượt chéo lên tầng trên -> "escalator" (thang cuốn)!',
    visualCue: 'Thang cuốn di chuyển lên tầng',
    accentColor: '#0284c7',
  },
  VE360: {
    svg: sceneSvg(
      '#eef2ff',
      '#4f46e5',
      `<!-- Seatbelt buckle clicking fastened together -->
       <rect x="34" y="76" width="96" height="28" rx="4" fill="#334155"/>
       <rect x="190" y="76" width="96" height="28" rx="4" fill="#334155"/>
       <rect x="116" y="64" width="44" height="52" rx="6" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
       <rect x="164" y="64" width="44" height="52" rx="6" fill="#4f46e5" stroke="#1e1b4b" stroke-width="3"/>
       <rect x="174" y="76" width="24" height="28" rx="4" fill="#ef4444"/>
       <path d="M148 44 L160 56 L172 44" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Hai đầu khóa dây an toàn bấm khớp chặt vào nhau -> "fasten" (thắt chặt / cài khóa)!',
    visualCue: 'Cài chặt hai đầu khóa dây an toàn',
    accentColor: '#4f46e5',
  },
  VE361: {
    svg: sceneSvg(
      '#f0fdf4',
      '#10b981',
      `<!-- Meeting room flip chart with curled top page -->
       <line x1="116" y1="126" x2="96" y2="164" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <line x1="204" y1="126" x2="224" y2="164" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <rect x="94" y="28" width="132" height="104" rx="4" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <rect x="90" y="24" width="140" height="14" rx="4" fill="#1e293b"/>
       <polyline points="116,104 142,80 166,92 204,54" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
       <polygon points="196,132 226,104 226,132" fill="#e2e8f0"/>`
    ),
    memoryHookVi: 'Bảng giấy lớn gắn kẹp trên có thể lật từng trang khi họp -> "flip chart" (bảng giấy lật)!',
    visualCue: 'Bảng giấy lật vẽ biểu đồ phòng họp',
    accentColor: '#059669',
  },
  VE362: {
    svg: sceneSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Neatly folded shirt/towel stack with fold arrow -->
       <rect x="86" y="114" width="148" height="28" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
       <rect x="86" y="84" width="148" height="28" rx="6" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/>
       <rect x="86" y="54" width="148" height="28" rx="6" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <path d="M250 48 Q268 78 242 98" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
       <polygon points="246,104 234,102 240,91" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Quần áo gấp vuông vức xếp thành từng lớp gọn gàng -> "fold" (gấp lại)!',
    visualCue: 'Quần áo gấp gọn xếp chồng lên nhau',
    accentColor: '#db2777',
  },
  VE363: {
    svg: sceneSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Eye/person gazing intently at framed artwork -->
       <path d="M44 90 Q94 46 144 90 Q94 134 44 90 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="4"/>
       <circle cx="104" cy="90" r="18" fill="#3b82f6"/>
       <circle cx="108" cy="90" r="8" fill="#0f172a"/>
       <line x1="146" y1="82" x2="196" y2="66" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/>
       <line x1="146" y1="98" x2="196" y2="114" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/>
       <rect x="202" y="42" width="84" height="96" rx="6" fill="#78350f"/>
       <rect x="212" y="52" width="64" height="76" fill="#bae6fd"/>
       <circle cx="244" cy="84" r="16" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Ánh mắt chăm chú nhìn thẳng vào bức tranh trưng bày -> "gaze at" (nhìn chăm chú vào)!',
    visualCue: 'Ánh mắt nhìn chăm chú vào tranh',
    accentColor: '#2563eb',
  },
  VE364: {
    svg: sceneSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Firm hand gripping a vertical handle bar -->
       <rect x="148" y="18" width="24" height="144" rx="8" fill="#64748b"/>
       <rect x="120" y="64" width="80" height="58" rx="18" fill="#fdba74" stroke="#9a3412" stroke-width="3.5"/>
       <line x1="138" y1="78" x2="182" y2="78" stroke="#9a3412" stroke-width="3"/>
       <line x1="138" y1="94" x2="182" y2="94" stroke="#9a3412" stroke-width="3"/>
       <line x1="138" y1="110" x2="182" y2="110" stroke="#9a3412" stroke-width="3"/>`
    ),
    memoryHookVi: 'Bàn tay nắm chặt lấy thanh tay cầm chắc chắn -> "grip" (nắm chặt / cầm chắc)!',
    visualCue: 'Bàn tay nắm chặt lấy tay cầm',
    accentColor: '#ea580c',
  },
  VE365: {
    svg: sceneSvg(
      '#fefce8',
      '#eab308',
      `<!-- Yellow construction safety hard hat -->
       <path d="M74 118 A86 76 0 0 1 246 118 Z" fill="#facc15" stroke="#a16207" stroke-width="3.5"/>
       <rect x="144" y="38" width="32" height="54" rx="8" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
       <rect x="56" y="114" width="208" height="18" rx="9" fill="#eab308" stroke="#854d0e" stroke-width="3"/>`
    ),
    memoryHookVi: 'Chiếc mũ bảo hộ công trường màu vàng có vành chắn -> "helmet" (mũ bảo hộ / mũ bảo hiểm)!',
    visualCue: 'Mũ bảo hộ lao động màu vàng',
    accentColor: '#ca8a04',
  },
  VE366: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Coiled green garden hose spraying water -->
       <circle cx="104" cy="112" r="42" fill="none" stroke="#16a34a" stroke-width="11"/>
       <circle cx="104" cy="112" r="24" fill="none" stroke="#22c55e" stroke-width="9"/>
       <path d="M138 94 Q174 82 204 82" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/>
       <rect x="200" y="74" width="22" height="16" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2"/>
       <line x1="226" y1="78" x2="278" y2="54" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 6"/>
       <line x1="226" y1="82" x2="286" y2="82" stroke="#0ea5e9" stroke-width="4" stroke-dasharray="8 6"/>
       <line x1="226" y1="86" x2="278" y2="110" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 6"/>`
    ),
    memoryHookVi: 'Cuộn ống nước xanh phun tia nước tưới cây -> "hose" (vòi nước mềm)!',
    visualCue: 'Cuộn vòi nước mềm đang phun nước',
    accentColor: '#16a34a',
  },
  VE367: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Person kneeling on one knee next to low plant/machine -->
       <rect x="0" y="144" width="320" height="36" fill="#cbd5e1"/>
       <circle cx="128" cy="52" r="16" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
       <path d="M114 70 L142 70 L144 114 L112 114 Z" fill="#4f46e5"/>
       <!-- Bent kneeling legs -->
       <path d="M118 114 L118 144 L86 144" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M136 114 L164 114 L164 144" fill="none" stroke="#334155" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <rect x="206" y="106" width="44" height="38" rx="6" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Tư thế hạ đầu gối quỳ xuống sàn làm việc sát mặt đất -> "kneel" (quỳ gối)!',
    visualCue: 'Người quỳ gối làm việc gần mặt đất',
    accentColor: '#4f46e5',
  },
  VE368: {
    svg: sceneSvg(
      '#fef3c7',
      '#d97706',
      `<!-- Slanted wooden lectern holding open script pages -->
       <rect x="122" y="148" width="76" height="12" rx="4" fill="#78350f"/>
       <rect x="150" y="84" width="20" height="64" fill="#92400e"/>
       <polygon points="94,54 226,40 226,88 94,96" fill="#b45309" stroke="#78350f" stroke-width="3"/>
       <polygon points="114,58 206,48 206,80 114,88" fill="#ffffff"/>
       <line x1="126" y1="68" x2="194" y2="62" stroke="#64748b" stroke-width="3"/>
       <line x1="126" y1="78" x2="188" y2="72" stroke="#64748b" stroke-width="3"/>`
    ),
    memoryHookVi: 'Giá mặt nghiêng đặt trang tài liệu diễn văn cho diễn giả -> "lectern" (bục đặt tài liệu)!',
    visualCue: 'Bục nghiêng đặt tài liệu thuyết trình',
    accentColor: '#b45309',
  },
  VE369: {
    svg: sceneSvg(
      '#f1f5f9',
      '#0284c7',
      `<!-- Container with lifted lid hovering above -->
       <rect x="96" y="88" width="128" height="66" rx="10" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>
       <!-- Lifted lid -->
       <rect x="86" y="42" width="148" height="18" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
       <rect x="142" y="28" width="36" height="14" rx="5" fill="#d97706"/>
       <path d="M160 66 L160 82" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
       <polygon points="154,78 166,78 160,86" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Chiếc nắp màu cam đang đậy lên miệng hộp -> "lid" (nắp đậy hộp/nồi/cốc)!',
    visualCue: 'Nắp đậy khớp lên miệng hộp/nồi',
    accentColor: '#0284c7',
  },
  VE370: {
    svg: sceneSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Winding S-curve maneuvering path around obstacles -->
       <circle cx="116" cy="64" r="18" fill="#ef4444"/>
       <circle cx="204" cy="116" r="18" fill="#ef4444"/>
       <path d="M44 134 C86 134 94 114 140 94 C186 74 202 52 256 52" fill="none" stroke="#0891b2" stroke-width="7" stroke-dasharray="12 7" stroke-linecap="round"/>
       <polygon points="252,42 274,52 252,62" fill="#0891b2"/>`
    ),
    memoryHookVi: 'Lách khéo léo theo đường cong chữ S né chướng ngại vật -> "maneuver" (điều khiển khéo léo)!',
    visualCue: 'Điều khiển lách khéo qua chướng ngại',
    accentColor: '#0891b2',
  },
  VE371: {
    svg: sceneSvg(
      '#e0f2fe',
      '#38bdf8',
      `<!-- Mop & water bucket cleaning glossy floor -->
       <ellipse cx="160" cy="150" rx="92" ry="14" fill="#7dd3fc" opacity="0.65"/>
       <line x1="176" y1="22" x2="122" y2="122" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>
       <ellipse cx="118" cy="136" rx="34" ry="14" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
       <polygon points="204,96 254,96 246,148 212,148" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
       <path d="M206 96 Q229 72 252 96" fill="none" stroke="#475569" stroke-width="3.5"/>`
    ),
    memoryHookVi: 'Cây lau bông trắng cùng xô nước đỏ lau bóng nền nhà -> "mop" (cây lau sàn)!',
    visualCue: 'Cây lau sàn nhà cùng xô nước',
    accentColor: '#0284c7',
  },
  VE372: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Flat screen TV mounted securely onto wall brackets -->
       <rect x="34" y="22" width="252" height="136" rx="6" fill="#e2e8f0"/>
       <rect x="76" y="42" width="168" height="96" rx="6" fill="#0f172a" stroke="#475569" stroke-width="4"/>
       <rect x="86" y="52" width="148" height="76" rx="3" fill="#38bdf8" opacity="0.35"/>
       <!-- Corner mounting bolts -->
       <circle cx="88" cy="54" r="5" fill="#facc15"/><circle cx="232" cy="54" r="5" fill="#facc15"/>
       <circle cx="88" cy="126" r="5" fill="#facc15"/><circle cx="232" cy="126" r="5" fill="#facc15"/>`
    ),
    memoryHookVi: 'Màn hình bắt vít gắn cố định chắc chắn lên tường -> "mount" (gắn cố định lên tường/giá)!',
    visualCue: 'Gắn cố định màn hình lên tường',
    accentColor: '#4f46e5',
  },
  VE373: {
    svg: sceneSvg(
      '#fdf2f8',
      '#f43f5e',
      `<!-- Dinner plate with folded triangular cloth napkin -->
       <circle cx="132" cy="94" r="52" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
       <circle cx="132" cy="94" r="34" fill="none" stroke="#cbd5e1" stroke-width="2"/>
       <polygon points="194,48 264,136 194,136" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/>
       <polygon points="194,48 232,136 194,136" fill="#fb7185"/>`
    ),
    memoryHookVi: 'Chiếc khăn vải gấp tam giác đặt gọn cạnh đĩa ăn -> "napkin" (khăn ăn)!',
    visualCue: 'Khăn ăn gấp gọn cạnh đĩa trên bàn',
    accentColor: '#e11d48',
  },
  VE374: {
    svg: sceneSvg(
      '#fef3c7',
      '#d97706',
      `<!-- Tilted pitcher pouring liquid stream into glass -->
       <g transform="rotate(-32 118 60)">
         <rect x="78" y="34" width="66" height="54" rx="8" fill="#475569"/>
         <path d="M78 46 C58 46 58 76 78 76" fill="none" stroke="#475569" stroke-width="6"/>
       </g>
       <path d="M152 66 Q178 88 182 128" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
       <polygon points="156,112 212,112 204,156 164,156" fill="#fef3c7" stroke="#475569" stroke-width="3"/>
       <polygon points="160,130 208,130 204,156 164,156" fill="#92400e"/>`
    ),
    memoryHookVi: 'Nghiêng bình rót dòng cà phê nâu chảy vào cốc -> "pour" (rót chất lỏng)!',
    visualCue: 'Nghiêng bình rót nước vào cốc',
    accentColor: '#b45309',
  },
  VE375: {
    svg: sceneSvg(
      '#fff7ed',
      '#ea580c',
      `<!-- Garden rake gathering fallen leaves -->
       <line x1="224" y1="24" x2="128" y2="112" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
       <line x1="92" y1="98" x2="164" y2="130" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
       <g stroke="#334155" stroke-width="4" stroke-linecap="round">
         <line x1="98" y1="102" x2="84" y2="134"/><line x1="116" y1="110" x2="102" y2="142"/>
         <line x1="134" y1="118" x2="120" y2="150"/><line x1="152" y1="126" x2="138" y2="158"/>
       </g>
       <ellipse cx="76" cy="148" rx="14" ry="7" fill="#ea580c"/>
       <ellipse cx="102" cy="156" rx="12" ry="6" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Cái cào răng sắt gom lá khô ngoài sân -> "rake" (cào lá / cái cào)!',
    visualCue: 'Cái cào răng sắt gom lá khô',
    accentColor: '#ea580c',
  },
  VE376: {
    svg: sceneSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Scrub brush + soap bubbles on surface -->
       <rect x="44" y="132" width="232" height="22" rx="6" fill="#cbd5e1"/>
       <rect x="108" y="84" width="104" height="26" rx="10" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
       <rect x="114" y="110" width="92" height="22" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
       <circle cx="88" cy="78" r="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
       <circle cx="228" cy="74" r="16" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
       <circle cx="206" cy="54" r="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>`
    ),
    memoryHookVi: 'Bàn chải chà mạnh tạo bọt xà phòng làm sạch bề mặt -> "scrub" (chà rửa mạnh)!',
    visualCue: 'Bàn chải chà mạnh tạo bọt xà phòng',
    accentColor: '#0891b2',
  },
  VE377: {
    svg: sceneSvg(
      '#f1f5f9',
      '#475569',
      `<!-- Multi-tier industrial/storage shelving unit -->
       <rect x="64" y="24" width="10" height="136" fill="#334155"/>
       <rect x="246" y="24" width="10" height="136" fill="#334155"/>
       <rect x="64" y="44" width="192" height="8" fill="#475569"/>
       <rect x="64" y="86" width="192" height="8" fill="#475569"/>
       <rect x="64" y="128" width="192" height="8" fill="#475569"/>
       <rect x="86" y="26" width="44" height="18" rx="3" fill="#3b82f6"/>
       <rect x="144" y="26" width="44" height="18" rx="3" fill="#f59e0b"/>
       <rect x="88" y="60" width="52" height="26" rx="3" fill="#10b981"/>
       <rect x="156" y="62" width="66" height="24" rx="3" fill="#8b5cf6"/>
       <rect x="102" y="102" width="96" height="26" rx="3" fill="#ef4444"/>`
    ),
    memoryHookVi: 'Hệ thống kệ khung thép nhiều tầng chứa đồ -> "shelving" (hệ thống kệ chứa đồ)!',
    visualCue: 'Hệ thống kệ nhiều tầng xếp đồ',
    accentColor: '#475569',
  },
  VE378: {
    svg: sceneSvg(
      '#f8fafc',
      '#64748b',
      `<!-- Elevated concrete sidewalk beside road with walking pedestrian -->
       <polygon points="0,104 320,104 320,180 0,180" fill="#334155"/>
       <polygon points="0,68 320,68 320,118 0,118" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
       <line x1="80" y1="68" x2="64" y2="118" stroke="#94a3b8" stroke-width="2"/>
       <line x1="160" y1="68" x2="160" y2="118" stroke="#94a3b8" stroke-width="2"/>
       <line x1="240" y1="68" x2="256" y2="118" stroke="#94a3b8" stroke-width="2"/>
       <circle cx="136" cy="36" r="11" fill="#fed7aa"/>
       <rect x="128" y="48" width="16" height="26" rx="4" fill="#3b82f6"/>
       <line x1="132" y1="74" x2="124" y2="96" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
       <line x1="140" y1="74" x2="148" y2="96" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Người đi bộ bước đi trên phần vỉa hè cao cạnh lòng đường -> "sidewalk" (vỉa hè)!',
    visualCue: 'Vỉa hè lát gạch dành cho người đi bộ',
    accentColor: '#475569',
  },
  VE379: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Directional signpost with left and right arrow boards -->
       <rect x="154" y="24" width="12" height="140" rx="4" fill="#475569"/>
       <polygon points="154,42 254,42 272,56 254,70 154,70" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <polygon points="166,82 66,82 48,96 66,110 166,110" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
       <line x1="172" y1="56" x2="240" y2="56" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
       <line x1="82" y1="96" x2="148" y2="96" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Cột gắn các mũi tên biển báo chỉ dẫn các hướng -> "signpost" (cột biển chỉ dẫn)!',
    visualCue: 'Cột biển mũi tên chỉ dẫn đường',
    accentColor: '#059669',
  },
  VE380: {
    svg: sceneSvg(
      '#f1f5f9',
      '#475569',
      `<!-- Enclosed building stairwell with landing & green exit sign -->
       <rect x="52" y="22" width="216" height="140" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
       <rect x="132" y="34" width="56" height="20" rx="4" fill="#16a34a"/>
       <polyline points="72,148 112,148 112,130 144,130 144,112 176,112 176,94 208,94 208,76 248,76" fill="none" stroke="#334155" stroke-width="6"/>
       <line x1="72" y1="120" x2="212" y2="52" stroke="#0284c7" stroke-width="5"/>`
    ),
    memoryHookVi: 'Khu vực cầu thang bộ trong tòa nhà có biển lối thoát hiểm -> "stairwell" (khu cầu thang bộ)!',
    visualCue: 'Cầu thang bộ bên trong tòa nhà',
    accentColor: '#475569',
  },
  VE381: {
    svg: sceneSvg(
      '#fef3c7',
      '#f59e0b',
      `<!-- High bar/workshop backless stool -->
       <ellipse cx="160" cy="56" rx="48" ry="14" fill="#d97706" stroke="#78350f" stroke-width="3"/>
       <line x1="126" y1="68" x2="108" y2="156" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
       <line x1="194" y1="68" x2="212" y2="156" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
       <line x1="160" y1="70" x2="160" y2="152" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
       <ellipse cx="160" cy="122" rx="42" ry="7" fill="none" stroke="#64748b" stroke-width="4"/>`
    ),
    memoryHookVi: 'Ghế đẩu chân cao không có lưng tựa hay đặt ở quầy bar/xưởng -> "stool" (ghế đẩu)!',
    visualCue: 'Ghế đẩu cao không lưng tựa',
    accentColor: '#d97706',
  },
  VE382: {
    svg: sceneSvg(
      '#fdf2f8',
      '#ec4899',
      `<!-- Dining table draped in elegant patterned tablecloth -->
       <line x1="86" y1="118" x2="86" y2="156" stroke="#78350f" stroke-width="7"/>
       <line x1="234" y1="118" x2="234" y2="156" stroke="#78350f" stroke-width="7"/>
       <path d="M56 76 L264 76 L264 128 Q238 118 212 128 Q186 138 160 128 Q134 118 108 128 Q82 138 56 128 Z" fill="#ffffff" stroke="#ec4899" stroke-width="3.5"/>
       <ellipse cx="160" cy="76" rx="104" ry="16" fill="#fce7f3" stroke="#ec4899" stroke-width="3"/>`
    ),
    memoryHookVi: 'Tấm khăn vải rủ mềm phủ trùm mặt bàn ăn -> "tablecloth" (khăn trải bàn)!',
    visualCue: 'Khăn vải phủ rủ mặt bàn ăn',
    accentColor: '#db2777',
  },
  VE383: {
    svg: sceneSvg(
      '#eff6ff',
      '#3b82f6',
      `<!-- Serving tray holding cup and plate -->
       <polygon points="48,118 272,118 256,138 64,138" fill="#334155" stroke="#0f172a" stroke-width="3"/>
       <rect x="38" y="110" width="244" height="10" rx="5" fill="#64748b"/>
       <rect x="92" y="64" width="44" height="46" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
       <ellipse cx="196" cy="96" rx="40" ry="14" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Chiếc khay phẳng bưng tách nước và đĩa đồ ăn -> "tray" (khay bưng đồ / khay giấy)!',
    visualCue: 'Khay phẳng bưng tách và đĩa ăn',
    accentColor: '#2563eb',
  },
  VE384: {
    svg: sceneSvg(
      '#fdf2f8',
      '#a855f7',
      `<!-- Ceramic flower vase with blooming flowers -->
       <line x1="160" y1="86" x2="142" y2="44" stroke="#16a34a" stroke-width="4"/>
       <line x1="160" y1="86" x2="164" y2="34" stroke="#16a34a" stroke-width="4"/>
       <line x1="160" y1="86" x2="182" y2="48" stroke="#16a34a" stroke-width="4"/>
       <circle cx="142" cy="42" r="11" fill="#f43f5e"/>
       <circle cx="164" cy="34" r="12" fill="#facc15"/>
       <circle cx="182" cy="48" r="11" fill="#a855f7"/>
       <path d="M138 82 L182 82 L176 100 C200 116 198 148 176 156 L144 156 C122 148 120 116 144 100 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>`
    ),
    memoryHookVi: 'Bình gốm xanh cắm bó hoa rực rỡ trên bàn -> "vase" (lọ / bình cắm hoa)!',
    visualCue: 'Bình gốm cắm hoa nở rực rỡ',
    accentColor: '#9333ea',
  },
  VE385: {
    svg: sceneSvg(
      '#fefce8',
      '#84cc16',
      `<!-- High-visibility reflective safety vest -->
       <path d="M112 36 L140 36 L160 66 L180 36 L208 36 L222 72 L206 84 L206 152 L114 152 L114 84 L98 72 Z" fill="#a3e635" stroke="#4d7c0f" stroke-width="3.5"/>
       <rect x="114" y="102" width="92" height="12" fill="#e2e8f0"/>
       <rect x="114" y="124" width="92" height="12" fill="#e2e8f0"/>
       <line x1="160" y1="66" x2="160" y2="152" stroke="#4d7c0f" stroke-width="3"/>`
    ),
    memoryHookVi: 'Áo ghi-lê màu xanh chuối có 2 dải phản quang bạc -> "vest" (áo ghi-lê bảo hộ)!',
    visualCue: 'Áo ghi-lê phản quang bảo hộ',
    accentColor: '#65a30d',
  },
  VE386: {
    svg: sceneSvg(
      '#ecfeff',
      '#06b6d4',
      `<!-- Cloth wiping a glossy table/glass surface with sparkles -->
       <rect x="44" y="114" width="232" height="24" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
       <path d="M118 82 Q156 68 192 86 L186 114 L112 114 Z" fill="#f472b6" stroke="#be185d" stroke-width="3"/>
       <path d="M74 96 L104 96" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
       <path d="M214 96 L246 96" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
       <path d="M234 52 L240 66 L254 72 L240 78 L234 92 L228 78 L214 72 L228 66 Z" fill="#facc15"/>`
    ),
    memoryHookVi: 'Chiếc khăn lau qua lại làm bề mặt kính sáng bóng -> "wipe" (lau sạch bằng khăn)!',
    visualCue: 'Lau sạch bề mặt sáng bóng bằng khăn',
    accentColor: '#0891b2',
  },
  VE387: {
    svg: sceneSvg(
      '#f1f5f9',
      '#0ea5e9',
      `<!-- Checkered ceramic floor tiles -->
       <rect x="64" y="28" width="192" height="128" rx="6" fill="#ffffff" stroke="#334155" stroke-width="3"/>
       <rect x="64" y="28" width="48" height="42" fill="#38bdf8"/><rect x="160" y="28" width="48" height="42" fill="#38bdf8"/>
       <rect x="112" y="70" width="48" height="42" fill="#38bdf8"/><rect x="208" y="70" width="48" height="42" fill="#38bdf8"/>
       <rect x="64" y="112" width="48" height="44" fill="#38bdf8"/><rect x="160" y="112" width="48" height="44" fill="#38bdf8"/>`
    ),
    memoryHookVi: 'Các viên gạch men vuông lát xen kẽ đều tăm tắp -> "tile" (gạch lát sàn / ngói)!',
    visualCue: 'Các viên gạch men vuông lát sàn',
    accentColor: '#0284c7',
  },
  VE388: {
    svg: sceneSvg(
      '#fef3c7',
      '#f59e0b',
      `<!-- Neatly stacked tower of books/boxes -->
       <rect x="86" y="128" width="148" height="24" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>
       <rect x="94" y="102" width="132" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
       <rect x="90" y="76" width="140" height="24" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
       <rect x="102" y="50" width="116" height="24" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>`
    ),
    memoryHookVi: 'Bốn cuốn sách/hộp xếp chồng gọn gàng từ dưới lên trên -> "stack" (chồng / xếp chồng)!',
    visualCue: 'Chồng sách/hộp xếp ngay ngắn lên nhau',
    accentColor: '#d97706',
  },
  VE389: {
    svg: sceneSvg(
      '#fef2f2',
      '#ef4444',
      `<!-- Unattended suitcase alone with warning badge -->
       <rect x="116" y="76" width="88" height="72" rx="10" fill="#6366f1" stroke="#312e81" stroke-width="3"/>
       <path d="M142 76 L142 58 L178 58 L178 76" fill="none" stroke="#312e81" stroke-width="6"/>
       <circle cx="232" cy="54" r="22" fill="#fee2e2" stroke="#ef4444" stroke-width="3"/>
       <text x="232" y="62" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#dc2626">!</text>
       <circle cx="84" cy="56" r="14" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 3"/>`
    ),
    memoryHookVi: 'Chiếc vali đặt trơ trọi một mình kèm dấu chấm than cảnh báo -> "unattended" (không người trông coi)!',
    visualCue: 'Vali bỏ trống không có người trông coi',
    accentColor: '#dc2626',
  },
  VE390: {
    svg: sceneSvg(
      '#fff7ed',
      '#f97316',
      `<!-- Hand firmly wielding a wrench tool with action arcs -->
       <path d="M84 128 L176 62" stroke="#475569" stroke-width="14" stroke-linecap="round"/>
       <circle cx="190" cy="54" r="22" fill="#64748b"/>
       <polygon points="184,42 214,34 206,62" fill="#fff7ed"/>
       <rect x="66" y="106" width="44" height="36" rx="12" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>
       <path d="M218 46 Q238 66 226 92" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>`
    ),
    memoryHookVi: 'Bàn tay cầm chắc và vung dụng cụ cờ lê làm việc -> "wield" (cầm sử dụng dụng cụ/quyền lực)!',
    visualCue: 'Cầm chắc dụng cụ thao tác làm việc',
    accentColor: '#ea580c',
  },
  VE443: {
    svg: sceneSvg(
      '#eef2ff',
      '#6366f1',
      `<!-- Two objects placed directly beside each other -->
       <rect x="62" y="58" width="76" height="76" rx="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
       <rect x="182" y="58" width="76" height="76" rx="14" fill="#10b981" stroke="#047857" stroke-width="3"/>
       <line x1="146" y1="96" x2="174" y2="96" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
       <polygon points="150,88 140,96 150,104" fill="#f59e0b"/>
       <polygon points="170,88 180,96 170,104" fill="#f59e0b"/>`
    ),
    memoryHookVi: 'Hai khối đặt sát ngay kế bên nhau -> "beside" (ở ngay bên cạnh, khác với besides = ngoài ra)!',
    visualCue: 'Hai vật đặt sát ngay bên cạnh nhau',
    accentColor: '#4f46e5',
  },
  VE476: {
    svg: sceneSvg(
      '#ecfdf5',
      '#10b981',
      `<!-- Booth/equipment setup with wrench & check badge -->
       <rect x="64" y="52" width="192" height="24" rx="5" fill="#4f46e5"/>
       <line x1="78" y1="76" x2="78" y2="152" stroke="#334155" stroke-width="6"/>
       <line x1="242" y1="76" x2="242" y2="152" stroke="#334155" stroke-width="6"/>
       <rect x="94" y="108" width="132" height="44" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
       <circle cx="246" cy="48" r="20" fill="#10b981"/>
       <path d="M236 48 l7 7 l14 -14" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
    memoryHookVi: 'Dựng khung gian hàng & lắp đặt sẵn sàng đón khách -> "set up" (thiết lập / dựng lên)!',
    visualCue: 'Dựng gian hàng & lắp đặt sẵn sàng',
    accentColor: '#059669',
  },
};
