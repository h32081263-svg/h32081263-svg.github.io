import React, { useEffect } from 'react';
import {
  Brain,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  Repeat,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { ScienceGuideModalProps } from '../types/toeic';

const METHODS = [
  {
    id: 1,
    icon: Repeat,
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
    title: '1. FSRS-4.5 Spaced Repetition (Lặp lại ngắt quãng)',
    science: 'Mô hình đường cong quên lãng R(t, S) = (1 + t / 9S)⁻¹',
    howInApp:
      'Mỗi câu sai và từ vựng được gắn độ ổn định trí nhớ (Stability) & độ khó (Difficulty). App tự hẹn ngày ôn ngay trước khi bạn sắp quên (ngưỡng nhớ 90%).',
    tip: 'Dành 5 phút mỗi sáng dọn sạch thẻ "Đến hạn" ở Từ vựng FSRS và Kho Lỗi Sai trước khi học bài mới.',
  },
  {
    id: 2,
    icon: Zap,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    title: '2. Retrieval Practice + Immediate Feedback (Phản hồi tức thì)',
    science: 'Hiệu ứng Kiểm tra (Testing Effect) & Hiệu ứng Sửa sai mạnh (Hypercorrection)',
    howInApp:
      'Chế độ 1 câu ra đáp án liền + giải thích chi tiết TẤT CẢ phương án đúng/sai giúp khóa chặt dấu hiệu bẫy ngay khi não đang tập trung cao nhất.',
    tip: 'Đọc kỹ mục "Tại sao sai" của chính phương án bạn vừa chọn sai — đó là nơi tăng điểm nhanh nhất.',
  },
  {
    id: 3,
    icon: Layers,
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    title: '3. Interleaved Practice (Luyện tập xen kẽ đa kỹ năng)',
    science: 'Trộn dạng bài giúp tăng khả năng phân biệt bẫy +35–43% so với cày lặp 1 dạng',
    howInApp:
      'Smart Interleaved Sprint (3/7/15 phút) tự động đan xen Part 1, 2, 5, 6, 7 nhưng vẫn giữ nguyên vẹn các nhóm câu hỏi (Part 3, 4, 6, 7) không bị cắt đôi.',
    tip: 'Khi chỉ có 3–7 phút rảnh (chờ xe, nghỉ trưa), mở ngay Smart Sprint thay vì lướt mạng xã hội.',
  },
  {
    id: 4,
    icon: Target,
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20',
    title: '4. Desirable Difficulties (Độ khó vừa tầm đúng điểm nghẽn)',
    science: 'Trọng số ưu tiên tự động vào vùng ROI cao nhất theo bài test 26/12/2026',
    howInApp:
      'Chế độ "Bắn Tỉa Điểm Yếu" dồn trọng số vào đúng 4 lỗ hổng lớn nhất: Part 1 (33%), Part 7 Triple (33%), Part 6 Chèn câu (50%) và Late Part 2/3/4.',
    tip: 'Nâng Part 1 từ 2/6 lên 6/6 và Part 7 Triple từ 5/15 lên 12/15 giúp bạn cộng ngay +11 câu đúng (+55–65 điểm)!',
  },
  {
    id: 5,
    icon: Headphones,
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    title: '5. Dual Coding & Shadowing Loop (Mã hóa kép & Nhại giọng)',
    science: 'Kết hợp thị giác (SVG/Highlight) + thính giác (Blind Mode + Shadowing)',
    howInApp:
      'Part 1–2 bật Blind Mode mặc định để luyện tai thật (không nhìn chữ trước), Part 3–4 có Shadowing Loop phát lặp từng câu sau khi giải, Part 5 tô sáng cụm neo ngữ pháp.',
    tip: 'Sau mỗi câu Part 3/4 sai, nhấn lặp lại đúng câu chứa đáp án và đọc nhại theo 2–3 lần để tai quen paraphrase.',
  },
];

export const ScienceGuideModal: React.FC<ScienceGuideModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="science-modal-title"
    >
      <div
        className="w-full sm:max-w-3xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/25 shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="science-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight"
              >
                5 Phương pháp Khoa học trong App
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Thiết kế cho lộ trình nước rút chinh phục TOEIC 850+ (172/200)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {METHODS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-2"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.bg}`}
                  >
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                      {item.science}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.howInApp}
                </p>

                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3 py-2 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">Mẹo thực chiến: </span>
                    {item.tip}
                  </p>
                </div>
              </div>
            );
          })}

          {/* 26-day sprint checklist */}
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 dark:bg-indigo-500/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Chiến thuật nước rút 24 ngày chinh phục TOEIC 850+</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Lợi thế vàng Reading (+9 phút dư):</strong>{' '}
                  Không cần đọc vội! Dành thêm 5–8 giây/câu Part 7 để đối chiếu 2 đoạn văn bản và né bẫy paraphrase.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Học mọi lúc theo từng cụm nhỏ:</strong>{' '}
                  3–5 hiệp Smart Sprint 5–10 câu mỗi ngày hiệu quả hơn hẳn 1 buổi ngồi lì 2 tiếng.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Nạp đề ETS cá nhân vào tab Đề ETS:</strong>{' '}
                  Dán Answer Key + file MP3 để tách đề 200 câu thành từng chặng 5–10 câu có chấm đáp án tức thì.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 transition-colors"
          >
            Đã hiểu, bắt đầu luyện ngay!
          </button>
        </div>
      </div>
    </div>
  );
};
