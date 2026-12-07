import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Timer,
  Play,
  RotateCcw,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  X,
  BookOpen,
} from 'lucide-react';
import {
  BoardTile,
  ChallengeActivity,
  QuizQuestion,
  TOPIC_LABELS,
  questionBank,
} from '../data/boardData';
import { PlayerState } from './GameBoard';
import { soundManager } from '../utils/sound';

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

/* ============================================================================
 * 1. MODAL KUIS PILIHAN GANDA (A, B, C)
 * ============================================================================ */
interface QuizModalProps {
  tile: BoardTile;
  question: QuizQuestion;
  player: PlayerState;
  onComplete: (isCorrect: boolean) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  tile,
  question,
  player,
  onComplete,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const hasAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === question.correctIndex;

  const handleChoose = (idx: number) => {
    if (hasAnswered) return;
    setSelectedIdx(idx);
    if (idx === question.correctIndex) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
        {/* Keterangan Unboxed */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500">
          <span>
            Petak {tile.id} · {tile.name} · {TOPIC_LABELS[question.topic].title} · {question.grade}
          </span>
          <span className="text-slate-700">
            {player.pawn.emoji} {player.name}
          </span>
        </div>

        <h2
          id="quiz-modal-title"
          className="font-display mt-4 text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
        >
          {question.question}
        </h2>

        <div className="mt-5 space-y-3">
          {question.options.map((optionText, idx) => {
            const isThisSelected = selectedIdx === idx;
            const isThisCorrect = idx === question.correctIndex;

            let buttonStyle =
              'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/50';
            let badgeStyle = 'bg-slate-100 text-slate-700';

            if (hasAnswered) {
              if (isThisCorrect) {
                buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200';
                badgeStyle = 'bg-emerald-600 text-white';
              } else if (isThisSelected) {
                buttonStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                badgeStyle = 'bg-rose-600 text-white';
              } else {
                buttonStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-75';
                badgeStyle = 'bg-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleChoose(idx)}
                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${buttonStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${badgeStyle}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-base font-semibold leading-snug sm:text-lg">
                    {optionText}
                  </span>
                </div>

                {hasAnswered && isThisCorrect && (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                )}
                {hasAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="h-6 w-6 shrink-0 text-rose-600" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    <span className="text-sm font-bold text-emerald-800">
                      Jawaban Benar! Kelompok {player.name} mendapat +10 Poin
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />
                    <span className="text-sm font-bold text-rose-800">
                      Kurang Tepat (+0 Poin) · Jawaban benar adalah {OPTION_LETTERS[question.correctIndex]}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Penjelasan:</strong> {question.explanation}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onComplete(isCorrect)}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-2.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>Lanjutkan Giliran</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. MODAL TANTANGAN / AKTIVITAS KELAS (15 DETIK)
 * ============================================================================ */
interface ChallengeModalProps {
  tile: BoardTile;
  challenge: ChallengeActivity;
  player: PlayerState;
  onComplete: (success: boolean) => void;
}

export const ChallengeModal: React.FC<ChallengeModalProps> = ({
  tile,
  challenge,
  player,
  onComplete,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(challenge.durationSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next > 0 && next <= 5) {
          soundManager.playTick(true);
        } else if (next > 5) {
          soundManager.playTick(false);
        } else if (next === 0) {
          soundManager.playWrong();
          setTimerRunning(false);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timerRunning, secondsLeft]);

  const handleFinish = (success: boolean) => {
    setTimerRunning(false);
    if (success) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
    onComplete(success);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-modal-title"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500">
          <span>
            Petak {tile.id} · Aktivitas Kelas · +{challenge.points} Poin
          </span>
          <span className="text-slate-700">
            {player.pawn.emoji} {player.name}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 text-orange-700">
          <Timer className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-bold">{challenge.title}</span>
        </div>

        <h2
          id="challenge-modal-title"
          className="font-display mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
        >
          {challenge.instruction}
        </h2>

        {/* Pengatur Waktu 15 Detik */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <p className="text-xs font-semibold text-slate-500">Penghitung Waktu Kelas</p>
            <p
              className={`font-mono text-3xl font-bold tabular-nums ${
                secondsLeft === 0
                  ? 'text-rose-600'
                  : secondsLeft <= 5
                    ? 'text-orange-600'
                    : 'text-slate-900'
              }`}
            >
              {secondsLeft} detik
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              disabled={secondsLeft === 0}
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:bg-slate-300"
            >
              <Play className="h-4 w-4" />
              <span>{timerRunning ? 'Jeda' : 'Mulai Timer'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(challenge.durationSeconds);
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulang</span>
            </button>
          </div>
        </div>

        {/* Konfirmasi Guru / Moderator */}
        <div className="mt-6">
          <p className="mb-2.5 text-xs font-semibold text-slate-500">
            Penilaian Guru / Kelompok Lain:
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleFinish(true)}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-5 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>Berhasil (+{challenge.points} Poin)</span>
            </button>

            <button
              type="button"
              onClick={() => handleFinish(false)}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <XCircle className="h-5 w-5 text-slate-500" />
              <span>Belum Berhasil</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. MODAL EVENT TANGGA BONUS / ZONA HATI-HATI (ULAR)
 * ============================================================================ */
interface JumpModalProps {
  tile: BoardTile;
  player: PlayerState;
  onConfirmJump: () => void;
}

export const JumpModal: React.FC<JumpModalProps> = ({
  tile,
  player,
  onConfirmJump,
}) => {
  const isLadder = tile.type === 'TANGGA';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jump-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500">
          <span>
            Petak {tile.id} → Petak {tile.jumpTo}
          </span>
          <span className="text-slate-700">
            {player.pawn.emoji} {player.name}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              isLadder ? 'bg-teal-100 text-teal-700' : 'bg-rose-100 text-rose-700'
            }`}
          >
            {isLadder ? (
              <TrendingUp className="h-6 w-6" />
            ) : (
              <AlertTriangle className="h-6 w-6" />
            )}
          </div>
          <div>
            <p
              className={`text-xs font-bold ${
                isLadder ? 'text-teal-700' : 'text-rose-700'
              }`}
            >
              {isLadder ? 'Tangga Bonus Nusantara' : 'Zona Hati-Hati'}
            </p>
            <h2
              id="jump-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              {tile.name}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-base leading-relaxed text-slate-700">
          {tile.jumpMessage}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onConfirmJump}
            className={`inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl px-6 py-2.5 text-base font-bold text-white shadow-sm transition-colors ${
              isLadder
                ? 'bg-teal-600 hover:bg-teal-700'
                : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            <span>Pindah ke Petak {tile.jumpTo}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. MODAL PANDUAN GURU & DAFTAR BANK SOAL
 * ============================================================================ */
interface GuideModalProps {
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'rules' | 'questions'>('rules');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h2 id="guide-modal-title" className="font-display text-xl font-bold text-slate-900">
              Panduan & Bank Soal IPS Nusantara
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-slate-100 bg-slate-50 px-6 py-2.5">
          <button
            type="button"
            onClick={() => setTab('rules')}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors ${
              tab === 'rules'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Aturan Bermain
          </button>
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors ${
              tab === 'questions'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Daftar {questionBank.length} Soal IPS
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {tab === 'rules' ? (
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <div>
                <h3 className="font-bold text-slate-900">1. Giliran & Pergerakan Pion</h3>
                <p className="mt-1">
                  Setiap kelompok bergiliran mengocok dadu virtual. Pion akan melangkah satu petak demi satu petak mengikuti arah panah dari Petak 1 hingga Petak 24.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">2. Jenis Petak & Perolehan Poin</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>
                    <strong>Petak Kuis:</strong> Jawab soal pilihan ganda A, B, atau C. Jawaban benar mendapat <strong>+10 Poin</strong>.
                  </li>
                  <li>
                    <strong>Petak Aksi / Tantangan:</strong> Lakukan aktivitas kelompok langsung di kelas selama 15 detik. Jika berhasil, guru memberi <strong>+15 Poin</strong>.
                  </li>
                  <li>
                    <strong>Tangga Bonus:</strong> Pion naik otomatis ke petak lebih tinggi dan mendapat <strong>+5 Poin Bonus</strong>.
                  </li>
                  <li>
                    <strong>Zona Hati-Hati:</strong> Pion mundur otomatis ke petak sebelumnya.
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">3. Penentuan Juara</h3>
                <p className="mt-1">
                  Kelompok yang mencapai Petak 24 (Finis) mendapat <strong>+15 Poin Finis</strong> dan permainan berakhir. Juara 1 ditentukan oleh <strong>total poin tertinggi</strong> di akhir permainan!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {questionBank.map((q, index) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <p className="text-xs font-semibold text-slate-500">
                    Soal {index + 1} · {TOPIC_LABELS[q.topic].title} · {q.grade}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">{q.question}</p>
                  <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                    Kunci: {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{q.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
