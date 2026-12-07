import React from 'react';
import { Dices, ChevronRight, History } from 'lucide-react';
import { BoardTile } from '../data/boardData';
import { PlayerState } from './GameBoard';

export interface ActivityLogItem {
  id: string;
  message: string;
  timeLabel: string;
}

interface GameSidebarProps {
  players: PlayerState[];
  currentPlayerIndex: number;
  diceValue: number;
  isRolling: boolean;
  isMoving: boolean;
  hasActiveModal: boolean;
  currentTile?: BoardTile;
  logs: ActivityLogItem[];
  onRollDice: () => void;
}

// Koordinat titik mata dadu (1-6) dalam grid 3x3
const DICE_PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export const GameSidebar: React.FC<GameSidebarProps> = ({
  players,
  currentPlayerIndex,
  diceValue,
  isRolling,
  isMoving,
  hasActiveModal,
  currentTile,
  logs,
  onRollDice,
}) => {
  const activePlayer = players[currentPlayerIndex];
  const canRoll = !isRolling && !isMoving && !hasActiveModal;
  const pips = DICE_PIPS[diceValue] ?? DICE_PIPS[1];

  return (
    <aside className="flex flex-col gap-4">
      {/* 1. Panel Giliran Aktif & Dadu Virtual */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="text-xs font-semibold text-slate-500">Giliran Saat Ini</p>
            <h2 className="font-display mt-0.5 flex items-center gap-2 text-xl font-bold text-slate-900">
              <span aria-hidden="true">{activePlayer?.pawn.emoji}</span>
              <span className="truncate">{activePlayer?.name}</span>
            </h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Posisi</p>
            <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
              Petak {activePlayer?.position ?? 1}/24
            </p>
          </div>
        </div>

        {currentTile && (
          <p className="mt-2.5 text-xs text-slate-600">
            Lokasi sekarang: <strong className="text-slate-900">{currentTile.name}</strong>
          </p>
        )}

        {/* Dadu Visual & Tombol Kocok */}
        <div className="mt-4 flex items-center gap-4">
          <div
            className={`grid h-20 w-20 shrink-0 grid-cols-3 grid-rows-3 gap-1.5 rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 shadow-inner ${
              isRolling ? 'animate-dice-shake border-emerald-500 bg-emerald-50' : ''
            }`}
            aria-label={`Angka dadu ${diceValue}`}
          >
            {Array.from({ length: 9 }).map((_, idx) => {
              const showPip = pips.includes(idx);
              return (
                <span
                  key={idx}
                  className={`m-auto h-3 w-3 rounded-full transition-transform ${
                    showPip
                      ? diceValue === 6
                        ? 'bg-emerald-600 scale-105'
                        : 'bg-slate-900'
                      : 'bg-transparent'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex flex-1 flex-col gap-1.5">
            <button
              type="button"
              onClick={onRollDice}
              disabled={!canRoll}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-5 py-3 text-base font-bold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Dices className="h-5 w-5" />
              <span>
                {isRolling
                  ? 'Mengocok...'
                  : isMoving
                    ? 'Melangkah...'
                    : 'Kocok Dadu'}
              </span>
            </button>
            <p className="text-center text-[11px] font-medium text-slate-500">
              {canRoll
                ? 'Klik tombol atau tekan tombol Spasi'
                : 'Tunggu aksi selesai untuk giliran berikut'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Papan Skor Real-Time */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-bold text-slate-900">
            Papan Skor Kelompok
          </h3>
          <span className="text-xs font-medium text-slate-500">Real-Time</span>
        </div>

        <ul className="mt-3 divide-y divide-slate-100">
          {players.map((player, idx) => {
            const isTurn = idx === currentPlayerIndex;
            return (
              <li
                key={player.id}
                className={`flex items-center justify-between gap-3 py-2.5 ${
                  isTurn ? 'bg-emerald-50/70 -mx-2 rounded-xl px-2' : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg text-white shadow-xs"
                    style={{ backgroundColor: player.pawn.colorHex }}
                    aria-hidden="true"
                  >
                    {player.pawn.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {player.name}
                      </p>
                      {isTurn && (
                        <span className="inline-flex items-center text-xs font-bold text-emerald-700">
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          Giliran
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      Petak <span className="font-mono font-semibold tabular-nums">{player.position}</span> · {player.correctCount} kuis benar
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-mono text-lg font-bold tabular-nums text-slate-900">
                    {player.score}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">Poin</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Log Aktivitas Terakhir */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <History className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-900">
            Aktivitas Terakhir
          </h3>
        </div>

        {logs.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Permainan siap dimulai. Silakan kocok dadu pertama!
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {logs.slice(0, 5).map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-2 text-xs leading-relaxed text-slate-700"
              >
                <span>{item.message}</span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-slate-400">
                  {item.timeLabel}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
};
