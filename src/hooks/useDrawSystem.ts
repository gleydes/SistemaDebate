import { useState, useCallback, useRef } from 'react';
import { Block, Question, Participant, ParticipantProfile } from '../types';
import { blocks, participants } from '../data/eventData';

/**
 * Fisher-Yates Shuffle - Algoritmo de embaralhamento sem viés
 */
function fisherYatesShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export type Phase = 'idle' | 'block-selected' | 'question-selected' | 'participant-selected';

export interface DrawState {
  currentBlock: Block | null;
  currentQuestion: Question | null;
  currentParticipant: Participant | null;
  phase: Phase;
  usedQuestionsByBlock: Record<string, string[]>;
  usedParticipantsInRound: string[];
  allBlocksUsed: boolean;
  usedBlocks: string[];
  showExhaustedAlert: boolean;
}

export function useDrawSystem() {
  const [state, setState] = useState<DrawState>({
    currentBlock: null,
    currentQuestion: null,
    currentParticipant: null,
    phase: 'idle',
    usedQuestionsByBlock: {},
    usedParticipantsInRound: [],
    allBlocksUsed: false,
    usedBlocks: [],
    showExhaustedAlert: false,
  });

  // Pool de embaralhamento por bloco
  const shuffledPoolsRef = useRef<Record<string, string[]>>({});

  const drawBlock = useCallback(() => {
    setState(prev => {
      const availableBlocks = blocks.filter(b => !prev.usedBlocks.includes(b.id));
      
      if (availableBlocks.length === 0) {
        return { ...prev, allBlocksUsed: true };
      }

      const selectedBlock = availableBlocks[Math.floor(Math.random() * availableBlocks.length)];
      
      // Inicializa pool embaralhado para este bloco
      if (!shuffledPoolsRef.current[selectedBlock.id]) {
        shuffledPoolsRef.current[selectedBlock.id] = fisherYatesShuffle(
          selectedBlock.questions.map(q => q.id)
        );
      }

      return {
        ...prev,
        currentBlock: selectedBlock,
        currentQuestion: null,
        currentParticipant: null,
        phase: 'block-selected',
        usedBlocks: [...prev.usedBlocks, selectedBlock.id],
        showExhaustedAlert: false,
      };
    });
  }, []);

  const drawQuestion = useCallback(() => {
    setState(prev => {
      if (!prev.currentBlock) return prev;

      const blockId = prev.currentBlock.id;
      const usedInBlock = prev.usedQuestionsByBlock[blockId] || [];
      const pool = shuffledPoolsRef.current[blockId] || [];
      
      // Pega próximas perguntas do pool que ainda não foram usadas
      const available = pool.filter(qId => !usedInBlock.includes(qId));

      if (available.length === 0) {
        // Todas as perguntas do bloco foram usadas
        return { ...prev, showExhaustedAlert: true };
      }

      const nextQuestionId = available[0];
      const question = prev.currentBlock.questions.find(q => q.id === nextQuestionId);

      if (!question) return prev;

      const newUsedQuestions = {
        ...prev.usedQuestionsByBlock,
        [blockId]: [...usedInBlock, nextQuestionId],
      };

      return {
        ...prev,
        currentQuestion: question,
        currentParticipant: null,
        phase: 'question-selected',
        usedQuestionsByBlock: newUsedQuestions,
        showExhaustedAlert: false,
      };
    });
  }, []);

  const drawParticipant = useCallback(() => {
    setState(prev => {
      if (!prev.currentQuestion || !prev.currentBlock) return prev;

      const question = prev.currentQuestion;
      let eligibleParticipants: Participant[];

      // Filtra por perfil se a pergunta for direcionada
      if (question.targetProfile && question.targetProfile !== 'all') {
        eligibleParticipants = participants.filter(
          p => p.profile === (question.targetProfile as ParticipantProfile)
        );
      } else {
        eligibleParticipants = [...participants];
      }

      // Remove participantes já sorteados na rodada atual
      const availableParticipants = eligibleParticipants.filter(
        p => !prev.usedParticipantsInRound.includes(p.id)
      );

      let poolToUse = availableParticipants;
      let newUsedParticipants = [...prev.usedParticipantsInRound];

      // Se todos já foram sorteados, reseta a lista
      if (poolToUse.length === 0) {
        poolToUse = eligibleParticipants;
        newUsedParticipants = [];
      }

      const selected = poolToUse[Math.floor(Math.random() * poolToUse.length)];

      return {
        ...prev,
        currentParticipant: selected,
        phase: 'participant-selected',
        usedParticipantsInRound: [...newUsedParticipants, selected.id],
      };
    });
  }, []);

  const nextBlock = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentBlock: null,
      currentQuestion: null,
      currentParticipant: null,
      phase: 'idle',
      showExhaustedAlert: false,
    }));
  }, []);

  const resetAll = useCallback(() => {
    shuffledPoolsRef.current = {};
    setState({
      currentBlock: null,
      currentQuestion: null,
      currentParticipant: null,
      phase: 'idle',
      usedQuestionsByBlock: {},
      usedParticipantsInRound: [],
      allBlocksUsed: false,
      usedBlocks: [],
      showExhaustedAlert: false,
    });
  }, []);

  const needsParticipantDraw = state.currentQuestion?.type === 'direcionada' || 
                                state.currentQuestion?.type === 'debate' ||
                                state.currentQuestion?.type === 'provocativa';

  return {
    state,
    drawBlock,
    drawQuestion,
    drawParticipant,
    nextBlock,
    resetAll,
    needsParticipantDraw,
    blocks,
    participants,
  };
}
