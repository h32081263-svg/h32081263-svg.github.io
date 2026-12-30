import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ToeicQuestion, TranscriptLine } from '../types/toeic';
import { getMediaBlobUrl } from './mediaDb';

export type AudioPlaybackRate = 0.85 | 1.0 | 1.15 | 1.25;
export type AudioSourceKind = 'real-audio' | 'speech-tts' | 'cue-wav' | 'none';

export interface AudioSessionState {
  isPlaying: boolean;
  isPaused: boolean;
  currentTime: number;
  duration: number;
  progressPct: number;
  rate: AudioPlaybackRate;
  sourceKind: AudioSourceKind;
  activeLineIndex: number;
  isFallbackToneMode: boolean;
  error: string | null;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  replay: () => void;
  seek: (timeSec: number) => void;
  skipBy: (deltaSec: number) => void;
  setRate: (rate: AudioPlaybackRate) => void;
  stop: () => void;
}

interface TtsSegment {
  lineIndex: number;
  speaker?: string;
  text: string;
  startSec: number;
  endSec: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Extract normalized transcript lines from a ToeicQuestion for TTS queuing and line highlighting.
 */
export function extractTranscriptSegments(question: ToeicQuestion): TtsSegment[] {
  let lines: TranscriptLine[] = [];

  if (question.transcriptLines && question.transcriptLines.length > 0) {
    lines = question.transcriptLines;
  } else if (question.transcript && question.transcript.trim().length > 0) {
    lines = question.transcript
      .split(/\n+|(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((text) => ({ speaker: '', text }));
  } else if (question.part <= 4 && question.options.length > 0) {
    const letters = ['A', 'B', 'C', 'D'];
    lines = question.options.map((opt, idx) => ({
      speaker: '',
      text: `${letters[idx] ?? ''}. ${opt}`,
    }));
  }

  let cursor = 0;
  return lines.map((line, lineIndex) => {
    const words = line.text.trim().split(/\s+/).filter(Boolean);
    const estDuration = Math.max(1.6, Number((words.length / 2.35 + 0.4).toFixed(2)));
    const seg: TtsSegment = {
      lineIndex,
      speaker: line.speaker || undefined,
      text: line.text.trim(),
      startSec: cursor,
      endSec: cursor + estDuration,
    };
    cursor += estDuration;
    return seg;
  });
}

/**
 * Generates a valid RIFF/WAVE 16-bit mono PCM audio Blob for guaranteed offline playback
 * when no recorded audio exists and Web Speech API has zero voices or errors.
 */
export function generateOfflineCueWavBlob(durationSec: number, seedText = 'toeic'): Blob {
  const safeDuration = clamp(Number.isFinite(durationSec) ? durationSec : 6, 1, 45);
  const sampleRate = 8000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const numSamples = Math.floor(safeDuration * sampleRate);
  const dataByteSize = numSamples * numChannels * (bitsPerSample / 8);
  const buffer = new ArrayBuffer(44 + dataByteSize);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // RIFF chunk descriptor
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataByteSize, true);
  writeStr(8, 'WAVE');

  // fmt sub-chunk
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM header size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true);
  view.setUint16(32, numChannels * (bitsPerSample / 8), true);
  view.setUint16(34, bitsPerSample, true);

  // data sub-chunk
  writeStr(36, 'data');
  view.setUint32(40, dataByteSize, true);

  // Deterministic gentle cue chimes at start + subtle soft pulse ticks every ~1.8s
  const seed = hashSeed(seedText);
  const baseFreq = 440 + (seed % 5) * 44; // Pleasant A4..C#5 pentatonic-ish cue
  const fifthFreq = baseFreq * 1.5;

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample = 0;

    // Opening double chime (0.0s .. 0.45s)
    if (t < 0.22) {
      const env = Math.sin((t / 0.22) * Math.PI);
      sample += Math.sin(2 * Math.PI * baseFreq * t) * 0.22 * env;
    } else if (t >= 0.24 && t < 0.5) {
      const localT = t - 0.24;
      const env = Math.sin((localT / 0.26) * Math.PI);
      sample += Math.sin(2 * Math.PI * fifthFreq * t) * 0.18 * env;
    } else {
      // Soft rhythmic cadence pulse every 1.8s so the learner hears active pacing
      const cyclePos = (t - 0.5) % 1.8;
      if (cyclePos < 0.08) {
        const env = Math.sin((cyclePos / 0.08) * Math.PI);
        sample += Math.sin(2 * Math.PI * baseFreq * 0.75 * t) * 0.04 * env;
      }
    }

    // Closing subtle chime near end
    if (safeDuration > 1.5 && t > safeDuration - 0.25) {
      const endPos = t - (safeDuration - 0.25);
      const env = Math.sin((endPos / 0.25) * Math.PI);
      sample += Math.sin(2 * Math.PI * baseFreq * t) * 0.1 * env;
    }

    const pcm = Math.round(clamp(sample, -1, 1) * 32767);
    view.setInt16(44 + i * 2, pcm, true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    return window.speechSynthesis.getVoices() ?? [];
  } catch {
    return [];
  }
}

function pickVoiceForSpeaker(
  voices: SpeechSynthesisVoice[],
  speaker?: string
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  const enVoices = voices.filter((v) => /^en/i.test(v.lang));
  const pool = enVoices.length > 0 ? enVoices : voices;

  if (speaker) {
    const s = speaker.toLowerCase();
    if (/woman|female|ms\.|mrs\.|announcer|receptionist/i.test(s)) {
      const v = pool.find((item) => /zira|hazel|susan|samantha|karen|female|gb/i.test(item.name));
      if (v) return v;
    }
    if (/man|male|mr\.|david|mark/i.test(s)) {
      const v = pool.find((item) => /david|mark|george|daniel|male/i.test(item.name));
      if (v) return v;
    }
  }
  return pool[0];
}

export function useToeicAudio(
  question: ToeicQuestion,
  options?: { audioUrlOverride?: string }
): AudioSessionState {
  const [resolvedBlobUrl, setResolvedBlobUrl] = useState<string | null>(null);
  const [voicesCount, setVoicesCount] = useState<number>(() => getAvailableVoices().length);
  const [realAudioFailed, setRealAudioFailed] = useState(false);
  const [ttsFailed, setTtsFailed] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRateState] = useState<AudioPlaybackRate>(1.0);
  const [activeLineIndex, setActiveLineIndex] = useState(-1);
  const [error, setError] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeRealUrlRef = useRef<string | null>(null);
  const cueWavUrlRef = useRef<string | null>(null);

  // Refs for TTS / virtual timer state
  const isPlayingRef = useRef(false);
  const isPausedRef = useRef(false);
  const currentTimeRef = useRef(0);
  const rateRef = useRef<AudioPlaybackRate>(1.0);
  const ttsRunIdRef = useRef(0);
  const ttsTickRef = useRef<number | null>(null);
  const keepAliveRef = useRef<number | null>(null);

  const segments = useMemo(() => extractTranscriptSegments(question), [question]);
  const estimatedDuration = useMemo(() => {
    if (
      question.audioStartSec !== undefined &&
      question.audioEndSec !== undefined &&
      question.audioEndSec > question.audioStartSec
    ) {
      return Number((question.audioEndSec - question.audioStartSec).toFixed(2));
    }
    if (segments.length > 0) {
      return Number(segments[segments.length - 1].endSec.toFixed(2));
    }
    return 8;
  }, [question.audioEndSec, question.audioStartSec, segments]);

  // Resolve IndexedDB blob URL if audioBlobId is specified
  useEffect(() => {
    let cancelled = false;
    setRealAudioFailed(false);
    setTtsFailed(false);
    setError(null);

    if (!question.audioBlobId) {
      setResolvedBlobUrl(null);
      return;
    }

    getMediaBlobUrl(question.audioBlobId)
      .then((url) => {
        if (!cancelled) setResolvedBlobUrl(url);
      })
      .catch(() => {
        if (!cancelled) setResolvedBlobUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [question.id, question.audioBlobId]);

  // Listen for async voice list loading in Chromium/Edge
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => setVoicesCount(getAvailableVoices().length);
    syncVoices();
    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', syncVoices);
      return () => synth.removeEventListener('voiceschanged', syncVoices);
    }
    return undefined;
  }, []);

  const realAudioUrl = useMemo(() => {
    if (realAudioFailed) return null;
    return options?.audioUrlOverride || question.audioUrl || resolvedBlobUrl || null;
  }, [options?.audioUrlOverride, question.audioUrl, resolvedBlobUrl, realAudioFailed]);

  const sourceKind: AudioSourceKind = useMemo(() => {
    if (realAudioUrl) return 'real-audio';
    if (
      !ttsFailed &&
      voicesCount > 0 &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      return 'speech-tts';
    }
    if (question.part <= 4 || Boolean(question.transcript) || segments.length > 0) {
      return 'cue-wav';
    }
    return 'none';
  }, [realAudioUrl, ttsFailed, voicesCount, question.part, question.transcript, segments.length]);

  const isFallbackToneMode = sourceKind === 'cue-wav';

  const clearTtsTimers = useCallback(() => {
    if (ttsTickRef.current !== null) {
      window.clearInterval(ttsTickRef.current);
      ttsTickRef.current = null;
    }
    if (keepAliveRef.current !== null) {
      window.clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  }, []);

  const cancelSpeechSynthesis = useCallback(() => {
    ttsRunIdRef.current += 1;
    clearTtsTimers();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }, [clearTtsTimers]);

  const findLineAtTime = useCallback(
    (t: number): number => {
      if (segments.length === 0) return -1;
      for (let i = 0; i < segments.length; i++) {
        if (t >= segments[i].startSec && t < segments[i].endSec) {
          return segments[i].lineIndex;
        }
      }
      return segments[segments.length - 1].lineIndex;
    },
    [segments]
  );

  // Sync refs
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  // Handle question / source switches cleanly, preserving continuous shared real-audio playback
  useEffect(() => {
    const prevRealUrl = activeRealUrlRef.current;
    const isSharedRealTrack =
      sourceKind === 'real-audio' && realAudioUrl !== null && realAudioUrl === prevRealUrl;

    if (!isSharedRealTrack) {
      cancelSpeechSynthesis();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      activeRealUrlRef.current = sourceKind === 'real-audio' ? realAudioUrl : null;
      currentTimeRef.current = 0;
      setCurrentTime(0);
      setIsPlaying(false);
      setIsPaused(false);
      setActiveLineIndex(-1);
      setDuration(estimatedDuration);
    } else {
      // Same shared track (e.g. Q32 -> Q33 -> Q34 in Part 3):
      // keep playing seamlessly without resetting to 0:00 unless outside segment window
      const audio = audioElRef.current;
      const startOffset = question.audioStartSec ?? 0;
      const endOffset = question.audioEndSec;
      if (audio) {
        if (
          audio.currentTime < startOffset - 0.5 ||
          (endOffset !== undefined && audio.currentTime > endOffset + 0.5)
        ) {
          audio.currentTime = startOffset;
        }
        const trackDur =
          Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : estimatedDuration;
        const winDur =
          endOffset !== undefined && endOffset > startOffset
            ? endOffset - startOffset
            : Math.max(1, trackDur - startOffset);
        setDuration(winDur);
        const rel = Math.max(0, audio.currentTime - startOffset);
        currentTimeRef.current = rel;
        setCurrentTime(rel);
      }
    }
  }, [
    question.id,
    question.audioStartSec,
    question.audioEndSec,
    sourceKind,
    realAudioUrl,
    estimatedDuration,
    cancelSpeechSynthesis,
  ]);

  // Revoke cue-wav URL when switching away or unmounting
  useEffect(() => {
    return () => {
      if (cueWavUrlRef.current && typeof URL !== 'undefined') {
        try {
          URL.revokeObjectURL(cueWavUrlRef.current);
        } catch {
          // ignore
        }
        cueWavUrlRef.current = null;
      }
    };
  }, [question.id, sourceKind]);

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      cancelSpeechSynthesis();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
    };
  }, [cancelSpeechSynthesis]);

  const ensureHtmlAudio = useCallback(
    (url: string, isCueWav: boolean): HTMLAudioElement => {
      let audio = audioElRef.current;
      if (!audio) {
        audio = new Audio();
        audio.preload = 'metadata';
        audioElRef.current = audio;
      }

      const startOffset = isCueWav ? 0 : (question.audioStartSec ?? 0);
      const endOffset = isCueWav ? undefined : question.audioEndSec;

      audio.onloadedmetadata = () => {
        const rawDur =
          Number.isFinite(audio!.duration) && audio!.duration > 0
            ? audio!.duration
            : estimatedDuration;
        const winDur =
          endOffset !== undefined && endOffset > startOffset
            ? endOffset - startOffset
            : Math.max(1, rawDur - startOffset);
        setDuration(winDur);
      };

      audio.ontimeupdate = () => {
        const rel = Math.max(0, audio!.currentTime - startOffset);
        currentTimeRef.current = rel;
        setCurrentTime(rel);
        setActiveLineIndex(findLineAtTime(rel));

        if (endOffset !== undefined && audio!.currentTime >= endOffset) {
          audio!.pause();
          setIsPlaying(false);
          setIsPaused(false);
          setActiveLineIndex(-1);
        }
      };

      audio.onended = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveLineIndex(-1);
      };

      audio.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
        if (!isCueWav) {
          setRealAudioFailed(true);
        } else {
          setError('Không thể khởi tạo âm thanh cue offline trên trình duyệt này.');
        }
      };

      if (audio.getAttribute('data-source-url') !== url) {
        audio.setAttribute('data-source-url', url);
        audio.src = url;
        audio.playbackRate = rateRef.current;
        if (startOffset > 0) {
          try {
            audio.currentTime = startOffset;
          } catch {
            // will seek on play
          }
        }
      }

      return audio;
    },
    [question.audioStartSec, question.audioEndSec, estimatedDuration, findLineAtTime]
  );

  const startSpeechFromOffset = useCallback(
    (offsetSec: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setTtsFailed(true);
        return;
      }

      const voices = getAvailableVoices();
      if (voices.length === 0) {
        setTtsFailed(true);
        return;
      }

      cancelSpeechSynthesis();
      const runId = ttsRunIdRef.current;
      const synth = window.speechSynthesis;
      const totalDur = Math.max(1, estimatedDuration);
      const clampedOffset = clamp(offsetSec, 0, Math.max(0, totalDur - 0.1));

      currentTimeRef.current = clampedOffset;
      setCurrentTime(clampedOffset);
      setDuration(totalDur);
      setIsPlaying(true);
      setIsPaused(false);
      setError(null);

      // Build remaining utterances from clampedOffset
      const startSegIdx = segments.findIndex((s) => s.endSec > clampedOffset);
      const effectiveSegments =
        startSegIdx >= 0 ? segments.slice(startSegIdx) : segments.slice(-1);

      if (effectiveSegments.length === 0) {
        setIsPlaying(false);
        return;
      }

      try {
        effectiveSegments.forEach((seg, idx) => {
          let textToSpeak = seg.text;
          if (idx === 0 && clampedOffset > seg.startSec) {
            const words = seg.text.split(/\s+/).filter(Boolean);
            const segLen = Math.max(0.5, seg.endSec - seg.startSec);
            const frac = clamp((clampedOffset - seg.startSec) / segLen, 0, 0.9);
            const wordOffset = Math.floor(frac * words.length);
            textToSpeak = words.slice(wordOffset).join(' ') || seg.text;
          }

          const utter = new SpeechSynthesisUtterance(textToSpeak);
          utter.lang = 'en-US';
          utter.rate = rateRef.current;
          const chosenVoice = pickVoiceForSpeaker(voices, seg.speaker);
          if (chosenVoice) utter.voice = chosenVoice;

          utter.onstart = () => {
            if (ttsRunIdRef.current !== runId) return;
            setActiveLineIndex(seg.lineIndex);
          };

          utter.onerror = () => {
            if (ttsRunIdRef.current !== runId) return;
            // Only treat non-interrupted errors as TTS failure -> fallback to Tier 3
            setTtsFailed(true);
            clearTtsTimers();
            setIsPlaying(false);
            setIsPaused(false);
          };

          if (idx === effectiveSegments.length - 1) {
            utter.onend = () => {
              if (ttsRunIdRef.current !== runId) return;
              clearTtsTimers();
              currentTimeRef.current = totalDur;
              setCurrentTime(totalDur);
              setIsPlaying(false);
              setIsPaused(false);
              setActiveLineIndex(-1);
            };
          }

          synth.speak(utter);
        });

        if (synth.paused) {
          synth.resume();
        }
      } catch {
        setTtsFailed(true);
        clearTtsTimers();
        setIsPlaying(false);
        return;
      }

      // Smooth progress & active-line tracking
      let lastTickMs = Date.now();
      ttsTickRef.current = window.setInterval(() => {
        if (ttsRunIdRef.current !== runId || !isPlayingRef.current) return;
        const nowMs = Date.now();
        const deltaSec = ((nowMs - lastTickMs) / 1000) * rateRef.current;
        lastTickMs = nowMs;
        const nextT = Math.min(totalDur, currentTimeRef.current + deltaSec);
        currentTimeRef.current = nextT;
        setCurrentTime(nextT);
        setActiveLineIndex(findLineAtTime(nextT));
      }, 120);

      // 12s Chrome/Edge SpeechSynthesis keep-alive prevents silent 15s cutoff
      keepAliveRef.current = window.setInterval(() => {
        if (ttsRunIdRef.current !== runId) return;
        try {
          if (synth.speaking && !isPausedRef.current) {
            synth.pause();
            synth.resume();
          }
        } catch {
          // ignore
        }
      }, 12000);
    },
    [cancelSpeechSynthesis, clearTtsTimers, estimatedDuration, findLineAtTime, segments]
  );

  const startHtmlPlaybackFromOffset = useCallback(
    (offsetSec: number, useCueWav: boolean) => {
      let targetUrl = realAudioUrl;
      if (useCueWav) {
        if (!cueWavUrlRef.current) {
          const blob = generateOfflineCueWavBlob(
            estimatedDuration,
            `${question.id}-${question.transcript ?? question.prompt}`
          );
          if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            cueWavUrlRef.current = URL.createObjectURL(blob);
          }
        }
        targetUrl = cueWavUrlRef.current;
      }

      if (!targetUrl) {
        // Minimal environment (e.g. test without URL.createObjectURL): run virtual timer
        const totalDur = Math.max(1, estimatedDuration);
        const clamped = clamp(offsetSec, 0, totalDur);
        currentTimeRef.current = clamped;
        setCurrentTime(clamped);
        setDuration(totalDur);
        setIsPlaying(true);
        setIsPaused(false);
        return;
      }

      const audio = ensureHtmlAudio(targetUrl, useCueWav);
      const baseStart = useCueWav ? 0 : (question.audioStartSec ?? 0);
      const safeRel = clamp(offsetSec, 0, Math.max(0.5, estimatedDuration));

      audio.playbackRate = rateRef.current;
      try {
        audio.currentTime = baseStart + safeRel;
      } catch {
        // ignore if metadata not loaded yet
      }

      currentTimeRef.current = safeRel;
      setCurrentTime(safeRel);
      setIsPlaying(true);
      setIsPaused(false);
      setError(null);

      try {
        const playResult = audio.play();
        if (playResult && typeof playResult.catch === 'function') {
          playResult.catch(() => {
            if (!useCueWav) {
              setRealAudioFailed(true);
            }
          });
        }
      } catch {
        if (!useCueWav) {
          setRealAudioFailed(true);
        }
      }
    },
    [ensureHtmlAudio, estimatedDuration, question.audioStartSec, question.id, question.prompt, question.transcript, realAudioUrl]
  );

  const play = useCallback(() => {
    if (sourceKind === 'none') return;
    const startAt = currentTimeRef.current >= Math.max(0.5, duration - 0.15) ? 0 : currentTimeRef.current;

    if (sourceKind === 'real-audio') {
      startHtmlPlaybackFromOffset(startAt, false);
    } else if (sourceKind === 'speech-tts') {
      startSpeechFromOffset(startAt);
    } else {
      startHtmlPlaybackFromOffset(startAt, true);
    }
  }, [duration, sourceKind, startHtmlPlaybackFromOffset, startSpeechFromOffset]);

  const pause = useCallback(() => {
    if (sourceKind === 'speech-tts') {
      cancelSpeechSynthesis();
    } else if (audioElRef.current) {
      audioElRef.current.pause();
    }
    setIsPlaying(false);
    setIsPaused(true);
  }, [cancelSpeechSynthesis, sourceKind]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stop = useCallback(() => {
    cancelSpeechSynthesis();
    if (audioElRef.current) {
      audioElRef.current.pause();
      const baseStart = sourceKind === 'real-audio' ? (question.audioStartSec ?? 0) : 0;
      try {
        audioElRef.current.currentTime = baseStart;
      } catch {
        // ignore
      }
    }
    currentTimeRef.current = 0;
    setCurrentTime(0);
    setIsPlaying(false);
    setIsPaused(false);
    setActiveLineIndex(-1);
  }, [cancelSpeechSynthesis, question.audioStartSec, sourceKind]);

  const seek = useCallback(
    (timeSec: number) => {
      const totalDur = Math.max(1, duration || estimatedDuration);
      const clamped = clamp(timeSec, 0, totalDur);
      currentTimeRef.current = clamped;
      setCurrentTime(clamped);
      setActiveLineIndex(findLineAtTime(clamped));

      if (sourceKind === 'speech-tts') {
        if (isPlayingRef.current) {
          startSpeechFromOffset(clamped);
        } else {
          cancelSpeechSynthesis();
        }
      } else if (audioElRef.current && (sourceKind === 'real-audio' || sourceKind === 'cue-wav')) {
        const baseStart = sourceKind === 'real-audio' ? (question.audioStartSec ?? 0) : 0;
        try {
          audioElRef.current.currentTime = baseStart + clamped;
        } catch {
          // ignore
        }
      }
    },
    [
      cancelSpeechSynthesis,
      duration,
      estimatedDuration,
      findLineAtTime,
      question.audioStartSec,
      sourceKind,
      startSpeechFromOffset,
    ]
  );

  const skipBy = useCallback(
    (deltaSec: number) => {
      seek(currentTimeRef.current + deltaSec);
    },
    [seek]
  );

  const replay = useCallback(() => {
    currentTimeRef.current = 0;
    setCurrentTime(0);
    if (sourceKind === 'real-audio') {
      startHtmlPlaybackFromOffset(0, false);
    } else if (sourceKind === 'speech-tts') {
      startSpeechFromOffset(0);
    } else if (sourceKind === 'cue-wav') {
      startHtmlPlaybackFromOffset(0, true);
    }
  }, [sourceKind, startHtmlPlaybackFromOffset, startSpeechFromOffset]);

  const setRate = useCallback(
    (nextRate: AudioPlaybackRate) => {
      rateRef.current = nextRate;
      setRateState(nextRate);
      if (audioElRef.current) {
        audioElRef.current.playbackRate = nextRate;
      }
      if (sourceKind === 'speech-tts' && isPlayingRef.current) {
        startSpeechFromOffset(currentTimeRef.current);
      }
    },
    [sourceKind, startSpeechFromOffset]
  );

  const safeDuration = Math.max(0.1, duration || estimatedDuration);
  const progressPct = clamp(Math.round((currentTime / safeDuration) * 100), 0, 100);

  return {
    isPlaying,
    isPaused,
    currentTime,
    duration: duration || estimatedDuration,
    progressPct,
    rate,
    sourceKind,
    activeLineIndex,
    isFallbackToneMode,
    error,
    play,
    pause,
    togglePlay,
    replay,
    seek,
    skipBy,
    setRate,
    stop,
  };
}
