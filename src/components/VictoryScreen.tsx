import React, { useState } from 'react';
import { Trophy, RotateCcw, Settings, Medal } from 'lucide-react';
import { PlayerState } from './GameBoard';
import { TOPIC_LABELS, TopicCategory } from '../data/boardData';

interface VictoryScreenProps {
  players: PlayerState[];
  topic: TopicCategory;
  finisherName?: string;
  onPlayAgain: () => void;
  onBackToSetup: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  players,
  topic,
  finisherName,
  onPlayAgain,
  onBackToSetup,
}) => {
  const [imgError, setImgError] = useState(false);

  // Urutkan peringkat berdasarkan poin tertinggi, lalu posisi petak terjauh
  const rankedPlayers = [...players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.position - a.position;
  });

  const winner = rankedPlayers[0];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 md:items-stretch">
          {/* Kiri: Ilustrasi Trofi Kemenangan */}
          <div className="flex flex-col items-center justify-center bg-amber-50/70 p-6 md:col-span-5">
            <div className="aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-xs">
              {!imgError ? (
                <img
                  src="/src/assets/images/nusantara_trophy_podium_1796610127147.jpg"
                  alt="Trofi Emas Juara Petualangan IPS Nusantara"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-amber-100 text-amber-600">
                  <Trophy className="h-20 w-20" />
                </div>
              )}
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs font-bold tracking-wide text-amber-800">
                Juara 1 Petualangan IPS Nusantara
              </p>
              <h1 className="font-display mt-1 flex items-center justify-center gap-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                <span aria-hidden="true">{winner?.pawn.emoji}</span>
                <span>{winner?.name}</span>
              </h1>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums text-emerald-700">
                {winner?.score} Poin Total
              </p>
              {finisherName && (
                <p className="mt-2 text-xs text-slate-600">
                  {finisherName} berhasil mencapai garis finis Petak 24!
                </p>
              )}
            </div>
          </div>

          {/* Kanan: Papan Peringkat Akhir (Leaderboard) */}
          <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Papan Peringkat Akhir
                  </h2>
                  <p className="text-xs text-slate-500">
                    Topik: {TOPIC_LABELS[topic].title} · Diurutkan berdasarkan poin tertinggi
                  </p>
                </div>
              </div>

              <ol className="mt-4 space-y-3">
                {rankedPlayers.map((player, index) => {
                  const rank = index + 1;
                  const isFirst = rank === 1;
                  return (
                    <li
                      key={player.id}
                      className={`flex items-center justify-between gap-4 rounded-xl border p-3.5 ${
                        isFirst
                          ? 'border-amber-300 bg-amber-50/70'
                          : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                            isFirst
                              ? 'bg-amber-500 text-white'
                              : rank === 2
                                ? 'bg-slate-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isFirst ? <Medal className="h-5 w-5" /> : `#${rank}`}
                        </div>

                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl text-white"
                          style={{ backgroundColor: player.pawn.colorHex }}
                          aria-hidden="true"
                        >
                          {player.pawn.emoji}
                        </span>

                        <div className="min-w-0">
                          <p className="truncate text-base font-bold text-slate-900">
                            {player.name}
                          </p>
                          <p className="text-xs text-slate-600">
                            Petak {player.position}/24 · {player.correctCount} kuis benar · {player.challengeSuccessCount} aksi sukses
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-mono text-xl font-bold tabular-nums text-slate-900">
                          {player.score}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500">Poin</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onBackToSetup}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <Settings className="h-4 w-4" />
                <span>Ubah Kelompok / Topik</span>
              </button>
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Main Lagi</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
