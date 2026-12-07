import React from 'react';
import {
  Flag,
  Trophy,
  BookOpen,
  Timer,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
} from 'lucide-react';
import { BoardTile, PawnOption } from '../data/boardData';

export interface PlayerState {
  id: number;
  name: string;
  pawn: PawnOption;
  position: number; // 1..24
  score: number;
  correctCount: number;
  challengeSuccessCount: number;
}

interface GameBoardProps {
  tiles: BoardTile[];
  players: PlayerState[];
  currentPlayerIndex: number;
  isMoving: boolean;
  onInspectTile?: (tile: BoardTile) => void;
}

// Urutan visual grid 6 kolom x 4 baris agar petak 1 di kiri-bawah dan petak 24 di kiri-atas (pola ular tangga)
const SERPENTINE_ORDER = [
  24, 23, 22, 21, 20, 19,
  13, 14, 15, 16, 17, 18,
  12, 11, 10,  9,  8,  7,
   1,  2,  3,  4,  5,  6,
];

function getDirectionArrow(tileId: number) {
  if (tileId === 24) return null;
  if (tileId === 6 || tileId === 12 || tileId === 18) {
    return <ArrowUp className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />;
  }
  const rowFromBottom = Math.floor((tileId - 1) / 6);
  const movesRight = rowFromBottom % 2 === 0;
  return movesRight ? (
    <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
  );
}

function getTileMeta(tile: BoardTile) {
  switch (tile.type) {
    case 'START':
      return {
        label: 'MULAI',
        containerClass: 'border-emerald-300 bg-emerald-50/90',
        headerTextClass: 'text-emerald-800',
        numberClass: 'text-emerald-700',
        icon: <Flag className="h-4 w-4 text-emerald-700" aria-hidden="true" />,
      };
    case 'FINISH':
      return {
        label: 'FINIS',
        containerClass: 'border-amber-400 bg-amber-50',
        headerTextClass: 'text-amber-900',
        numberClass: 'text-amber-700',
        icon: <Trophy className="h-4 w-4 text-amber-600" aria-hidden="true" />,
      };
    case 'TANTANGAN':
      return {
        label: 'AKSI',
        containerClass: 'border-orange-200 bg-orange-50/80',
        headerTextClass: 'text-orange-800',
        numberClass: 'text-orange-700',
        icon: <Timer className="h-4 w-4 text-orange-600" aria-hidden="true" />,
      };
    case 'TANGGA':
      return {
        label: `NAIK → ${tile.jumpTo}`,
        containerClass: 'border-teal-300 bg-teal-50/85',
        headerTextClass: 'text-teal-900',
        numberClass: 'text-teal-700',
        icon: <TrendingUp className="h-4 w-4 text-teal-700" aria-hidden="true" />,
      };
    case 'ULAR':
      return {
        label: `TURUN → ${tile.jumpTo}`,
        containerClass: 'border-rose-300 bg-rose-50/85',
        headerTextClass: 'text-rose-900',
        numberClass: 'text-rose-700',
        icon: <AlertTriangle className="h-4 w-4 text-rose-600" aria-hidden="true" />,
      };
    case 'KUIS':
    default:
      return {
        label: 'KUIS',
        containerClass: 'border-slate-200 bg-white',
        headerTextClass: 'text-sky-800',
        numberClass: 'text-slate-500',
        icon: <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />,
      };
  }
}

export const GameBoard: React.FC<GameBoardProps> = ({
  tiles,
  players,
  currentPlayerIndex,
  isMoving,
}) => {
  const tileMap = new Map(tiles.map((t) => [t.id, t]));
  const activePlayer = players[currentPlayerIndex];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Keterangan Legenda Petak (Teks bersih tanpa pill menumpuk) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            Papan Petualangan Nusantara (24 Petak)
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Ikuti arah panah dari Petak 1 (kiri bawah) menuju Petak 24 Finis (kiri atas)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-sky-600" /> Kuis (+10)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Timer className="h-3.5 w-3.5 text-orange-600" /> Aksi (+15)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-teal-700" /> Tangga Bonus
          </span>
          <span className="inline-flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-600" /> Zona Hati-Hati
          </span>
        </div>
      </div>

      {/* Grid Papan Ular Tangga 6x4 */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
        {SERPENTINE_ORDER.map((tileId) => {
          const tile = tileMap.get(tileId);
          if (!tile) return null;

          const meta = getTileMeta(tile);
          const directionArrow = getDirectionArrow(tile.id);
          const playersHere = players.filter((p) => p.position === tile.id);
          const hasActivePlayer = playersHere.some((p) => p.id === activePlayer?.id);

          return (
            <div
              key={tile.id}
              className={`relative flex min-h-[116px] flex-col justify-between rounded-xl border p-2.5 transition-all sm:min-h-[126px] ${
                meta.containerClass
              } ${
                hasActivePlayer
                  ? 'ring-2 ring-slate-900 ring-offset-1'
                  : ''
              }`}
            >
              {/* Baris Atas: Nomor Petak + Arah + Ikon Tipe */}
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <span
                    className={`font-mono text-sm font-bold tabular-nums ${meta.numberClass}`}
                  >
                    {String(tile.id).padStart(2, '0')}
                  </span>
                  {directionArrow}
                </div>
                <div className="flex items-center gap-1">
                  {meta.icon}
                  <span className={`text-[11px] font-bold tracking-tight ${meta.headerTextClass}`}>
                    {meta.label}
                  </span>
                </div>
              </div>

              {/* Tengah: Nama Wilayah Nusantara */}
              <div className="my-1">
                <p className="line-clamp-2 text-xs font-bold leading-snug text-slate-900 sm:text-[13px]">
                  {tile.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500">
                  {tile.regionHint}
                </p>
              </div>

              {/* Bawah: Pion Kelompok yang Berada di Petak Ini */}
              <div className="flex min-h-[30px] flex-wrap items-center gap-1 pt-1">
                {playersHere.map((player) => {
                  const isCurrent = player.id === activePlayer?.id;
                  return (
                    <div
                      key={player.id}
                      title={`${player.name} (${player.score} poin)`}
                      className={`inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-white shadow-xs transition-transform ${
                        isCurrent && isMoving ? 'animate-token-hop' : ''
                      } ${isCurrent ? 'ring-2 ring-slate-900' : ''}`}
                      style={{ backgroundColor: player.pawn.colorHex }}
                    >
                      <span className="text-sm leading-none" aria-hidden="true">
                        {player.pawn.emoji}
                      </span>
                      <span className="max-w-[54px] truncate text-[10px] font-bold">
                        {player.name.replace(/^Kelompok\s+/i, '')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
