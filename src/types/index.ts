// Tipos do sistema de mesa-redonda SENAC

export type ParticipantProfile = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Participant {
  id: string;
  name: string;
  profile: ParticipantProfile;
  profileLabel: string;
  avatar?: string;
}

export type QuestionType = 'principal' | 'direcionada' | 'debate' | 'provocativa' | 'aprofundamento';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  targetProfile?: ParticipantProfile | 'all';
  typeLabel: string;
}

export interface Block {
  id: string;
  number: number;
  title: string;
  duration: number; // em minutos
  questions: Question[];
  color: string;
}

export interface EventState {
  currentBlock: Block | null;
  currentQuestion: Question | null;
  currentParticipant: Participant | null;
  usedQuestions: Record<string, string[]>; // blockId -> questionIds usados
  usedParticipants: Record<string, string[]>; // blockId -> participantIds usados na rodada
  timerSeconds: number;
  timerRunning: boolean;
  phase: 'idle' | 'block-selected' | 'question-selected' | 'participant-selected';
}

export const PROFILE_LABELS: Record<ParticipantProfile, string> = {
  'A': 'Ingressante na universidade',
  'B': 'Estudante avançado na graduação',
  'C': 'Profissional em início de carreira',
  'D': 'Profissional com experiência',
  'E': 'Formado na universidade',
};

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  'principal': '🎯 Pergunta Principal (Mesa)',
  'direcionada': '🎯 Pergunta Direcionada',
  'debate': '💬 Debate (Concorda/Discorda)',
  'provocativa': '⚡ Pergunta Provocativa',
  'aprofundamento': '🔍 Aprofundamento/Reserva',
};
