import { motion, AnimatePresence } from 'framer-motion';
import { Block, Question, Participant } from '../types';
import { Clock } from 'lucide-react';

interface ProjectionScreenProps {
  currentBlock: Block | null;
  currentQuestion: Question | null;
  currentParticipant: Participant | null;
  timerSeconds: number;
  timerPercentage: number;
  isWarning: boolean;
  isFinished: boolean;
  phase: string;
}

export function ProjectionScreen({
  currentBlock,
  currentQuestion,
  currentParticipant,
  timerSeconds,
  timerPercentage,
  isWarning,
  isFinished,
  phase,
}: ProjectionScreenProps) {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#E63946]/5 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#457B9D]/5 blur-3xl" />
        <div className="absolute top-[30%] left-[50%] w-[400px] h-[400px] rounded-full bg-[#2A9D8F]/5 blur-3xl" />
      </div>

      {/* SENAC Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-8 left-0 right-0 text-center z-10"
      >
        <div className="inline-flex items-center gap-3">
          <div className="w-12 h-12 bg-[#E63946] rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl">S</span>
          </div>
          <div className="text-left">
            <p className="text-white/60 text-sm font-medium tracking-wider uppercase">SENAC</p>
            <p className="text-white/40 text-xs">Conectando Gerações</p>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        <AnimatePresence mode="wait">
          {/* IDLE STATE */}
          {phase === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-black text-white mb-4"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Conectando Gerações
              </motion.h1>
              <p className="text-2xl text-white/60">Experiências e Oportunidades em TI</p>
              <div className="mt-8 w-24 h-1 bg-[#E63946] mx-auto rounded-full" />
            </motion.div>
          )}

          {/* BLOCK SELECTED */}
          {phase === 'block-selected' && currentBlock && (
            <motion.div
              key={`block-${currentBlock.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6"
                style={{ backgroundColor: currentBlock.color }}
              >
                <span className="text-white text-4xl font-black">{currentBlock.number}</span>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/50 text-lg uppercase tracking-widest mb-3"
              >
                Bloco {currentBlock.number}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-6xl font-bold text-white leading-tight"
              >
                {currentBlock.title}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm"
              >
                <Clock size={20} className="text-white/70" />
                <span className="text-white/70 text-lg">{currentBlock.duration} minutos</span>
              </motion.div>
            </motion.div>
          )}

          {/* QUESTION SELECTED */}
          {(phase === 'question-selected' || phase === 'participant-selected') && currentBlock && currentQuestion && (
            <motion.div
              key={`q-${currentQuestion.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center w-full"
            >
              {/* Block indicator */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-3 mb-8"
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: currentBlock.color }}
                />
                <span className="text-white/50 text-sm uppercase tracking-widest">
                  Bloco {currentBlock.number} — {currentBlock.title}
                </span>
              </motion.div>

              {/* Question Type Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-6"
              >
                <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm font-medium">
                  {currentQuestion.typeLabel}
                </span>
              </motion.div>

              {/* Question Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 mb-8"
              >
                <p className="text-2xl md:text-4xl text-white font-medium leading-relaxed">
                  "{currentQuestion.text}"
                </p>
              </motion.div>

              {/* Participant */}
              <AnimatePresence>
                {currentParticipant && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="mb-8"
                  >
                    <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E63946]/20 to-[#457B9D]/20 border border-white/20 backdrop-blur-sm">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E63946] to-[#457B9D] flex items-center justify-center">
                        <span className="text-white text-xl font-bold">
                          {currentParticipant.name.charAt(0)}
                        </span>
                      </div>
                      <div className="text-left">
                        <p className="text-white text-xl font-bold">{currentParticipant.name}</p>
                        <p className="text-white/60 text-sm">{currentParticipant.profileLabel}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Timer */}
              {timerSeconds > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-40 h-40">
                    {/* Circular progress */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={isWarning ? '#E63946' : isFinished ? '#E63946' : '#2A9D8F'}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - timerPercentage / 100)}`}
                        className="transition-all duration-1000 ease-linear"
                      />
                    </svg>
                    {/* Time display */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        key={timerSeconds}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        className={`text-4xl font-mono font-bold ${
                          isWarning ? 'text-[#E63946]' : isFinished ? 'text-[#E63946]' : 'text-white'
                        }`}
                      >
                        {formatTime(timerSeconds)}
                      </motion.span>
                    </div>
                  </div>
                  {isFinished && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[#E63946] text-lg font-bold mt-3 animate-pulse"
                    >
                      ⏰ TEMPO ESGOTADO!
                    </motion.p>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-white/30 text-sm">
          SENAC — Mesa-Redonda: Experiências e Oportunidades em TI
        </p>
      </div>
    </div>
  );
}
