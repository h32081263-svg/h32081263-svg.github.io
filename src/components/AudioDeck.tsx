import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import {
  AudioPlaybackRate,
  extractTranscriptSegments,
  useToeicAudio,
} from '../engine/audioEngine';
import { AudioDeckProps } from '../types/toeic';

const SPEED_OPTIONS: AudioPlaybackRate[] = [0.85, 1.0, 1.15, 1.25];

function formatTimeMmSs(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const AudioDeck: React.FC<AudioDeckProps> = ({
  question,
  audioUrlOverride,
  blindMode,
  onToggleBlindMode,
  isRevealed = false,
  compact = false,
}) => {
  const audio = useToeicAudio(question, { audioUrlOverride });

  const [internalTranscriptOpen, setInternalTranscriptOpen] = useState<boolean>(false);

  const segments = useMemo(() => extractTranscriptSegments(question), [question]);

  // Auto-expand transcript when Tier-3 offline PCM cue-wav fallback is active
  // (e.g., headless/stripped environment with 0 TTS voices) so Listening stays 100% workable.
  useEffect(() => {
    if (audio.isFallbackToneMode) {
      setInternalTranscriptOpen(true);
    } else if (blindMode !== undefined) {
      setInternalTranscriptOpen(!blindMode);
    } else {
      setInternalTranscriptOpen(isRevealed);
    }
  }, [question.id, audio.isFallbackToneMode, blindMode, isRevealed]);

  const isTranscriptVisible =
    blindMode !== undefined
      ? audio.isFallbackToneMode
        ? internalTranscriptOpen || !blindMode
        : !blindMode
      : internalTranscriptOpen;

  const handleToggleTranscript = () => {
    if (onToggleBlindMode) {
      onToggleBlindMode();
      if (audio.isFallbackToneMode) {
        setInternalTranscriptOpen((prev) => !prev);
      }
    } else {
      setInternalTranscriptOpen((prev) => !prev);
    }
  };

  const sourceBadge = useMemo(() => {
    if (audio.sourceKind === 'real-audio') {
      return {
        label: 'Audio Gốc Offline',
        cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      };
    }
    if (audio.sourceKind === 'speech-tts') {
      return {
        label: 'Giọng Đọc Local (TTS)',
        cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
      };
    }
    return {
      label: 'Cue WAV Offline (0 giọng TTS)',
      cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    };
  }, [audio.sourceKind]);

  const safeDuration = Math.max(0.1, audio.duration || 1);

  return (
    <div
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/75 ${
        compact ? 'p-3 space-y-2.5' : 'p-4 space-y-3'
      } min-w-0`}
    >
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
            <Headphones className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>Listening Audio • Part {question.part}</span>
          </span>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${sourceBadge.cls}`}
          >
            {sourceBadge.label}
          </span>
        </div>

        {/* Blind Mode / Transcript Toggle */}
        <button
          type="button"
          onClick={handleToggleTranscript}
          className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-colors ${
            isTranscriptVisible
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-500'
          }`}
        >
          {isTranscriptVisible ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Ẩn Transcript</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Xem Transcript</span>
            </>
          )}
        </button>
      </div>

      {/* Tier-3 Fallback Notice */}
      {audio.isFallbackToneMode && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Chế độ Cue WAV dự phòng:</strong> Trình duyệt hiện không có giọng đọc TTS cài sẵn và câu này chưa gắn file MP3/WAV riêng. Đã tự động bật âm thanh nhịp cue offline + mở sẵn Transcript bên dưới để bạn luyện không bị gián đoạn.
          </div>
        </div>
      )}

      {audio.error && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
          {audio.error}
        </div>
      )}

      {/* Primary Transport + Progress Slider */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={audio.togglePlay}
              aria-label={audio.isPlaying ? 'Tạm dừng' : 'Phát audio'}
              className="min-h-[40px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-all"
            >
              {audio.isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>{audio.isPaused ? 'Tiếp tục' : 'Nghe'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={audio.replay}
              title="Nghe lại từ đầu"
              aria-label="Nghe lại từ đầu"
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nghe lại</span>
            </button>

            <button
              type="button"
              onClick={() => audio.skipBy(-5)}
              title="Lùi 5 giây"
              aria-label="Lùi 5 giây"
              className="min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 transition-colors"
            >
              <SkipBack className="w-3.5 h-3.5" />
              <span>-5s</span>
            </button>

            <button
              type="button"
              onClick={() => audio.skipBy(5)}
              title="Tua 5 giây"
              aria-label="Tua 5 giây"
              className="min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 transition-colors"
            >
              <span>+5s</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Speed Pills */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
            <Volume2 className="w-3.5 h-3.5 text-slate-400 ml-1 mr-0.5 hidden sm:block" />
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => audio.setRate(spd)}
                className={`min-h-[28px] px-2 rounded-lg text-[11px] font-bold transition-colors ${
                  audio.rate === spd
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Seek Bar + Clock */}
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 w-10 text-right shrink-0">
            {formatTimeMmSs(audio.currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={safeDuration}
            step={0.1}
            value={Math.min(safeDuration, audio.currentTime)}
            onChange={(e) => audio.seek(Number(e.target.value))}
            aria-label="Thanh tua audio"
            className="flex-1 h-2 rounded-full accent-indigo-600 cursor-pointer bg-slate-200 dark:bg-slate-800"
          />
          <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 w-10 shrink-0">
            {formatTimeMmSs(audio.duration)}
          </span>
        </div>
      </div>

      {/* Expandable Transcript + Clickable Shadowing Lines */}
      {isTranscriptVisible && segments.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <span>Transcript & Shadowing (chạm vào dòng để nghe đoạn đó)</span>
            </span>
            <span>{segments.length} câu</span>
          </div>

          <div
            className={`space-y-1.5 overflow-y-auto pr-1 ${
              compact ? 'max-h-36' : 'max-h-52'
            }`}
          >
            {segments.map((seg) => {
              const isActive = audio.activeLineIndex === seg.lineIndex;
              return (
                <button
                  key={`${seg.lineIndex}-${seg.startSec}`}
                  type="button"
                  onClick={() => {
                    audio.seek(seg.startSec);
                    if (!audio.isPlaying) {
                      audio.play();
                    }
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-xl text-xs leading-relaxed transition-colors border ${
                    isActive
                      ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-900 dark:text-indigo-100 font-semibold'
                      : 'bg-slate-50/70 dark:bg-slate-950/60 border-transparent hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {seg.speaker && (
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">
                          {seg.speaker}:
                        </span>
                      )}
                      <span>{seg.text}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 mt-0.5">
                      {formatTimeMmSs(seg.startSec)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
