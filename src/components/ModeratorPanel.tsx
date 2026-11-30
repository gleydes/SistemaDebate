import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shuffle, 
  Users, 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward, 
  MessageSquare,
  AlertTriangle,
  ChevronRight,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Block, Question, Participant } from '../types';

interface ModeratorPanelProps {
  currentBlock: Block | null;
  currentQuestion: Question | null;
  currentParticipant: Participant | null;
  phase: string;
  needsParticipantDraw: boolean;
  showExhaustedAlert: boolean;
  allBlocksUsed: boolean;
  usedBlocks: string[];
  usedQuestionsByBlock: Record<string, string[]>;
  timerSeconds: number;
  timerRunning: boolean;
  timerWarning: boolean;
  timerFinished: boolean;
  blocks: Block[];
  onDrawBlock: () => void;
  onDrawQuestion: () => void;
  onDrawParticipant: () => void;
  onNextBlock: () => void;
  onResetAll: () => void;
  onStartTimer: (seconds: number) => void;
  onPauseTimer: () => void;
  onResumeTimer: () => void;
  onResetTimer: () => void;
}

export function ModeratorPanel({
  currentBlock,
  currentQuestion,
  currentParticipant,
  phase,
  needsParticipantDraw,
  showExhaustedAlert,
  allBlocksUsed,
  usedBlocks,
  usedQuestionsByBlock,
  timerSeconds,
  timerRunning,
  timerWarning,
  timerFinished,
  blocks,
  onDrawBlock,
  onDrawQuestion,
  onDrawParticipant,
  onNextBlock,
  onResetAll,
  onStartTimer,
  onPauseTimer,
  onResumeTimer,
  onResetTimer,
}: ModeratorPanelProps) {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getBlockProgress = (blockId: string) => {
    const block = blocks.find(b => b.id === blockId);
    if (!block) return { used: 0, total: 0 };
    const used = usedQuestionsByBlock[blockId]?.length || 0;
    return { used, total: block.questions.length };
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">🎙️ Painel do Mediador</h1>
          <p className="text-gray-400 text-sm">Conectando Gerações — SENAC</p>
        </div>
        <button
          onClick={onResetAll}
          className="flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/40 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors text-sm"
        >
          <RotateCcw size={14} />
          Resetar Tudo
        </button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Block Status */}
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Bloco Atual</p>
          {currentBlock ? (
            <div>
              <p className="text-white font-bold text-lg">{currentBlock.title}</p>
              <p className="text-gray-400 text-sm">
                {getBlockProgress(currentBlock.id).used}/{getBlockProgress(currentBlock.id).total} perguntas usadas
              </p>
            </div>
          ) : (
            <p className="text-gray-500 italic">Nenhum bloco selecionado</p>
          )}
        </div>

        {/* Question Status */}
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Pergunta Atual</p>
          {currentQuestion ? (
            <div>
              <p className="text-white font-medium text-sm line-clamp-2">{currentQuestion.text.substring(0, 80)}...</p>
              <p className="text-gray-400 text-xs mt-1">{currentQuestion.typeLabel}</p>
            </div>
          ) : (
            <p className="text-gray-500 italic">Nenhuma pergunta sorteada</p>
          )}
        </div>

        {/* Participant Status */}
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Participante</p>
          {currentParticipant ? (
            <div>
              <p className="text-white font-bold">{currentParticipant.name}</p>
              <p className="text-gray-400 text-sm">{currentParticipant.profileLabel}</p>
            </div>
          ) : (
            <p className="text-gray-500 italic">Nenhum participante sorteado</p>
          )}
        </div>
      </div>

      {/* Main Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Draw Controls */}
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shuffle size={18} className="text-[#E63946]" />
            Controles de Sorteio
          </h2>
          
          <div className="space-y-3">
            {/* Sortear Bloco */}
            <button
              onClick={onDrawBlock}
              disabled={allBlocksUsed}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-bold text-lg transition-all ${
                allBlocksUsed
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#E63946] to-[#c62828] hover:from-[#ff4757] hover:to-[#E63946] text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Shuffle size={22} />
                Sortear Tema/Bloco
              </span>
              <ChevronRight size={20} />
            </button>

            {/* Sortear Pergunta */}
            <button
              onClick={onDrawQuestion}
              disabled={phase !== 'block-selected' && phase !== 'question-selected'}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-bold text-lg transition-all ${
                phase === 'block-selected' || phase === 'question-selected'
                  ? 'bg-gradient-to-r from-[#457B9D] to-[#2d5f7e] hover:from-[#5a9bc0] hover:to-[#457B9D] text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span className="flex items-center gap-3">
                <MessageSquare size={22} />
                Sortear Pergunta
              </span>
              <ChevronRight size={20} />
            </button>

            {/* Sortear Participante */}
            <button
              onClick={onDrawParticipant}
              disabled={phase !== 'question-selected' || !needsParticipantDraw}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-bold text-lg transition-all ${
                phase === 'question-selected' && needsParticipantDraw
                  ? 'bg-gradient-to-r from-[#2A9D8F] to-[#1e7a6e] hover:from-[#35b8a8] hover:to-[#2A9D8F] text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span className="flex items-center gap-3">
                <Users size={22} />
                Sortear Participante
              </span>
              <ChevronRight size={20} />
            </button>

            {/* Próximo Bloco */}
            <button
              onClick={onNextBlock}
              disabled={phase === 'idle'}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-bold text-lg transition-all ${
                phase !== 'idle'
                  ? 'bg-gradient-to-r from-[#F4A261] to-[#e08c4a] hover:from-[#ffb87a] hover:to-[#F4A261] text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span className="flex items-center gap-3">
                <SkipForward size={22} />
                Próximo Bloco
              </span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Clock size={18} className="text-[#2A9D8F]" />
            Cronômetro de Resposta
          </h2>

          {/* Timer Display */}
          <div className="text-center mb-5">
            <motion.div
              animate={timerWarning ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.5, repeat: timerWarning ? Infinity : 0 }}
              className={`text-6xl font-mono font-bold ${
                timerFinished ? 'text-red-500' : timerWarning ? 'text-yellow-400' : 'text-white'
              }`}
            >
              {formatTime(timerSeconds)}
            </motion.div>
            {timerFinished && (
              <p className="text-red-400 text-sm mt-1 font-bold animate-pulse">⏰ TEMPO ESGOTADO!</p>
            )}
          </div>

          {/* Quick Start Buttons */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[45, 60, 90].map(secs => (
              <button
                key={secs}
                onClick={() => onStartTimer(secs)}
                className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors"
              >
                {secs}s
              </button>
            ))}
          </div>

          {/* Timer Controls */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => timerRunning ? onPauseTimer() : onStartTimer(60)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold transition-all ${
                timerRunning
                  ? 'bg-yellow-600 hover:bg-yellow-500 text-white'
                  : 'bg-[#2A9D8F] hover:bg-[#35b8a8] text-white'
              }`}
            >
              {timerRunning ? <Pause size={18} /> : <Play size={18} />}
              {timerRunning ? 'Pausar' : 'Iniciar'}
            </button>
            <button
              onClick={onResumeTimer}
              disabled={!timerSeconds || timerRunning || timerSeconds === 0}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 rounded-xl font-bold transition-all"
            >
              <Play size={18} />
              Retomar
            </button>
            <button
              onClick={onResetTimer}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-all"
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Exhausted Alert */}
      <AnimatePresence>
        {showExhaustedAlert && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-yellow-600/20 border border-yellow-600/50 rounded-xl p-5 mb-6"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle size={24} className="text-yellow-400" />
              <div>
                <p className="text-yellow-200 font-bold text-lg">
                  Todas as perguntas deste bloco foram esgotadas!
                </p>
                <p className="text-yellow-400/80 text-sm">
                  Clique em "Próximo Bloco" para sortear um novo tema.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {allBlocksUsed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-600/20 border border-red-600/50 rounded-xl p-5 mb-6"
        >
          <div className="flex items-center gap-3">
            <XCircle size={24} className="text-red-400" />
            <div>
              <p className="text-red-200 font-bold text-lg">
                Todos os blocos foram utilizados!
              </p>
              <p className="text-red-400/80 text-sm">
                Clique em "Resetar Tudo" para reiniciar o sistema.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Blocks Overview */}
      <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <CheckCircle2 size={18} className="text-[#2A9D8F]" />
          Progresso dos Blocos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {blocks.map(block => {
            const progress = getBlockProgress(block.id);
            const isActive = currentBlock?.id === block.id;
            const isUsed = usedBlocks.includes(block.id);
            
            return (
              <div
                key={block.id}
                className={`p-3 rounded-lg border transition-all ${
                  isActive
                    ? 'border-white/40 bg-white/10'
                    : isUsed
                    ? 'border-gray-600 bg-gray-700/50'
                    : 'border-gray-700 bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: block.color }}
                  >
                    {block.number}
                  </div>
                  <span className="text-xs text-gray-400 truncate">{block.title.substring(0, 20)}...</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${progress.total > 0 ? (progress.used / progress.total) * 100 : 0}%`,
                      backgroundColor: block.color,
                    }}
                  />
                </div>
                <p className="text-gray-500 text-xs mt-1">
                  {progress.used}/{progress.total} perguntas
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="text-gray-500 text-sm">Fase atual:</span>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          phase === 'idle' ? 'bg-gray-700 text-gray-400' :
          phase === 'block-selected' ? 'bg-[#E63946]/20 text-[#E63946]' :
          phase === 'question-selected' ? 'bg-[#457B9D]/20 text-[#457B9D]' :
          'bg-[#2A9D8F]/20 text-[#2A9D8F]'
        }`}>
          {phase === 'idle' && '⏸ Aguardando'}
          {phase === 'block-selected' && '📋 Bloco Selecionado'}
          {phase === 'question-selected' && '❓ Pergunta Sorteada'}
          {phase === 'participant-selected' && '👤 Participante Selecionado'}
        </span>
      </div>
    </div>
  );
}
