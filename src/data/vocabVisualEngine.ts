import type { VocabItem } from '../types/toeic';
import type { VocabVisual } from './vocabVisuals';

interface Palette {
  bg: string;
  blob: string;
  primary: string;
  secondary: string;
  dark: string;
  soft: string;
}

const PALETTES: Record<string, Palette[]> = {
  finance: [
    { bg: '#ecfdf5', blob: '#34d399', primary: '#059669', secondary: '#f59e0b', dark: '#064e3b', soft: '#d1fae5' },
    { bg: '#fefce8', blob: '#facc15', primary: '#ca8a04', secondary: '#10b981', dark: '#713f12', soft: '#fef08a' },
    { bg: '#f0fdf4', blob: '#22c55e', primary: '#15803d', secondary: '#0ea5e9', dark: '#14532d', soft: '#dcfce7' },
  ],
  alert: [
    { bg: '#fef2f2', blob: '#f87171', primary: '#dc2626', secondary: '#f97316', dark: '#7f1d1d', soft: '#fee2e2' },
    { bg: '#fff7ed', blob: '#fb923c', primary: '#ea580c', secondary: '#ef4444', dark: '#7c2d12', soft: '#ffedd5' },
    { bg: '#fdf2f8', blob: '#f472b6', primary: '#e11d48', secondary: '#f59e0b', dark: '#881337', soft: '#fce7f3' },
  ],
  logistics: [
    { bg: '#fff7ed', blob: '#fb923c', primary: '#d97706', secondary: '#2563eb', dark: '#78350f', soft: '#fef3c7' },
    { bg: '#e0f2fe', blob: '#38bdf8', primary: '#0284c7', secondary: '#f59e0b', dark: '#0c4a6e', soft: '#bae6fd' },
    { bg: '#fef3c7', blob: '#f59e0b', primary: '#b45309', secondary: '#0d9488', dark: '#78350f', soft: '#fde68a' },
  ],
  hr: [
    { bg: '#eef2ff', blob: '#818cf8', primary: '#4f46e5', secondary: '#ec4899', dark: '#312e81', soft: '#e0e7ff' },
    { bg: '#f5f3ff', blob: '#a78bfa', primary: '#7c3aed', secondary: '#0ea5e9', dark: '#4c1d95', soft: '#ede9fe' },
    { bg: '#eff6ff', blob: '#60a5fa', primary: '#2563eb', secondary: '#10b981', dark: '#1e3a8a', soft: '#dbeafe' },
  ],
  legal: [
    { bg: '#f1f5f9', blob: '#94a3b8', primary: '#334155', secondary: '#d97706', dark: '#0f172a', soft: '#e2e8f0' },
    { bg: '#eef2ff', blob: '#6366f1', primary: '#3730a3', secondary: '#f59e0b', dark: '#1e1b4b', soft: '#c7d2fe' },
    { bg: '#fafaf9', blob: '#a8a29e', primary: '#44403c', secondary: '#b45309', dark: '#1c1917', soft: '#e7e5e4' },
  ],
  marketing: [
    { bg: '#fdf2f8', blob: '#f472b6', primary: '#db2777', secondary: '#f59e0b', dark: '#831843', soft: '#fce7f3' },
    { bg: '#faf5ff', blob: '#c084fc', primary: '#9333ea', secondary: '#f97316', dark: '#581c87', soft: '#f3e8ff' },
    { bg: '#fff1f2', blob: '#fb7185', primary: '#e11d48', secondary: '#6366f1', dark: '#881337', soft: '#ffe4e6' },
  ],
  tech: [
    { bg: '#ecfeff', blob: '#22d3ee', primary: '#0891b2', secondary: '#6366f1', dark: '#164e63', soft: '#cffafe' },
    { bg: '#eff6ff', blob: '#38bdf8', primary: '#0284c7', secondary: '#10b981', dark: '#0c4a6e', soft: '#bae6fd' },
    { bg: '#eef2ff', blob: '#818cf8', primary: '#4338ca', secondary: '#06b6d4', dark: '#1e1b4b', soft: '#e0e7ff' },
  ],
  travel: [
    { bg: '#e0f2fe', blob: '#38bdf8', primary: '#0284c7', secondary: '#f97316', dark: '#075985', soft: '#bae6fd' },
    { bg: '#f0fdfa', blob: '#2dd4bf', primary: '#0d9488', secondary: '#f59e0b', dark: '#134e4a', soft: '#ccfbf1' },
    { bg: '#fefce8', blob: '#fbbf24', primary: '#0369a1', secondary: '#ea580c', dark: '#0c4a6e', soft: '#fef08a' },
  ],
  time: [
    { bg: '#fffbeb', blob: '#fbbf24', primary: '#d97706', secondary: '#4f46e5', dark: '#78350f', soft: '#fef3c7' },
    { bg: '#eef2ff', blob: '#818cf8', primary: '#4f46e5', secondary: '#f59e0b', dark: '#312e81', soft: '#e0e7ff' },
    { bg: '#ecfeff', blob: '#22d3ee', primary: '#0891b2', secondary: '#ea580c', dark: '#164e63', soft: '#cffafe' },
  ],
  logic: [
    { bg: '#f5f3ff', blob: '#a78bfa', primary: '#7c3aed', secondary: '#10b981', dark: '#4c1d95', soft: '#ede9fe' },
    { bg: '#ecfdf5', blob: '#34d399', primary: '#059669', secondary: '#6366f1', dark: '#064e3b', soft: '#d1fae5' },
    { bg: '#eff6ff', blob: '#60a5fa', primary: '#2563eb', secondary: '#f59e0b', dark: '#1e3a8a', soft: '#dbeafe' },
  ],
  general: [
    { bg: '#eef2ff', blob: '#818cf8', primary: '#4f46e5', secondary: '#10b981', dark: '#1e1b4b', soft: '#e0e7ff' },
    { bg: '#ecfdf5', blob: '#34d399', primary: '#059669', secondary: '#f59e0b', dark: '#064e3b', soft: '#d1fae5' },
    { bg: '#e0f2fe', blob: '#38bdf8', primary: '#0284c7', secondary: '#ec4899', dark: '#0c4a6e', soft: '#bae6fd' },
    { bg: '#fdf2f8', blob: '#f472b6', primary: '#db2777', secondary: '#6366f1', dark: '#831843', soft: '#fce7f3' },
  ],
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function backdropDecor(p: Palette, variant: number): string {
  const v = variant % 4;
  if (v === 0) {
    return `<circle cx="42" cy="30" r="54" fill="${p.blob}" opacity="0.22"/><circle cx="286" cy="154" r="62" fill="${p.blob}" opacity="0.18"/>`;
  }
  if (v === 1) {
    return `<circle cx="278" cy="32" r="50" fill="${p.blob}" opacity="0.22"/><circle cx="38" cy="152" r="56" fill="${p.blob}" opacity="0.18"/>`;
  }
  if (v === 2) {
    return `<path d="M0 132 Q80 108 160 132 T320 124 L320 180 L0 180 Z" fill="${p.blob}" opacity="0.16"/><circle cx="52" cy="36" r="42" fill="${p.blob}" opacity="0.20"/>`;
  }
  return `<rect x="-24" y="-24" width="120" height="120" rx="28" fill="${p.blob}" opacity="0.16" transform="rotate(18 36 36)"/><circle cx="274" cy="144" r="56" fill="${p.blob}" opacity="0.20"/>`;
}

function cornerBadge(kind: 'trap' | 'p2' | 'money' | 'time' | 'none', p: Palette): string {
  if (kind === 'trap') {
    return `<rect x="242" y="14" width="64" height="26" rx="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="274" y="32" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="#b45309">A ≠ B</text>`;
  }
  if (kind === 'p2') {
    return `<rect x="252" y="14" width="54" height="26" rx="13" fill="${p.soft}" stroke="${p.primary}" stroke-width="2"/><text x="279" y="32" text-anchor="middle" font-size="13" font-weight="bold" font-family="sans-serif" fill="${p.dark}">? ➔ !</text>`;
  }
  if (kind === 'money') {
    return `<circle cx="286" cy="30" r="15" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/><text x="286" y="36" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#854d0e">$</text>`;
  }
  if (kind === 'time') {
    return `<circle cx="286" cy="30" r="15" fill="#ffffff" stroke="${p.primary}" stroke-width="2.5"/><line x1="286" y1="30" x2="286" y2="21" stroke="${p.primary}" stroke-width="2.5" stroke-linecap="round"/><line x1="286" y1="30" x2="293" y2="33" stroke="${p.secondary}" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  return '';
}

interface MotifSpec {
  id: string;
  paletteGroup: keyof typeof PALETTES;
  cueVi: string;
  render: (p: Palette) => string;
}

const MOTIFS: Record<string, MotifSpec> = {
  coins_grow: {
    id: 'coins_grow',
    paletteGroup: 'finance',
    cueVi: 'Đồng tiền tích lũy tăng trưởng dần',
    render: (p) => `
      <ellipse cx="96" cy="144" rx="28" ry="9" fill="#d97706"/>
      <rect x="68" y="122" width="56" height="22" fill="#f59e0b"/>
      <ellipse cx="96" cy="122" rx="28" ry="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="160" cy="144" rx="28" ry="9" fill="#d97706"/>
      <rect x="132" y="96" width="56" height="48" fill="#f59e0b"/>
      <ellipse cx="160" cy="96" rx="28" ry="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="224" cy="144" rx="28" ry="9" fill="#d97706"/>
      <rect x="196" y="68" width="56" height="76" fill="#f59e0b"/>
      <ellipse cx="224" cy="68" rx="28" ry="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>
      <path d="M74 92 L152 60 L218 32" fill="none" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="208,24 232,26 220,44" fill="${p.primary}"/>`,
  },
  debt_crash: {
    id: 'debt_crash',
    paletteGroup: 'alert',
    cueVi: 'Biểu đồ sụt giảm / khoản nợ quá hạn',
    render: (p) => `
      <rect x="64" y="46" width="32" height="96" rx="5" fill="#cbd5e1"/>
      <rect x="112" y="72" width="32" height="70" rx="5" fill="#94a3b8"/>
      <rect x="160" y="98" width="32" height="44" rx="5" fill="#f87171"/>
      <rect x="208" y="118" width="32" height="24" rx="5" fill="${p.primary}"/>
      <path d="M68 40 L144 74 L232 114" fill="none" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="228,100 246,120 220,122" fill="${p.primary}"/>
      <circle cx="240" cy="54" r="22" fill="#fee2e2" stroke="${p.primary}" stroke-width="3"/>
      <text x="240" y="61" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="${p.primary}">-$</text>`,
  },
  invoice_ledger: {
    id: 'invoice_ledger',
    paletteGroup: 'finance',
    cueVi: 'Chứng từ kế toán, hóa đơn & máy tính',
    render: (p) => `
      <rect x="68" y="28" width="114" height="126" rx="8" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <rect x="84" y="42" width="82" height="14" rx="4" fill="${p.soft}"/>
      <line x1="84" y1="72" x2="148" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="84" y1="90" x2="162" y2="90" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="84" y1="108" x2="142" y2="108" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="84" y1="128" x2="162" y2="128" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>
      <rect x="196" y="54" width="66" height="96" rx="10" fill="${p.dark}"/>
      <rect x="206" y="64" width="46" height="22" rx="4" fill="#a7f3d0"/>
      <rect x="208" y="96" width="12" height="10" rx="2" fill="#e2e8f0"/><rect x="224" y="96" width="12" height="10" rx="2" fill="#e2e8f0"/><rect x="240" y="96" width="12" height="10" rx="2" fill="#f59e0b"/>
      <rect x="208" y="112" width="12" height="10" rx="2" fill="#e2e8f0"/><rect x="224" y="112" width="12" height="10" rx="2" fill="#e2e8f0"/><rect x="240" y="112" width="12" height="24" rx="2" fill="${p.primary}"/>
      <rect x="208" y="128" width="28" height="10" rx="2" fill="#e2e8f0"/>`,
  },
  audit_glass: {
    id: 'audit_glass',
    paletteGroup: 'finance',
    cueVi: 'Kính lúp kiểm toán & thẩm định số liệu',
    render: (p) => `
      <rect x="64" y="34" width="136" height="114" rx="10" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <rect x="82" y="96" width="20" height="36" rx="3" fill="${p.soft}"/>
      <rect x="110" y="76" width="20" height="56" rx="3" fill="${p.primary}"/>
      <rect x="138" y="58" width="20" height="74" rx="3" fill="${p.secondary}"/>
      <circle cx="198" cy="84" r="36" fill="#e0f2fe" opacity="0.88" stroke="${p.dark}" stroke-width="7"/>
      <line x1="224" y1="110" x2="258" y2="146" stroke="${p.dark}" stroke-width="11" stroke-linecap="round"/>
      <path d="M184 84 l9 9 l18 -19" fill="none" stroke="${p.primary}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  bank_vault: {
    id: 'bank_vault',
    paletteGroup: 'finance',
    cueVi: 'Ngân hàng, nguồn vốn & tín dụng',
    render: (p) => `
      <polygon points="64,68 160,26 256,68" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <rect x="74" y="68" width="172" height="10" fill="${p.dark}"/>
      <rect x="86" y="78" width="20" height="58" fill="#ffffff" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="128" y="78" width="20" height="58" fill="#ffffff" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="172" y="78" width="20" height="58" fill="#ffffff" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="214" y="78" width="20" height="58" fill="#ffffff" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="64" y="136" width="192" height="18" rx="4" fill="${p.dark}"/>
      <circle cx="160" cy="50" r="11" fill="#fde047"/>`,
  },
  delivery_truck: {
    id: 'delivery_truck',
    paletteGroup: 'logistics',
    cueVi: 'Xe vận chuyển giao nhận hàng hóa',
    render: (p) => `
      <line x1="28" y1="148" x2="292" y2="148" stroke="#64748b" stroke-width="4" stroke-dasharray="10 6"/>
      <rect x="58" y="54" width="132" height="76" rx="8" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M190 74 L236 74 L258 100 L258 130 L190 130 Z" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <polygon points="198,82 230,82 246,100 198,100" fill="#e0f2fe"/>
      <circle cx="102" cy="134" r="18" fill="#1e293b" stroke="#e2e8f0" stroke-width="4"/>
      <circle cx="226" cy="134" r="18" fill="#1e293b" stroke="#e2e8f0" stroke-width="4"/>
      <rect x="86" y="76" width="42" height="32" rx="4" fill="#fef3c7"/>
      <line x1="107" y1="76" x2="107" y2="90" stroke="${p.primary}" stroke-width="5"/>`,
  },
  warehouse_boxes: {
    id: 'warehouse_boxes',
    paletteGroup: 'logistics',
    cueVi: 'Kho bãi, hàng tồn kho & cung ứng',
    render: (p) => `
      <polygon points="44,72 160,24 276,72" fill="${p.dark}"/>
      <rect x="56" y="72" width="208" height="84" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <rect x="82" y="110" width="48" height="44" rx="4" fill="${p.primary}" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="136" y="110" width="48" height="44" rx="4" fill="${p.secondary}" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="190" y="110" width="48" height="44" rx="4" fill="${p.primary}" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="108" y="76" width="48" height="34" rx="4" fill="#f59e0b" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="164" y="76" width="48" height="34" rx="4" fill="#10b981" stroke="${p.dark}" stroke-width="2.5"/>`,
  },
  factory_gears: {
    id: 'factory_gears',
    paletteGroup: 'logistics',
    cueVi: 'Sản xuất, máy móc & vận hành kỹ thuật',
    render: (p) => `
      <circle cx="122" cy="96" r="40" fill="${p.primary}" stroke="${p.dark}" stroke-width="4" stroke-dasharray="14 8"/>
      <circle cx="122" cy="96" r="28" fill="${p.primary}"/>
      <circle cx="122" cy="96" r="12" fill="${p.bg}"/>
      <circle cx="204" cy="72" r="28" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3.5" stroke-dasharray="10 6"/>
      <circle cx="204" cy="72" r="19" fill="${p.secondary}"/>
      <circle cx="204" cy="72" r="8" fill="${p.bg}"/>
      <circle cx="212" cy="132" r="20" fill="#10b981" stroke="${p.dark}" stroke-width="3"/>
      <circle cx="212" cy="132" r="7" fill="${p.bg}"/>`,
  },
  bottleneck_flow: {
    id: 'bottleneck_flow',
    paletteGroup: 'alert',
    cueVi: 'Điểm nghẽn / gián đoạn tiến độ',
    render: (p) => `
      <polygon points="88,30 232,30 176,88 232,150 88,150 144,88" fill="#ffffff" stroke="${p.dark}" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="108,42 212,42 166,84 154,84" fill="${p.secondary}"/>
      <polygon points="134,142 186,142 160,114" fill="${p.primary}"/>
      <line x1="160" y1="88" x2="160" y2="112" stroke="${p.primary}" stroke-width="4" stroke-dasharray="4 4"/>
      <rect x="76" y="24" width="168" height="10" rx="5" fill="${p.dark}"/>
      <rect x="76" y="146" width="168" height="10" rx="5" fill="${p.dark}"/>`,
  },
  org_promotion: {
    id: 'org_promotion',
    paletteGroup: 'hr',
    cueVi: 'Cơ cấu tổ chức, thăng tiến & lãnh đạo',
    render: (p) => `
      <rect x="54" y="122" width="52" height="32" rx="6" fill="${p.soft}" stroke="${p.primary}" stroke-width="2.5"/>
      <rect x="128" y="92" width="52" height="62" rx="6" fill="${p.primary}" opacity="0.72"/>
      <rect x="202" y="56" width="56" height="98" rx="6" fill="${p.primary}" stroke="${p.dark}" stroke-width="2.5"/>
      <polygon points="230,24 236,36 250,37 239,46 242,58 230,51 218,58 221,46 210,37 224,36" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <path d="M74 102 L196 42" fill="none" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="188,36 206,37 196,52" fill="${p.secondary}"/>`,
  },
  resume_interview: {
    id: 'resume_interview',
    paletteGroup: 'hr',
    cueVi: 'Hồ sơ ứng viên, tuyển dụng & phỏng vấn',
    render: (p) => `
      <rect x="74" y="26" width="118" height="130" rx="10" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <circle cx="108" cy="60" r="16" fill="${p.primary}"/>
      <path d="M90 88 Q108 74 126 88" fill="${p.primary}"/>
      <line x1="136" y1="54" x2="176" y2="54" stroke="${p.dark}" stroke-width="5" stroke-linecap="round"/>
      <line x1="136" y1="70" x2="170" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="92" y1="106" x2="174" y2="106" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="92" y1="124" x2="162" y2="124" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="222" cy="112" r="28" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M208 112 l9 9 l18 -18" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  hr_benefits: {
    id: 'hr_benefits',
    paletteGroup: 'hr',
    cueVi: 'Phúc lợi nhân sự, lương thưởng & chế độ',
    render: (p) => `
      <rect x="64" y="44" width="192" height="104" rx="14" fill="#ffffff" stroke="${p.primary}" stroke-width="3.5"/>
      <rect x="64" y="44" width="192" height="32" rx="10" fill="${p.primary}"/>
      <circle cx="112" cy="110" r="24" fill="${p.soft}" stroke="${p.primary}" stroke-width="2.5"/>
      <circle cx="112" cy="102" r="8" fill="${p.primary}"/>
      <path d="M98 124 Q112 110 126 124" fill="${p.primary}"/>
      <line x1="150" y1="98" x2="232" y2="98" stroke="${p.dark}" stroke-width="5" stroke-linecap="round"/>
      <line x1="150" y1="116" x2="212" y2="116" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="236" cy="48" r="18" fill="#facc15" stroke="#b45309" stroke-width="2.5"/>
      <text x="236" y="54" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#713f12">+</text>`,
  },
  team_collab: {
    id: 'team_collab',
    paletteGroup: 'hr',
    cueVi: 'Phối hợp nhóm, đối tác & kết nối phòng ban',
    render: (p) => `
      <line x1="94" y1="98" x2="160" y2="56" stroke="${p.primary}" stroke-width="4" stroke-dasharray="6 4"/>
      <line x1="226" y1="98" x2="160" y2="56" stroke="${p.primary}" stroke-width="4" stroke-dasharray="6 4"/>
      <line x1="94" y1="98" x2="226" y2="98" stroke="${p.secondary}" stroke-width="4" stroke-dasharray="6 4"/>
      <circle cx="160" cy="54" r="22" fill="${p.primary}" stroke="#ffffff" stroke-width="3"/>
      <circle cx="160" cy="49" r="7" fill="#ffffff"/><path d="M148 66 Q160 56 172 66" fill="#ffffff"/>
      <circle cx="92" cy="112" r="22" fill="${p.secondary}" stroke="#ffffff" stroke-width="3"/>
      <circle cx="92" cy="107" r="7" fill="#ffffff"/><path d="M80 124 Q92 114 104 124" fill="#ffffff"/>
      <circle cx="228" cy="112" r="22" fill="#10b981" stroke="#ffffff" stroke-width="3"/>
      <circle cx="228" cy="107" r="7" fill="#ffffff"/><path d="M216 124 Q228 114 240 124" fill="#ffffff"/>`,
  },
  desk_memo: {
    id: 'desk_memo',
    paletteGroup: 'hr',
    cueVi: 'Thư tín, bản ghi nhớ & tài liệu nội bộ',
    render: (p) => `
      <rect x="64" y="42" width="144" height="106" rx="10" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <polygon points="64,46 136,96 208,46" fill="${p.soft}" stroke="${p.primary}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="172" y="76" width="84" height="76" rx="8" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <line x1="188" y1="98" x2="240" y2="98" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <line x1="188" y1="114" x2="232" y2="114" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <line x1="188" y1="130" x2="222" y2="130" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>`,
  },
  contract_seal: {
    id: 'contract_seal',
    paletteGroup: 'legal',
    cueVi: 'Hợp đồng ký kết & con dấu phê duyệt',
    render: (p) => `
      <rect x="74" y="24" width="136" height="132" rx="8" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <line x1="94" y1="48" x2="188" y2="48" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>
      <line x1="94" y1="68" x2="182" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="86" x2="174" y2="86" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M94 128 Q112 110 128 128 Q144 140 162 118" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="204" cy="118" r="24" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      <polygon points="192,138 204,164 216,138" fill="#dc2626"/>
      <circle cx="204" cy="118" r="14" fill="#fde047"/>`,
  },
  justice_scale: {
    id: 'justice_scale',
    paletteGroup: 'legal',
    cueVi: 'Quy định pháp lý, cân công lý & tuân thủ',
    render: (p) => `
      <line x1="160" y1="32" x2="160" y2="146" stroke="${p.dark}" stroke-width="7"/>
      <rect x="114" y="142" width="92" height="14" rx="5" fill="${p.dark}"/>
      <line x1="76" y1="56" x2="244" y2="56" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="160" cy="56" r="9" fill="${p.secondary}"/>
      <line x1="88" y1="56" x2="88" y2="102" stroke="#64748b" stroke-width="3"/>
      <path d="M58 102 H118 Q88 124 58 102 Z" fill="${p.secondary}"/>
      <line x1="232" y1="56" x2="232" y2="102" stroke="#64748b" stroke-width="3"/>
      <path d="M202 102 H262 Q232 124 202 102 Z" fill="${p.primary}"/>`,
  },
  megaphone_campaign: {
    id: 'megaphone_campaign',
    paletteGroup: 'marketing',
    cueVi: 'Chiến dịch quảng bá, truyền thông & thương hiệu',
    render: (p) => `
      <polygon points="86,80 198,42 198,136 86,104" fill="${p.primary}" stroke="${p.dark}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="64" y="78" width="26" height="28" rx="6" fill="${p.dark}"/>
      <rect x="86" y="106" width="18" height="36" rx="5" fill="${p.secondary}" stroke="${p.dark}" stroke-width="2.5"/>
      <ellipse cx="198" cy="89" rx="10" ry="47" fill="${p.soft}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M222 64 Q242 89 222 114" fill="none" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>
      <path d="M238 48 Q266 89 238 130" fill="none" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>`,
  },
  sales_tag_bag: {
    id: 'sales_tag_bag',
    paletteGroup: 'marketing',
    cueVi: 'Bán hàng, ưu đãi & trải nghiệm mua sắm',
    render: (p) => `
      <path d="M114 64 C114 34 176 34 176 64" fill="none" stroke="${p.dark}" stroke-width="6"/>
      <rect x="84" y="64" width="122" height="90" rx="12" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <polygon points="184,74 246,74 264,98 246,122 184,122" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="198" cy="98" r="5" fill="#ca8a04"/>
      <text x="228" y="105" text-anchor="middle" font-size="18" font-weight="bold" font-family="sans-serif" fill="#854d0e">%</text>`,
  },
  growth_trophy: {
    id: 'growth_trophy',
    paletteGroup: 'marketing',
    cueVi: 'Tăng trưởng vượt trội & thành tích nổi bật',
    render: (p) => `
      <polyline points="48,142 104,106 146,120 222,48" fill="none" stroke="${p.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="210,44 232,40 226,62" fill="${p.primary}"/>
      <path d="M204 78 H264 L256 114 C252 128 216 128 212 114 Z" fill="#facc15" stroke="#b45309" stroke-width="3"/>
      <rect x="228" y="124" width="12" height="18" fill="#b45309"/>
      <rect x="212" y="142" width="44" height="12" rx="4" fill="#78350f"/>`,
  },
  customer_headset: {
    id: 'customer_headset',
    paletteGroup: 'marketing',
    cueVi: 'Chăm sóc khách hàng, hỗ trợ & phản hồi',
    render: (p) => `
      <path d="M84 96 A64 60 0 0 1 212 96" fill="none" stroke="${p.dark}" stroke-width="8" stroke-linecap="round"/>
      <rect x="70" y="88" width="24" height="44" rx="10" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <rect x="202" y="88" width="24" height="44" rx="10" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M214 132 Q214 152 164 152" fill="none" stroke="${p.dark}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="158" cy="152" rx="12" ry="7" fill="${p.secondary}"/>
      <rect x="122" y="68" width="54" height="36" rx="10" fill="#ffffff" stroke="${p.primary}" stroke-width="2.5"/>
      <polygon points="134,80 140,86 150,76" fill="none" stroke="#10b981" stroke-width="3"/>
      <circle cx="160" cy="86" r="4" fill="${p.secondary}"/>`,
  },
  cloud_server: {
    id: 'cloud_server',
    paletteGroup: 'tech',
    cueVi: 'Hệ thống công nghệ, dữ liệu & đám mây',
    render: (p) => `
      <path d="M88 94 A28 24 0 0 1 112 52 A38 32 0 0 1 184 48 A26 24 0 0 1 224 94 Z" fill="#ffffff" stroke="${p.primary}" stroke-width="3.5"/>
      <line x1="160" y1="94" x2="160" y2="114" stroke="${p.primary}" stroke-width="4"/>
      <rect x="86" y="114" width="148" height="38" rx="8" fill="${p.dark}"/>
      <circle cx="108" cy="133" r="6" fill="#22c55e"/>
      <circle cx="128" cy="133" r="6" fill="#38bdf8"/>
      <rect x="150" y="128" width="64" height="10" rx="5" fill="#475569"/>`,
  },
  cyber_shield: {
    id: 'cyber_shield',
    paletteGroup: 'tech',
    cueVi: 'Bảo mật, an toàn dữ liệu & phòng ngừa rủi ro',
    render: (p) => `
      <path d="M160 24 L232 48 L222 108 C216 134 190 150 160 160 C130 150 104 134 98 108 L88 48 Z" fill="${p.primary}" stroke="${p.dark}" stroke-width="3.5"/>
      <rect x="136" y="88" width="48" height="38" rx="7" fill="#ffffff"/>
      <path d="M146 88 V74 A14 14 0 0 1 174 74 V88" fill="none" stroke="#ffffff" stroke-width="6"/>
      <circle cx="160" cy="106" r="5" fill="${p.dark}"/>`,
  },
  bug_wrench: {
    id: 'bug_wrench',
    paletteGroup: 'tech',
    cueVi: 'Khắc phục sự cố, tối ưu hóa & sửa chữa',
    render: (p) => `
      <rect x="54" y="34" width="156" height="104" rx="10" fill="${p.dark}"/>
      <rect x="66" y="46" width="132" height="76" rx="4" fill="#e0f2fe"/>
      <rect x="116" y="138" width="32" height="14" fill="#64748b"/>
      <rect x="92" y="150" width="80" height="8" rx="4" fill="#475569"/>
      <path d="M166 116 L240 52" stroke="${p.secondary}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="246" cy="48" r="18" fill="${p.primary}"/>
      <circle cx="122" cy="84" r="16" fill="#10b981"/>
      <path d="M114 84 l6 6 l12 -13" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`,
  },
  airplane_ticket: {
    id: 'airplane_ticket',
    paletteGroup: 'travel',
    cueVi: 'Công tác, di chuyển hàng không & lịch trình',
    render: (p) => `
      <path d="M44 138 Q144 40 272 58" fill="none" stroke="${p.primary}" stroke-width="4" stroke-dasharray="8 6"/>
      <polygon points="146,74 226,46 176,94 196,118 172,118 156,98 118,112 128,90 96,74" fill="${p.primary}" stroke="${p.dark}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="50" y="114" width="84" height="42" rx="6" fill="#ffffff" stroke="${p.secondary}" stroke-width="3"/>
      <line x1="64" y1="130" x2="108" y2="130" stroke="${p.dark}" stroke-width="4" stroke-linecap="round"/>
      <line x1="64" y1="144" x2="94" y2="144" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  hotel_venue: {
    id: 'hotel_venue',
    paletteGroup: 'travel',
    cueVi: 'Khách sạn, hội nghị & tổ chức sự kiện',
    render: (p) => `
      <rect x="78" y="34" width="112" height="122" rx="6" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <rect x="94" y="50" width="20" height="18" rx="3" fill="${p.primary}"/><rect x="124" y="50" width="20" height="18" rx="3" fill="${p.primary}"/><rect x="154" y="50" width="20" height="18" rx="3" fill="${p.primary}"/>
      <rect x="94" y="78" width="20" height="18" rx="3" fill="${p.secondary}"/><rect x="124" y="78" width="20" height="18" rx="3" fill="${p.primary}"/><rect x="154" y="78" width="20" height="18" rx="3" fill="${p.secondary}"/>
      <rect x="118" y="116" width="32" height="40" rx="4" fill="${p.dark}"/>
      <circle cx="228" cy="108" r="28" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <polygon points="228,88 234,102 248,103 237,112 240,126 228,118 216,126 219,112 208,103 222,102" fill="#ffffff"/>`,
  },
  calendar_shift: {
    id: 'calendar_shift',
    paletteGroup: 'time',
    cueVi: 'Lịch hẹn, thời hạn & điều chỉnh thời gian',
    render: (p) => `
      <rect x="64" y="38" width="136" height="116" rx="12" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>
      <rect x="64" y="38" width="136" height="32" rx="10" fill="${p.primary}"/>
      <rect x="92" y="26" width="12" height="22" rx="4" fill="${p.dark}"/>
      <rect x="160" y="26" width="12" height="22" rx="4" fill="${p.dark}"/>
      <rect x="82" y="84" width="24" height="20" rx="4" fill="${p.soft}"/>
      <rect x="118" y="84" width="24" height="20" rx="4" fill="${p.soft}"/>
      <rect x="154" y="84" width="24" height="20" rx="4" fill="${p.secondary}"/>
      <rect x="82" y="116" width="24" height="20" rx="4" fill="${p.soft}"/>
      <circle cx="228" cy="112" r="30" fill="#ffffff" stroke="${p.secondary}" stroke-width="4"/>
      <line x1="228" y1="112" x2="228" y2="94" stroke="${p.dark}" stroke-width="4" stroke-linecap="round"/>
      <line x1="228" y1="112" x2="242" y2="120" stroke="${p.primary}" stroke-width="4" stroke-linecap="round"/>`,
  },
  dialogue_indirect: {
    id: 'dialogue_indirect',
    paletteGroup: 'logic',
    cueVi: 'Hội thoại & cách trả lời gián tiếp Part 2',
    render: (p) => `
      <rect x="44" y="34" width="126" height="62" rx="16" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <polygon points="74,96 92,96 70,116" fill="${p.primary}"/>
      <text x="107" y="75" text-anchor="middle" font-size="28" font-weight="bold" font-family="sans-serif" fill="#ffffff">?</text>
      <rect x="148" y="84" width="128" height="62" rx="16" fill="#ffffff" stroke="${p.secondary}" stroke-width="3.5"/>
      <polygon points="224,146 244,146 248,164" fill="${p.secondary}"/>
      <path d="M180 116 L242 116" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="238,108 252,116 238,124" fill="${p.secondary}"/>`,
  },
  logic_contrast: {
    id: 'logic_contrast',
    paletteGroup: 'logic',
    cueVi: 'Chuyển ý tương phản / nhượng bộ Part 6',
    render: (p) => `
      <rect x="44" y="64" width="76" height="54" rx="10" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <rect x="200" y="64" width="76" height="54" rx="10" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M126 78 L190 78" stroke="${p.dark}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="186,70 198,78 186,86" fill="${p.dark}"/>
      <path d="M194 104 L130 104" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="134,96 122,104 134,112" fill="${p.primary}"/>
      <line x1="160" y1="34" x2="160" y2="148" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="6 5"/>`,
  },
  logic_cause: {
    id: 'logic_cause',
    paletteGroup: 'logic',
    cueVi: 'Quan hệ nguyên nhân ➔ kết quả logic',
    render: (p) => `
      <circle cx="76" cy="90" r="30" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <circle cx="160" cy="90" r="24" fill="${p.soft}" stroke="${p.primary}" stroke-width="3"/>
      <polygon points="244,56 254,78 278,80 260,96 266,120 244,108 222,120 228,96 210,80 234,78" fill="#facc15" stroke="#b45309" stroke-width="3"/>
      <line x1="108" y1="90" x2="130" y2="90" stroke="${p.dark}" stroke-width="5"/>
      <line x1="186" y1="90" x2="210" y2="90" stroke="${p.dark}" stroke-width="5"/>`,
  },
  logic_add: {
    id: 'logic_add',
    paletteGroup: 'logic',
    cueVi: 'Bổ sung thêm ý & củng cố lập luận',
    render: (p) => `
      <rect x="64" y="102" width="108" height="42" rx="8" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <rect x="96" y="54" width="108" height="42" rx="8" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <circle cx="236" cy="76" r="28" fill="#ffffff" stroke="${p.primary}" stroke-width="4"/>
      <line x1="236" y1="62" x2="236" y2="90" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/>
      <line x1="222" y1="76" x2="250" y2="76" stroke="${p.primary}" stroke-width="6" stroke-linecap="round"/>`,
  },
  logic_sequence: {
    id: 'logic_sequence',
    paletteGroup: 'logic',
    cueVi: 'Trình tự các bước nối tiếp nhau',
    render: (p) => `
      <line x1="78" y1="90" x2="242" y2="90" stroke="${p.primary}" stroke-width="6" stroke-dasharray="8 6"/>
      <circle cx="78" cy="90" r="26" fill="${p.soft}" stroke="${p.primary}" stroke-width="3.5"/>
      <text x="78" y="98" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="${p.dark}">1</text>
      <circle cx="160" cy="90" r="26" fill="${p.primary}" stroke="${p.dark}" stroke-width="3.5"/>
      <text x="160" y="98" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#ffffff">2</text>
      <circle cx="242" cy="90" r="26" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3.5"/>
      <text x="242" y="98" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#ffffff">3</text>`,
  },
  action_up: {
    id: 'action_up',
    paletteGroup: 'general',
    cueVi: 'Cụm động từ hướng lên / tăng tốc / thiết lập',
    render: (p) => `
      <rect x="64" y="122" width="192" height="22" rx="6" fill="${p.soft}" stroke="${p.primary}" stroke-width="2.5"/>
      <path d="M160 128 L160 44" stroke="${p.primary}" stroke-width="12" stroke-linecap="round"/>
      <polygon points="128,66 160,26 192,66" fill="${p.primary}"/>
      <circle cx="98" cy="76" r="14" fill="${p.secondary}" opacity="0.85"/>
      <circle cx="222" cy="86" r="11" fill="#facc15"/>`,
  },
  action_down: {
    id: 'action_down',
    paletteGroup: 'alert',
    cueVi: 'Cụm động từ cắt giảm / hạ xuống / thu hẹp',
    render: (p) => `
      <rect x="64" y="34" width="192" height="20" rx="6" fill="${p.soft}" stroke="${p.primary}" stroke-width="2.5"/>
      <path d="M160 54 L160 132" stroke="${p.primary}" stroke-width="12" stroke-linecap="round"/>
      <polygon points="128,112 160,152 192,112" fill="${p.primary}"/>
      <line x1="76" y1="90" x2="116" y2="90" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>
      <line x1="204" y1="90" x2="244" y2="90" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>`,
  },
  action_out: {
    id: 'action_out',
    paletteGroup: 'travel',
    cueVi: 'Cụm động từ triển khai / mở rộng / phân phát',
    render: (p) => `
      <circle cx="160" cy="90" r="28" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <path d="M192 90 L254 90" stroke="${p.secondary}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="248,80 268,90 248,100" fill="${p.secondary}"/>
      <path d="M128 90 L66 90" stroke="${p.secondary}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="72,80 52,90 72,100" fill="${p.secondary}"/>
      <path d="M160 58 L160 28" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>
      <path d="M160 122 L160 152" stroke="${p.primary}" stroke-width="5" stroke-linecap="round"/>`,
  },
  action_exchange: {
    id: 'action_exchange',
    paletteGroup: 'hr',
    cueVi: 'Chuyển giao, tiếp quản & xử lý công việc',
    render: (p) => `
      <path d="M96 76 A64 46 0 0 1 224 76" fill="none" stroke="${p.primary}" stroke-width="8" stroke-linecap="round"/>
      <polygon points="212,60 236,78 212,86" fill="${p.primary}"/>
      <path d="M224 106 A64 46 0 0 1 96 106" fill="none" stroke="${p.secondary}" stroke-width="8" stroke-linecap="round"/>
      <polygon points="108,122 84,104 108,96" fill="${p.secondary}"/>
      <rect x="134" y="72" width="52" height="36" rx="8" fill="#ffffff" stroke="${p.dark}" stroke-width="3"/>`,
  },
  target_precision: {
    id: 'target_precision',
    paletteGroup: 'general',
    cueVi: 'Mục tiêu trọng tâm, chuẩn xác & tiêu chí',
    render: (p) => `
      <circle cx="152" cy="92" r="56" fill="#ffffff" stroke="${p.primary}" stroke-width="6"/>
      <circle cx="152" cy="92" r="36" fill="${p.soft}" stroke="${p.primary}" stroke-width="5"/>
      <circle cx="152" cy="92" r="16" fill="${p.secondary}"/>
      <line x1="238" y1="32" x2="158" y2="88" stroke="${p.dark}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="164,74 152,92 172,90" fill="${p.dark}"/>`,
  },
  lightbulb_idea: {
    id: 'lightbulb_idea',
    paletteGroup: 'time',
    cueVi: 'Ý tưởng sáng tạo, chiến lược & đổi mới',
    render: (p) => `
      <circle cx="160" cy="76" r="38" fill="#fde047" stroke="#ca8a04" stroke-width="3.5"/>
      <rect x="142" y="110" width="36" height="20" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
      <rect x="148" y="130" width="24" height="10" rx="4" fill="#475569"/>
      <g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">
        <line x1="160" y1="18" x2="160" y2="30"/>
        <line x1="104" y1="42" x2="114" y2="50"/>
        <line x1="216" y1="42" x2="206" y2="50"/>
        <line x1="94" y1="84" x2="108" y2="84"/>
        <line x1="226" y1="84" x2="212" y2="84"/>
      </g>`,
  },
  globe_network: {
    id: 'globe_network',
    paletteGroup: 'travel',
    cueVi: 'Quy mô khu vực, quốc tế & môi trường',
    render: (p) => `
      <circle cx="160" cy="90" r="56" fill="${p.primary}" stroke="${p.dark}" stroke-width="3.5"/>
      <ellipse cx="160" cy="90" rx="26" ry="56" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.8"/>
      <line x1="104" y1="90" x2="216" y2="90" stroke="#ffffff" stroke-width="3" opacity="0.8"/>
      <path d="M114 62 Q160 76 206 62" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.75"/>
      <path d="M114 118 Q160 104 206 118" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.75"/>
      <circle cx="136" cy="70" r="7" fill="#facc15"/>
      <circle cx="188" cy="108" r="7" fill="#4ade80"/>`,
  },
  building_corporate: {
    id: 'building_corporate',
    paletteGroup: 'legal',
    cueVi: 'Trụ sở, cơ sở vật chất & bất động sản',
    render: (p) => `
      <rect x="74" y="34" width="96" height="122" rx="5" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <rect x="170" y="68" width="76" height="88" rx="5" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <g fill="#ffffff" opacity="0.9">
        <rect x="90" y="50" width="18" height="16" rx="2"/><rect x="116" y="50" width="18" height="16" rx="2"/><rect x="142" y="50" width="14" height="16" rx="2"/>
        <rect x="90" y="78" width="18" height="16" rx="2"/><rect x="116" y="78" width="18" height="16" rx="2"/><rect x="142" y="78" width="14" height="16" rx="2"/>
        <rect x="184" y="84" width="18" height="16" rx="2"/><rect x="212" y="84" width="18" height="16" rx="2"/>
        <rect x="184" y="110" width="18" height="16" rx="2"/><rect x="212" y="110" width="18" height="16" rx="2"/>
      </g>
      <rect x="108" y="122" width="28" height="34" rx="3" fill="${p.dark}"/>`,
  },
  document_quill: {
    id: 'document_quill',
    paletteGroup: 'general',
    cueVi: 'Báo cáo, bài viết & văn bản chính thức',
    render: (p) => `
      <path d="M88 26 H196 L226 56 V154 H88 Z" fill="#ffffff" stroke="${p.dark}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="196,26 196,56 226,56" fill="${p.soft}" stroke="${p.dark}" stroke-width="2.5"/>
      <rect x="108" y="48" width="68" height="12" rx="4" fill="${p.primary}"/>
      <line x1="108" y1="78" x2="202" y2="78" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="108" y1="98" x2="196" y2="98" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="108" y1="118" x2="180" y2="118" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="108" y1="136" x2="160" y2="136" stroke="${p.secondary}" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  alert_obstacle: {
    id: 'alert_obstacle',
    paletteGroup: 'alert',
    cueVi: 'Cảnh báo, trở ngại & tình huống bất lợi',
    render: (p) => `
      <polygon points="160,28 242,148 78,148" fill="#fef08a" stroke="${p.primary}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="160" y1="68" x2="160" y2="108" stroke="${p.primary}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="160" cy="128" r="7" fill="${p.primary}"/>`,
  },
  ribbon_positive: {
    id: 'ribbon_positive',
    paletteGroup: 'general',
    cueVi: 'Chất lượng nổi bật, thuận lợi & hiệu quả cao',
    render: (p) => `
      <polygon points="134,114 118,162 146,148 160,164 160,114" fill="${p.secondary}"/>
      <polygon points="186,114 202,162 174,148 160,164 160,114" fill="${p.primary}"/>
      <circle cx="160" cy="78" r="44" fill="#facc15" stroke="#b45309" stroke-width="4"/>
      <polygon points="160,50 168,68 188,70 172,82 177,102 160,91 143,102 148,82 132,70 152,68" fill="#ffffff"/>`,
  },
  trap_compare: {
    id: 'trap_compare',
    paletteGroup: 'time',
    cueVi: 'So sánh phân biệt cặp từ dễ nhầm TOEIC',
    render: (p) => `
      <rect x="44" y="48" width="96" height="88" rx="12" fill="${p.primary}" stroke="${p.dark}" stroke-width="3"/>
      <text x="92" y="102" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#ffffff">A</text>
      <rect x="180" y="48" width="96" height="88" rx="12" fill="${p.secondary}" stroke="${p.dark}" stroke-width="3"/>
      <text x="228" y="102" text-anchor="middle" font-size="30" font-weight="bold" font-family="sans-serif" fill="#ffffff">B</text>
      <circle cx="160" cy="92" r="20" fill="#fef08a" stroke="#b45309" stroke-width="3"/>
      <text x="160" y="100" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#92400e">≠</text>`,
  },
};

function selectMotifKey(item: VocabItem): string {
  const text = `${item.word} ${item.meaningVi} ${item.definitionEn ?? ''} ${item.synonyms} ${item.collocations}`.toLowerCase();
  const topic = item.topicPart.toLowerCase();
  const w = item.word.toLowerCase();

  // 1. High-precision semantic keyword match (meaning-first!)
  if (/\b(bankrupt|insolvent|arrears|deficit|debt|overdue|forfeit|penalty|surcharge|slump|decline|shrink|loss|delinquent|default|loss)\b|phá sản|nợ quá hạn|thâm hụt|phạt/.test(text)) {
    return 'debt_crash';
  }
  if (/\b(accrue|dividend|profit|revenue|surplus|yield|lucrative|equity|capital|prosper|thrive|interest|wealth|asset|gain|bonus|commission)\b|lợi nhuận|doanh thu|tích lũy|cổ tức/.test(text)) {
    return 'coins_grow';
  }
  if (/\b(audit|auditor|appraise|scrutinize|inspect|evaluate|assess|verify|benchmark|forecast|projection|estimate|metric|analyze|analytics)\b|kiểm toán|thẩm định|đánh giá|dự báo/.test(text)) {
    return 'audit_glass';
  }
  if (/\b(invoice|receipt|reimburse|amortize|depreciate|payroll|ledger|voucher|budget|fiscal|tax|levy|remit|disburse|deduct|withhold|annuity|installment|subsidize|reconcile|expense|billing|accounting|statement|fee|cost|charge|refund)\b|hóa đơn|hoàn tiền|khấu hao|ngân sách|thuế|kế toán/.test(text)) {
    return 'invoice_ledger';
  }
  if (/\b(bank|loan|mortgage|credit|collateral|deposit|withdraw|escrow|currency|fund|finance|financial|monetary|invest|investor|portfolio|stock|bond|shareholder)\b|ngân hàng|khoản vay|tín dụng|đầu tư/.test(text)) {
    return 'bank_vault';
  }
  if (/\b(bottleneck|congestion|backlog|disruption|halt|stagnant|impede|hinder|delay|delay|shortage|scarcity)\b|tắc nghẽn|gián đoạn|thiếu hụt/.test(text)) {
    return 'bottleneck_flow';
  }
  if (/\b(ship|shipment|freight|courier|dispatch|deliver|delivery|consignment|transit|haul|fleet|route|expedite|customs|export|import|cargo|transport|logistics|carrier)\b|vận chuyển|giao hàng|lô hàng|hải quan/.test(text)) {
    return 'delivery_truck';
  }
  if (/\b(warehouse|inventory|stock|backorder|replenish|allocate|distribute|procure|supplier|vendor|wholesale|bulk|batch|pallet|crate|supply|storage|merchandise)\b|kho hàng|tồn kho|nhà cung cấp|phân phối/.test(text)) {
    return 'warehouse_boxes';
  }
  if (/\b(manufacture|fabricate|machinery|factory|assembly|production|output|capacity|prototype|blueprint|calibrate|maintain|maintenance|overhaul|refurbish|renovate|install|equipment|hardware|appliance|mechanical|operate|operation|facility)\b|sản xuất|nhà máy|bảo trì|thiết bị|máy móc/.test(text)) {
    return 'factory_gears';
  }
  if (/\b(contract|agreement|clause|provision|stipulation|covenant|binding|signatory|ratify|endorse|authorize|consent|waive|amend|addendum|renew|expire|notarize|patent|copyright|trademark|proprietary|confidential|sign|signature|lease|deed|terms)\b|hợp đồng|điều khoản|ký kết|ủy quyền|bảo mật|gia hạn/.test(text)) {
    return 'contract_seal';
  }
  if (/\b(legal|law|statute|ordinance|regulation|compliance|comply|mandate|mandatory|compulsory|obligatory|prohibit|forbid|ban|restrict|sanction|litigation|lawsuit|dispute|arbitration|mediation|verdict|settlement|indemnity|liability|negligence|fraud|infringe|violate|exempt|permit|license|certify|accredit|policy|rule|enact|enforce)\b|pháp lý|luật|tuân thủ|bắt buộc|cấm|kiện|giấy phép/.test(text)) {
    return 'justice_scale';
  }
  if (/\b(recruit|hire|applicant|candidate|resume|credential|qualification|interview|onboard|probation|orientation|trainee|intern|apprentice|vacancy|position|opening|staffing|personnel|workforce|employee|employer)\b|tuyển dụng|ứng viên|phỏng vấn|hồ sơ/.test(text)) {
    return 'resume_interview';
  }
  if (/\b(promote|promotion|executive|supervisor|delegate|mentor|subordinate|hierarchy|appoint|nominate|elect|leadership|tenure|seniority|advancement|merit|director|manager|board|chief)\b|thăng chức|lãnh đạo|bổ nhiệm|giám đốc/.test(text)) {
    return 'org_promotion';
  }
  if (/\b(benefit|compensation|salary|wage|incentive|stipend|perk|pension|leave|sabbatical|retire|severance|resign|terminate|layoff|furlough|turnover|morale|wellness|grievance|union|insurance|coverage)\b|phúc lợi|tiền lương|nghỉ việc|sa thải|bảo hiểm/.test(text)) {
    return 'hr_benefits';
  }
  if (/\b(collaborate|cooperate|coordinate|liaise|consensus|unanimous|colleague|peer|department|division|merge|merger|acquisition|partner|alliance|joint|team|committee|staff)\b|hợp tác|phối hợp|đồng thuận|sáp nhập|đối tác/.test(text)) {
    return 'team_collab';
  }
  if (/\b(advertise|campaign|publicity|press|launch|unveil|brand|slogan|endorsement|sponsor|outreach|awareness|demographic|niche|segment|survey|poll|testimonial|reputation|prestige|marketing|promotional|broadcast|announce)\b|quảng cáo|chiến dịch|thương hiệu|ra mắt|khảo sát/.test(text)) {
    return 'megaphone_campaign';
  }
  if (/\b(discount|rebate|coupon|complimentary|retail|outlet|consumer|client|clientele|patron|subscriber|membership|loyalty|purchase|order|warranty|guarantee|commodity|affordable|bargain|price|pricing|sale|merchandise)\b|giảm giá|miễn phí|khách hàng|bảo hành|bán lẻ/.test(text)) {
    return 'sales_tag_bag';
  }
  if (/\b(growth|surge|soar|skyrocket|boost|exceed|outperform|milestone|breakthrough|achieve|award|honor|excel|dominant|competitive|boom|record-breaking|rank|top|win)\b|tăng vọt|vượt trội|giải thưởng|cột mốc/.test(text)) {
    return 'growth_trophy';
  }
  if (/\b(customer|service|support|inquire|inquiry|complaint|resolve|assist|accommodate|courteous|responsive|satisfy|hospitality|concierge|reception|hotline|representative|feedback|consult)\b|chăm sóc|hỗ trợ|khiếu nại|tư vấn/.test(text)) {
    return 'customer_headset';
  }
  if (/\b(security|encrypt|password|firewall|breach|virus|malware|phishing|privacy|protect|safeguard|authenticate|permission|access|safety|hazard|precaution|emergency|evacuate|prevent|secure)\b|bảo mật|mã hóa|an toàn|bảo vệ|khẩn cấp/.test(text)) {
    return 'cyber_shield';
  }
  if (/\b(troubleshoot|debug|glitch|outage|downtime|crash|error|fix|repair|restore|recover|diagnose|optimize|streamline|malfunction|defect|flaw|patch)\b|khắc phục|sửa lỗi|sự cố|tối ưu/.test(text)) {
    return 'bug_wrench';
  }
  if (/\b(software|database|cloud|network|bandwidth|download|upload|sync|backup|migrate|deploy|upgrade|update|configure|integrate|interface|platform|portal|digital|automated|algorithm|data|device|wireless|compatible|obsolete|system|tech|online|website|virtual)\b|phần mềm|dữ liệu|hệ thống|nâng cấp|tự động/.test(text)) {
    return 'cloud_server';
  }
  if (/\b(flight|airline|airport|boarding|departure|arrival|layover|itinerary|commute|shuttle|rail|ferry|ticket|fare|baggage|luggage|passport|destination|excursion|voyage|abroad|overseas|domestic|travel|trip|tour|passenger)\b|chuyến bay|vé|hành lý|lịch trình|du lịch|công tác/.test(text)) {
    return 'airplane_ticket';
  }
  if (/\b(hotel|lodging|accommodation|suite|reservation|booking|banquet|catering|cuisine|refreshment|menu|venue|auditorium|hall|convention|conference|seminar|symposium|workshop|expo|keynote|attendee|participant|register|invitation|rsvp|host|event|ceremony|gala|exhibition)\b|khách sạn|hội nghị|sự kiện|đặt chỗ|tiệc/.test(text)) {
    return 'hotel_venue';
  }
  if (/\b(schedule|reschedule|postpone|defer|deadline|punctual|tentative|appointment|calendar|quarterly|annual|biannual|biennial|consecutive|interim|temporary|permanent|simultaneous|prior|subsequent|forthcoming|upcoming|imminent|duration|extend|prolong|urgent|immediate|prompt|delay|ahead|behind|time|date|early|late)\b|lịch|hoãn|thời hạn|hằng năm|tạm thời|khẩn cấp/.test(text)) {
    return 'calendar_shift';
  }
  if (/\b(however|nevertheless|nonetheless|despite|although|whereas|conversely|instead|otherwise|contrary|notwithstanding|albeit|regardless|unlike|though|yet)\b|tuy nhiên|mặc dù|trái lại|bất chấp/.test(text)) {
    return 'logic_contrast';
  }
  if (/\b(therefore|consequently|hence|thus|accordingly|because|due to|outcome|result|trigger|stem|attribute|lead to|bring about|effect|impact|consequence)\b|do đó|kết quả|nguyên nhân|hệ quả/.test(text)) {
    return 'logic_cause';
  }
  if (/\b(furthermore|moreover|additionally|besides|likewise|similarly|supplement|complement|plus|extra|additional|further)\b|hơn nữa|ngoài ra|bổ sung|tương tự/.test(text)) {
    return 'logic_add';
  }
  if (/\b(meanwhile|subsequently|previously|initially|eventually|finally|thereafter|following|phase|stage|transition|step|sequence|gradual|consecutive)\b|trong khi đó|sau đó|ban đầu|cuối cùng|giai đoạn/.test(text)) {
    return 'logic_sequence';
  }
  if (/\b(building|headquarters|office|complex|plaza|tower|clinic|laboratory|museum|gallery|library|theater|stadium|campus|property|estate|tenant|landlord|architect|construct|relocate|demolish|interior|exterior|spacious|adjacent|vicinity|premises|site|room|lobby)\b|tòa nhà|trụ sở|văn phòng|mặt bằng|di dời/.test(text)) {
    return 'building_corporate';
  }
  if (/\b(global|international|regional|local|nationwide|branch|subsidiary|affiliate|rural|urban|metropolitan|municipal|civic|community|environment|sustainable|eco|renewable|conserve|recycle|solar|energy|climate|weather|landscape|scenic|expand|expansion)\b|toàn cầu|quốc tế|môi trường|bền vững|mở rộng/.test(text)) {
    return 'globe_network';
  }
  if (/\b(memo|correspondence|bulletin|newsletter|agenda|minutes|directory|handbook|manual|brochure|pamphlet|catalog|stationery|archive|record|document|draft|revise|edit|proofread|submit|circulate|article|summary|overview|report|publication|edition|issue|subscribe|publish|envelope|letter|mail|email|notify|inform)\b|thông báo|tài liệu|báo cáo|bản thảo|biên bản|thư/.test(text)) {
    return 'document_quill';
  }
  if (/\b(innovate|creative|concept|strategy|vision|initiative|proposal|solution|approach|method|technique|insight|brainstorm|design|develop|pioneer|novel|modern|advanced|sophisticated|versatile|flexible|adapt|transform|revamp|suggest|recommend|plan|propose)\b|sáng tạo|chiến lược|đề xuất|giải pháp|đổi mới/.test(text)) {
    return 'lightbulb_idea';
  }
  if (/\b(problem|challenge|obstacle|barrier|mistake|oversight|omission|failure|crisis|risk|threat|danger|damage|deteriorate|cancel|reject|deny|refuse|oppose|object|criticize|conflict|controversy|complicated|tedious|stringent|adverse|detrimental|severe|drastic|abrupt|unforeseen|unexpected|unable|lack|fail)\b|rủi ro|trở ngại|từ chối|hủy bỏ|nghiêm trọng|bất lợi/.test(text)) {
    return 'alert_obstacle';
  }
  if (/\b(accurate|precise|exact|specific|objective|goal|aim|focus|criteria|standard|strict|rigorous|thorough|comprehensive|meticulous|essential|crucial|vital|priority|primary|core|central|significant|substantial|notable|prominent|remarkable|determine|confirm|establish)\b|chính xác|mục tiêu|tiêu chuẩn|quan trọng|thiết yếu/.test(text)) {
    return 'target_precision';
  }
  if (/\b(excellent|outstanding|superior|exceptional|favorable|beneficial|advantageous|productive|efficient|effective|capable|competent|proficient|adept|skilled|qualified|dedicated|diligent|enthusiastic|willing|confident|optimistic|promising|viable|feasible|convenient|accessible|eligible|entitled|valid|authentic|genuine|legitimate|credible|transparent|seamless|ample|abundant|sufficient|adequate|approve|accept)\b|xuất sắc|hiệu quả|thuận lợi|đủ điều kiện|hợp lệ|phê duyệt/.test(text)) {
    return 'ribbon_positive';
  }

  // 2. Phrasal verb directional motifs
  if (topic.includes('phrasal') || /\s(up|down|out|off|over|in|on|into|through|back|by|for|with|to)$/.test(w)) {
    if (/\b(up|in)\b/.test(w)) return 'action_up';
    if (/\b(down|off|back)\b/.test(w)) return 'action_down';
    if (/\b(out|through|away)\b/.test(w)) return 'action_out';
    return 'action_exchange';
  }

  // 3. Topic-level fallbacks (all richly illustrated!)
  if (topic.includes('confusable') || item.confusableTrap) return 'trap_compare';
  if (topic.includes('part 2') || item.partTag === 2) return 'dialogue_indirect';
  if (topic.includes('part 6') || item.partTag === 6) return 'logic_sequence';
  if (topic.includes('finance')) return 'invoice_ledger';
  if (topic.includes('logistics')) return 'delivery_truck';
  if (topic.includes('hr') || topic.includes('office')) return 'team_collab';
  if (topic.includes('contract') || topic.includes('legal')) return 'contract_seal';
  if (topic.includes('marketing') || topic.includes('sales')) return 'megaphone_campaign';
  if (topic.includes('it') || topic.includes('operations')) return 'cloud_server';
  if (topic.includes('event') || topic.includes('travel')) return 'airplane_ticket';
  if (topic.includes('grammar') || topic.includes('part 5')) return 'target_precision';
  return 'document_quill';
}

function buildTailoredHook(item: VocabItem, cueVi: string): string {
  const shortMeaning = item.meaningVi.split(';')[0].trim();
  const firstCollocation = item.collocations
    .split(';')[0]
    .trim();
  if (item.confusableTrap) {
    return `${cueVi} — ghi nhớ nghĩa "${shortMeaning}". Bẫy hay gặp: ${item.confusableTrap}`;
  }
  if (firstCollocation) {
    return `Hình ảnh "${cueVi}" gợi nhớ nghĩa "${shortMeaning}" (cụm chuẩn TOEIC: ${firstCollocation}).`;
  }
  return `Gắn hình ảnh "${cueVi}" với nghĩa "${shortMeaning}" trong ngữ cảnh TOEIC.`;
}

const visualCache = new Map<string, VocabVisual>();

export function buildSemanticVocabVisual(item: VocabItem): VocabVisual {
  const cached = visualCache.get(item.id);
  if (cached) return cached;

  const motifKey = selectMotifKey(item);
  const motif = MOTIFS[motifKey] ?? MOTIFS.document_quill;
  const h = hashString(`${item.id}:${item.word}`);
  const paletteList = PALETTES[motif.paletteGroup] ?? PALETTES.general;
  const palette = paletteList[h % paletteList.length];

  let badgeKind: 'trap' | 'p2' | 'money' | 'time' | 'none' = 'none';
  if (item.confusableTrap && motifKey !== 'trap_compare') {
    badgeKind = 'trap';
  } else if (item.partTag === 2 && motifKey !== 'dialogue_indirect') {
    badgeKind = 'p2';
  } else if (
    (motif.paletteGroup === 'finance' || item.topicPart.toLowerCase().includes('finance')) &&
    motifKey !== 'debt_crash'
  ) {
    badgeKind = 'money';
  } else if (motif.paletteGroup === 'time' && motifKey !== 'calendar_shift') {
    badgeKind = 'time';
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" rx="16" fill="${palette.bg}"/>${backdropDecor(palette, h)}${motif.render(palette)}${cornerBadge(badgeKind, palette)}</svg>`;

  const shortMeaning = item.meaningVi.split(/[/(]/)[0].trim();
  const visualCue =
    shortMeaning.length > 3 && shortMeaning.length <= 36
      ? shortMeaning.charAt(0).toUpperCase() + shortMeaning.slice(1)
      : motif.cueVi;

  const visual: VocabVisual = {
    svg,
    memoryHookVi: buildTailoredHook(item, motif.cueVi),
    visualCue,
    accentColor: palette.primary,
  };

  visualCache.set(item.id, visual);
  return visual;
}
