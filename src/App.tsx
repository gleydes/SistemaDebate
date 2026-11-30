import { useState, useRef, useEffect } from 'react';
import { useDrawSystem } from './hooks/useDrawSystem';
import { useTimer } from './hooks/useTimer';
import { ProjectionScreen } from './components/ProjectionScreen';
import { ModeratorPanel } from './components/ModeratorPanel';
import { Monitor, Gamepad2, Link2 } from 'lucide-react';

type View = 'projection' | 'moderator' | 'home';

function App() {
  const [view, setView] = useState<View>('home');
  const drawSystem = useDrawSystem();
  const timer = useTimer();

  // BroadcastChannel via ref (não causa re-render)
  const channelRef = useRef<BroadcastChannel | null>(null);

  // Inicializa o channel uma vez
  useEffect(() => {
    try {
      channelRef.current = new BroadcastChannel('senac-event');
    } catch {
      // BroadcastChannel não suportado - ignora silenciosamente
    }
    return () => {
      channelRef.current?.close();
    };
  }, []);

  // Broadcast a cada mudança de estado
  useEffect(() => {
    if (!channelRef.current) return;
    try {
      channelRef.current.postMessage({
        type: 'STATE_UPDATE',
        payload: {
          currentBlock: drawSystem.state.currentBlock,
          currentQuestion: drawSystem.state.currentQuestion,
          currentParticipant: drawSystem.state.currentParticipant,
          phase: drawSystem.state.phase,
          timerSeconds: timer.seconds,
          timerPercentage: timer.percentage,
          isWarning: timer.isWarning,
          isFinished: timer.isFinished,
        },
      });
    } catch {
      // ignora erros de serialização
    }
  }, [
    drawSystem.state.currentBlock,
    drawSystem.state.currentQuestion,
    drawSystem.state.currentParticipant,
    drawSystem.state.phase,
    timer.seconds,
    timer.percentage,
    timer.isWarning,
    timer.isFinished,
  ]);

  // Home Screen
  if (view === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center p-6">
        <div className="max-w-lg w-full">
          {/* Logo/Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-[#E63946] rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/30">
                <span className="text-white font-black text-3xl">S</span>
              </div>
            </div>
            <h1 className="text-4xl font-black text-white mb-2">Conectando Gerações</h1>
            <p className="text-xl text-white/60">Experiências e Oportunidades em TI</p>
            <div className="mt-4 w-16 h-1 bg-[#E63946] mx-auto rounded-full" />
            <p className="text-white/40 text-sm mt-4">Painel de Controle do Mediador</p>
          </div>

          {/* View Selection */}
          <div className="space-y-4">
            <button
              onClick={() => setView('projection')}
              className="w-full flex items-center gap-4 p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#457B9D]/20 flex items-center justify-center group-hover:bg-[#457B9D]/30 transition-colors">
                <Monitor size={28} className="text-[#457B9D]" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">Tela de Projeção</p>
                <p className="text-white/50 text-sm">Abra no projetor para o público ver</p>
              </div>
            </button>

            <button
              onClick={() => setView('moderator')}
              className="w-full flex items-center gap-4 p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#E63946]/20 flex items-center justify-center group-hover:bg-[#E63946]/30 transition-colors">
                <Gamepad2 size={28} className="text-[#E63946]" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">Painel do Mediador</p>
                <p className="text-white/50 text-sm">Use no seu dispositivo para controlar</p>
              </div>
            </button>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-5 bg-white/5 border border-white/10 rounded-2xl">
            <p className="text-white/60 text-sm font-medium mb-3 flex items-center gap-2">
              <Link2 size={14} />
              Como usar:
            </p>
            <ol className="text-white/40 text-sm space-y-2 list-decimal list-inside">
              <li>Abra a <strong className="text-white/60">Tela de Projeção</strong> no projetor</li>
              <li>Abra o <strong className="text-white/60">Painel do Mediador</strong> no seu dispositivo</li>
              <li>Ambas as telas sincronizam automaticamente</li>
              <li>Clique em "Sortear Tema" para começar!</li>
            </ol>
          </div>

          <p className="text-center text-white/20 text-xs mt-6">
            SENAC — Sistema de Mesa-Redonda v1.0
          </p>
        </div>
      </div>
    );
  }

  // Projection Screen
  if (view === 'projection') {
    return (
      <div className="relative">
        {/* Back button */}
        <button
          onClick={() => setView('home')}
          className="absolute top-4 right-4 z-50 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg text-white/70 text-sm transition-colors"
        >
          ← Voltar
        </button>
        <ProjectionScreen
          currentBlock={drawSystem.state.currentBlock}
          currentQuestion={drawSystem.state.currentQuestion}
          currentParticipant={drawSystem.state.currentParticipant}
          timerSeconds={timer.seconds}
          timerPercentage={timer.percentage}
          isWarning={timer.isWarning}
          isFinished={timer.isFinished}
          phase={drawSystem.state.phase}
        />
      </div>
    );
  }

  // Moderator Panel
  return (
    <div className="relative">
      {/* Back button */}
      <button
        onClick={() => setView('home')}
        className="fixed top-4 right-4 z-50 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg text-white/70 text-sm transition-colors"
      >
        ← Voltar
      </button>
      <ModeratorPanel
        currentBlock={drawSystem.state.currentBlock}
        currentQuestion={drawSystem.state.currentQuestion}
        currentParticipant={drawSystem.state.currentParticipant}
        phase={drawSystem.state.phase}
        needsParticipantDraw={drawSystem.needsParticipantDraw}
        showExhaustedAlert={drawSystem.state.showExhaustedAlert}
        allBlocksUsed={drawSystem.state.allBlocksUsed}
        usedBlocks={drawSystem.state.usedBlocks}
        usedQuestionsByBlock={drawSystem.state.usedQuestionsByBlock}
        timerSeconds={timer.seconds}
        timerRunning={timer.isRunning}
        timerWarning={timer.isWarning}
        timerFinished={timer.isFinished}
        blocks={drawSystem.blocks}
        onDrawBlock={drawSystem.drawBlock}
        onDrawQuestion={drawSystem.drawQuestion}
        onDrawParticipant={drawSystem.drawParticipant}
        onNextBlock={drawSystem.nextBlock}
        onResetAll={drawSystem.resetAll}
        onStartTimer={timer.start}
        onPauseTimer={timer.pause}
        onResumeTimer={timer.resume}
        onResetTimer={timer.reset}
      />
    </div>
  );
}

export default App;
