export enum Operator {
  ADD = '+',
  SUBTRACT = '-',
  MULTIPLY = 'x',
  DIVIDE = ':'
}

export enum GameState {
  INTRO = 'INTRO',
  PLAYING = 'PLAYING',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export interface Question {
  id: string;
  text: string; // The display text (e.g., "12 + 15" or word problem)
  answer: number;
  isWordProblem: boolean;
  // Context for hints
  operator?: Operator;
  operandA?: number;
  operandB?: number;
}

export interface LevelConfig {
  level: number;
  description: string;
  questionCount: number;
}

export interface PlayerState {
  currentLevel: number;
  score: number;
  lives: number; // Represents chances within a level
}