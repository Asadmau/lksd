import React, { useState } from 'react';
import { Play, Users, BookOpen, Compass, Sparkles, Award } from 'lucide-react';
import {
  PAWN_OPTIONS,
  PawnOption,
  TOPIC_LABELS,
  TopicCategory,
} from '../data/boardData';

export interface PlayerConfig {
  id: number;
  name: string;
  pawn: PawnOption;
}

interface SetupScreenProps {
  initialTopic: TopicCategory;
  onStartGame: (players: PlayerConfig[], topic: TopicCategory) => void;
}

const DEFAULT_NAMES = [
  'Kelompok Garuda',
  'Kelompok Komodo',
  'Kelompok Pinisi',
  'Kelompok Rafflesia',
];

export const SetupScreen: React.FC<SetupScreenProps> = ({
  initialTopic,
  onStartGame,
}) => {
  const [groupCount, setGroupCount] = useState<2 | 3 | 4>(2);
  const [selectedTopic, setSelectedTopic] = useState<TopicCategory>(initialTopic);
  const [imgError, setImgError] = useState(false);

  const [players, setPlayers] = useState<PlayerConfig[]>([
    { id: 1, name: DEFAULT_NAMES[0], pawn: PAWN_OPTIONS[0] },
    { id: 2, name: DEFAULT_NAMES[1], pawn: PAWN_OPTIONS[1] },
    { id: 3, name: DEFAULT_NAMES[2], pawn: PAWN_OPTIONS[2] },
    { id: 4, name: DEFAULT_NAMES[3], pawn: PAWN_OPTIONS[3] },
  ]);

  const activePlayers = players.slice(0, groupCount);

  const handleNameChange = (playerId: number, value: string) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, name: value } : p))
    );
  };

  const handlePawnSelect = (playerId: number, newPawn: PawnOption) => {
    setPlayers((prev) => {
      const currentOwner = prev.find(
        (p) => p.id !== playerId && p.pawn.id === newPawn.id
      );
      const oldPawn = prev.find((p) => p.id === playerId)?.pawn ?? PAWN_OPTIONS[0];

      return prev.map((p) => {
        if (p.id === playerId) {
          return { ...p, pawn: newPawn };
        }
        // Tukar otomatis jika ikon sudah dipakai kelompok lain agar pion tetap unik
        if (currentOwner && p.id === currentOwner.id) {
          return { ...p, pawn: oldPawn };
        }
        return p;
      });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPlayers = activePlayers.map((p, idx) => ({
      ...p,
      name: p.name.trim() || `Kelompok ${idx + 1}`,
    }));
    onStartGame(cleanedPlayers, selectedTopic);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Kolom Kiri: Visual Peta Nusantara & Ringkasan Mekanisme Permainan */}
        <section className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
          <div>
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-sky-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/nusantara_board_banner_1796610127770.jpg"
                  alt="Ilustrasi peta petualangan kepulauan Nusantara dengan Candi Borobudur, Rumah Gadang, dan Kapal Pinisi"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-500 to-emerald-600 p-6 text-white">
                  <Compass className="mb-2 h-12 w-12" />
                  <p className="font-display text-xl font-bold">Peta Petualangan Nusantara</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-semibold tracking-wide text-emerald-200">
                  Media Pembelajaran Interaktif · SD Kelas 4 & 5
                </p>
                <h1 className="font-display mt-1 text-2xl font-bold leading-tight text-balance sm:text-3xl">
                  Petualangan IPS Nusantara
                </h1>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-base leading-relaxed text-slate-600">
                Ajak seluruh kelas berpetualang melintasi 24 petak kepulauan Indonesia! Kocok dadu virtual, jawab kuis pilihan ganda, dan taklukkan tantangan kelompok langsung di depan kelas.
              </p>

              <div className="space-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Kuis IPS Kurikulum SD (+10 Poin)</h2>
                    <p className="text-sm text-slate-600">
                      Soal pilihan ganda A, B, C lengkap dengan penjelasan singkat untuk diskusi kelas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Tantangan Aksi 15 Detik (+15 Poin)</h2>
                    <p className="text-sm text-slate-600">
                      Aktivitas cepat di kelas bersama kelompok dengan penghitung waktu otomatis.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Papan Berkelok & Juara Poin</h2>
                    <p className="text-sm text-slate-600">
                      Waspadai zona hati-hati dan manfaatkan tangga bonus. Pemenang ditentukan oleh poin tertinggi saat garis finis dicapai.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-6 py-3.5 text-xs font-medium text-slate-500">
            Siap untuk layar proyektor kelas · Berjalan 100% di browser tanpa internet tambahan
          </div>
        </section>

        {/* Kolom Kanan: Pengaturan Kelompok & Topik Materi */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7"
        >
          <div className="space-y-6">
            {/* Pilih Topik Materi */}
            <div>
              <label className="block text-sm font-bold text-slate-900">
                1. Pilih Topik Materi IPS
              </label>
              <p className="mt-0.5 text-sm text-slate-500">
                Sesuaikan soal kuis dengan materi yang sedang dipelajari di kelas.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(Object.keys(TOPIC_LABELS) as TopicCategory[]).map((topicKey) => {
                  const active = selectedTopic === topicKey;
                  const info = TOPIC_LABELS[topicKey];
                  return (
                    <button
                      key={topicKey}
                      type="button"
                      onClick={() => setSelectedTopic(topicKey)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        active
                          ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-200'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-bold text-slate-900">
                        {info.title}
                      </span>
                      <span className="mt-1 text-xs leading-snug text-slate-600">
                        {info.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pilih Jumlah Kelompok */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Users className="h-4 w-4 text-emerald-700" />
                    <span>2. Jumlah Kelompok Siswa</span>
                  </label>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Pilih 2 hingga 4 kelompok untuk bermain bergantian.
                  </p>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                  {([2, 3, 4] as const).map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setGroupCount(count)}
                      className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        groupCount === count
                          ? 'bg-white text-emerald-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {count} Kelompok
                    </button>
                  ))}
                </div>
              </div>

              {/* Konfigurasi Nama & Pion Tiap Kelompok */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activePlayers.map((player, idx) => (
                  <div
                    key={player.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`group-name-${player.id}`}
                        className="text-xs font-bold text-slate-600"
                      >
                        Kelompok {idx + 1} · Pion {player.pawn.label}
                      </label>
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-base text-white shadow-xs"
                        style={{ backgroundColor: player.pawn.colorHex }}
                        aria-hidden="true"
                      >
                        {player.pawn.emoji}
                      </span>
                    </div>

                    <input
                      id={`group-name-${player.id}`}
                      type="text"
                      maxLength={22}
                      value={player.name}
                      onChange={(e) => handleNameChange(player.id, e.target.value)}
                      placeholder={`Nama Kelompok ${idx + 1}`}
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                    />

                    <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label={`Pilih pion untuk Kelompok ${idx + 1}`}>
                      {PAWN_OPTIONS.map((option) => {
                        const isSelected = player.pawn.id === option.id;
                        const usedByOther = activePlayers.some(
                          (other) => other.id !== player.id && other.pawn.id === option.id
                        );
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handlePawnSelect(player.id, option)}
                            title={
                              usedByOther
                                ? `${option.label} (Tukar dengan kelompok lain)`
                                : option.label
                            }
                            className={`flex h-9 w-9 items-center justify-center rounded-lg border text-lg transition-transform focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-600 ${
                              isSelected
                                ? 'scale-105 border-slate-900 bg-white ring-2 ring-emerald-500'
                                : usedByOther
                                  ? 'border-slate-200 bg-slate-100 opacity-55 hover:opacity-90'
                                  : 'border-slate-200 bg-white hover:border-slate-400'
                            }`}
                          >
                            {option.emoji}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Siap bermain dengan <strong className="text-slate-900">{groupCount} kelompok</strong> pada topik{' '}
              <strong className="text-emerald-700">{TOPIC_LABELS[selectedTopic].title}</strong>.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-3 text-base font-bold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Mulai Petualangan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
