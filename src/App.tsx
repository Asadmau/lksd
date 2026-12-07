import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import {
  boardTiles,
  BoardTile,
  ChallengeActivity,
  challengeBank,
  questionBank,
  QuizQuestion,
  TOPIC_LABELS,
  TopicCategory,
} from './data/boardData';
import { PlayerConfig, SetupScreen } from './components/SetupScreen';
import { GameBoard, PlayerState } from './components/GameBoard';
import { ActivityLogItem, GameSidebar } from './components/GameSidebar';
import {
  ChallengeModal,
  GuideModal,
  JumpModal,
  QuizModal,
} from './components/GameModals';
import { VictoryScreen } from './components/VictoryScreen';
import { soundManager } from './utils/sound';

type GamePhase = 'SETUP' | 'PLAYING' | 'GAME_OVER';

type ActiveModalState =
  | { kind: 'QUIZ'; tile: BoardTile; question: QuizQuestion }
  | { kind: 'CHALLENGE'; tile: BoardTile; challenge: ChallengeActivity }
  | { kind: 'JUMP'; tile: BoardTile }
  | null;

function formatClockTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('SETUP');
  const [topic, setTopic] = useState<TopicCategory>('semua');
  const [players, setPlayers] = useState<PlayerState[]>([]);
  const [lastConfigs, setLastConfigs] = useState<PlayerConfig[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModalState>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [logs, setLogs] = useState<ActivityLogItem[]>([]);
  const [finisherName, setFinisherName] = useState<string | undefined>(undefined);

  // Antrean soal & tantangan agar tidak berulang sebelum semua terpakai
  const usedQuizIdsRef = useRef<Set<string>>(new Set());
  const usedChallengeIdsRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const addLog = useCallback((message: string) => {
    setLogs((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message,
        timeLabel: formatClockTime(),
      },
      ...prev.slice(0, 14),
    ]);
  }, []);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundManager.setMuted(next);
  };

  const pickQuestionForTile = useCallback(
    (tile: BoardTile, activeTopic: TopicCategory): QuizQuestion => {
      const pool =
        activeTopic === 'semua'
          ? questionBank
          : questionBank.filter((q) => q.topic === activeTopic);

      // Jika topik adalah "semua" dan petak punya defaultQuizId yang belum dipakai, prioritaskan itu
      if (activeTopic === 'semua' && tile.defaultQuizId) {
        const preferred = pool.find(
          (q) => q.id === tile.defaultQuizId && !usedQuizIdsRef.current.has(q.id)
        );
        if (preferred) {
          usedQuizIdsRef.current.add(preferred.id);
          return preferred;
        }
      }

      let unused = pool.filter((q) => !usedQuizIdsRef.current.has(q.id));
      if (unused.length === 0) {
        // Reset daftar soal terpakai untuk topik aktif jika semua sudah keluar
        pool.forEach((q) => usedQuizIdsRef.current.delete(q.id));
        unused = pool;
      }

      const shuffled = shuffleIds(unused.map((q) => q.id));
      const picked = pool.find((q) => q.id === shuffled[0]) ?? questionBank[0];
      usedQuizIdsRef.current.add(picked.id);
      return picked;
    },
    []
  );

  const pickChallengeForTile = useCallback(
    (tile: BoardTile, activeTopic: TopicCategory): ChallengeActivity => {
      const topicPool =
        activeTopic === 'semua'
          ? challengeBank
          : challengeBank.filter((c) => c.topic === activeTopic);
      const pool = topicPool.length > 0 ? topicPool : challengeBank;

      if (tile.defaultChallengeId && activeTopic === 'semua') {
        const preferred = pool.find(
          (c) =>
            c.id === tile.defaultChallengeId &&
            !usedChallengeIdsRef.current.has(c.id)
        );
        if (preferred) {
          usedChallengeIdsRef.current.add(preferred.id);
          return preferred;
        }
      }

      let unused = pool.filter((c) => !usedChallengeIdsRef.current.has(c.id));
      if (unused.length === 0) {
        pool.forEach((c) => usedChallengeIdsRef.current.delete(c.id));
        unused = pool;
      }

      const picked = unused[Math.floor(Math.random() * unused.length)] ?? challengeBank[0];
      usedChallengeIdsRef.current.add(picked.id);
      return picked;
    },
    []
  );

  const startGame = (configs: PlayerConfig[], chosenTopic: TopicCategory) => {
    clearAllTimers();
    usedQuizIdsRef.current.clear();
    usedChallengeIdsRef.current.clear();

    const initialPlayers: PlayerState[] = configs.map((c) => ({
      id: c.id,
      name: c.name,
      pawn: c.pawn,
      position: 1,
      score: 0,
      correctCount: 0,
      challengeSuccessCount: 0,
    }));

    setLastConfigs(configs);
    setTopic(chosenTopic);
    setPlayers(initialPlayers);
    setCurrentPlayerIndex(0);
    setDiceValue(1);
    setIsRolling(false);
    setIsMoving(false);
    setActiveModal(null);
    setFinisherName(undefined);
    setLogs([
      {
        id: 'start',
        message: `Petualangan dimulai (${TOPIC_LABELS[chosenTopic].title})!`,
        timeLabel: formatClockTime(),
      },
    ]);
    setPhase('PLAYING');
  };

  const advanceTurn = useCallback(() => {
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
  }, [players.length]);

  const triggerFinish = useCallback(
    (winnerPlayer: PlayerState) => {
      const bonus = boardTiles.find((t) => t.id === 24)?.bonusPoints ?? 15;
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === winnerPlayer.id ? { ...p, score: p.score + bonus } : p
        )
      );
      setFinisherName(winnerPlayer.name);
      addLog(`🏁 ${winnerPlayer.name} mencapai Finis (+${bonus} Poin)!`);
      soundManager.playWin();
      setPhase('GAME_OVER');
    },
    [addLog]
  );

  const handleTileArrival = useCallback(
    (tileId: number, activePlayer: PlayerState) => {
      const tile = boardTiles.find((t) => t.id === tileId);
      if (!tile) {
        advanceTurn();
        return;
      }

      if (tile.type === 'FINISH') {
        triggerFinish({ ...activePlayer, position: 24 });
        return;
      }

      if (tile.type === 'TANGGA' || tile.type === 'ULAR') {
        if (tile.type === 'TANGGA') {
          soundManager.playBonus();
        } else {
          soundManager.playTrap();
        }
        setActiveModal({ kind: 'JUMP', tile });
        return;
      }

      if (tile.type === 'TANTANGAN') {
        const challenge = pickChallengeForTile(tile, topic);
        setActiveModal({ kind: 'CHALLENGE', tile, challenge });
        return;
      }

      if (tile.type === 'KUIS') {
        const question = pickQuestionForTile(tile, topic);
        setActiveModal({ kind: 'QUIZ', tile, question });
        return;
      }

      advanceTurn();
    },
    [advanceTurn, pickChallengeForTile, pickQuestionForTile, topic, triggerFinish]
  );

  const handleRollDice = useCallback(() => {
    if (phase !== 'PLAYING' || isRolling || isMoving || activeModal) return;

    const currentPlayer = players[currentPlayerIndex];
    if (!currentPlayer) return;

    setIsRolling(true);
    soundManager.playDiceRoll();

    // Animasi angka dadu acak sebelum berhenti di hasil akhir
    let tick = 0;
    const rollInterval = window.setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      tick += 1;
      if (tick >= 9) {
        window.clearInterval(rollInterval);
        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalRoll);
        setIsRolling(false);
        setIsMoving(true);

        const startPos = currentPlayer.position;
        const targetPos = Math.min(24, startPos + finalRoll);
        const totalSteps = targetPos - startPos;

        addLog(`${currentPlayer.pawn.emoji} ${currentPlayer.name} melempar dadu: ${finalRoll}`);

        if (totalSteps <= 0) {
          setIsMoving(false);
          handleTileArrival(targetPos, currentPlayer);
          return;
        }

        // Gerakkan pion satu kotak demi satu kotak secara bertahap
        for (let step = 1; step <= totalSteps; step += 1) {
          const tId = window.setTimeout(() => {
            const nextPos = startPos + step;
            soundManager.playStep(step - 1);
            setPlayers((prev) =>
              prev.map((p, idx) =>
                idx === currentPlayerIndex ? { ...p, position: nextPos } : p
              )
            );

            if (step === totalSteps) {
              const finishTimer = window.setTimeout(() => {
                setIsMoving(false);
                handleTileArrival(nextPos, { ...currentPlayer, position: nextPos });
              }, 260);
              timersRef.current.push(finishTimer);
            }
          }, step * 280);
          timersRef.current.push(tId);
        }
      }
    }, 75);

    timersRef.current.push(rollInterval);
  }, [
    activeModal,
    addLog,
    currentPlayerIndex,
    handleTileArrival,
    isMoving,
    isRolling,
    phase,
    players,
  ]);

  // Pintasan keyboard Spasi untuk mengocok dadu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        phase === 'PLAYING' &&
        !isRolling &&
        !isMoving &&
        !activeModal &&
        !showGuide
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
        e.preventDefault();
        handleRollDice();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, handleRollDice, isMoving, isRolling, phase, showGuide]);

  const handleQuizComplete = (isCorrect: boolean) => {
    const activePlayer = players[currentPlayerIndex];
    if (activePlayer) {
      if (isCorrect) {
        setPlayers((prev) =>
          prev.map((p, idx) =>
            idx === currentPlayerIndex
              ? { ...p, score: p.score + 10, correctCount: p.correctCount + 1 }
              : p
          )
        );
        addLog(`✅ ${activePlayer.name} menjawab benar (+10 Poin)`);
      } else {
        addLog(`📘 ${activePlayer.name} belajar soal baru (+0 Poin)`);
      }
    }
    setActiveModal(null);
    advanceTurn();
  };

  const handleChallengeComplete = (success: boolean, points: number) => {
    const activePlayer = players[currentPlayerIndex];
    if (activePlayer) {
      if (success) {
        setPlayers((prev) =>
          prev.map((p, idx) =>
            idx === currentPlayerIndex
              ? {
                  ...p,
                  score: p.score + points,
                  challengeSuccessCount: p.challengeSuccessCount + 1,
                }
              : p
          )
        );
        addLog(`⭐ ${activePlayer.name} sukses tantangan (+${points} Poin)`);
      } else {
        addLog(`⏱️ ${activePlayer.name} belum menyelesaikan tantangan`);
      }
    }
    setActiveModal(null);
    advanceTurn();
  };

  const handleJumpConfirm = (tile: BoardTile) => {
    const activePlayer = players[currentPlayerIndex];
    const destination = tile.jumpTo ?? tile.id;
    const bonus = tile.bonusPoints ?? 0;

    if (activePlayer) {
      setPlayers((prev) =>
        prev.map((p, idx) =>
          idx === currentPlayerIndex
            ? { ...p, position: destination, score: p.score + bonus }
            : p
        )
      );
      if (tile.type === 'TANGGA') {
        addLog(`🪜 ${activePlayer.name} naik ke Petak ${destination} (+${bonus} Poin)`);
      } else {
        addLog(`⚠️ ${activePlayer.name} mundur ke Petak ${destination}`);
      }
    }
    setActiveModal(null);
    advanceTurn();
  };

  const activePlayer = players[currentPlayerIndex];
  const currentTile = activePlayer
    ? boardTiles.find((t) => t.id === activePlayer.position)
    : undefined;

  return (
    <div className="min-h-screen bg-[#f4f7f9] text-slate-900 flex flex-col">
      {/* Top Bar 3-Zona: Brand Wordmark — Tautan Utilitas — 1 Aksi Utama */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => {
              if (phase !== 'SETUP') {
                clearAllTimers();
                setPhase('SETUP');
              }
            }}
            className="font-display whitespace-nowrap shrink-0 text-left text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
          >
            Petualangan IPS Nusantara
          </button>

          <nav className="flex items-center gap-5 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="whitespace-nowrap shrink-0 hover:text-slate-900 hover:underline underline-offset-4"
            >
              Aturan & Soal
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:text-slate-900"
              aria-label={isMuted ? 'Aktifkan suara' : 'Matikan suara'}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-rose-600" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              )}
              <span>{isMuted ? 'Suara Mati' : 'Suara Aktif'}</span>
            </button>
          </nav>

          <div className="shrink-0">
            {phase === 'SETUP' ? (
              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="whitespace-nowrap shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 sm:text-sm"
              >
                Panduan Guru
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  clearAllTimers();
                  setActiveModal(null);
                  setPhase('SETUP');
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pengaturan Baru</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1">
        {phase === 'SETUP' && (
          <SetupScreen initialTopic={topic} onStartGame={startGame} />
        )}

        {phase === 'PLAYING' && (
          <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <GameBoard
                  tiles={boardTiles}
                  players={players}
                  currentPlayerIndex={currentPlayerIndex}
                  isMoving={isMoving}
                />
              </div>

              <div className="lg:col-span-4">
                <GameSidebar
                  players={players}
                  currentPlayerIndex={currentPlayerIndex}
                  diceValue={diceValue}
                  isRolling={isRolling}
                  isMoving={isMoving}
                  hasActiveModal={activeModal !== null}
                  currentTile={currentTile}
                  logs={logs}
                  onRollDice={handleRollDice}
                />
              </div>
            </div>
          </div>
        )}

        {phase === 'GAME_OVER' && (
          <VictoryScreen
            players={players}
            topic={topic}
            finisherName={finisherName}
            onPlayAgain={() => startGame(lastConfigs, topic)}
            onBackToSetup={() => {
              clearAllTimers();
              setPhase('SETUP');
            }}
          />
        )}
      </main>

      {/* Modal Aktif Selama Permainan */}
      {activeModal?.kind === 'QUIZ' && activePlayer && (
        <QuizModal
          tile={activeModal.tile}
          question={activeModal.question}
          player={activePlayer}
          onComplete={handleQuizComplete}
        />
      )}

      {activeModal?.kind === 'CHALLENGE' && activePlayer && (
        <ChallengeModal
          tile={activeModal.tile}
          challenge={activeModal.challenge}
          player={activePlayer}
          onComplete={(ok) =>
            handleChallengeComplete(ok, activeModal.challenge.points)
          }
        />
      )}

      {activeModal?.kind === 'JUMP' && activePlayer && (
        <JumpModal
          tile={activeModal.tile}
          player={activePlayer}
          onConfirmJump={() => handleJumpConfirm(activeModal.tile)}
        />
      )}

      {showGuide && <GuideModal onClose={() => setShowGuide(false)} />}
    </div>
  );
}
