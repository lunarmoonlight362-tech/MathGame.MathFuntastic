import { LevelConfig } from './types';

export const MAX_LEVELS = 10;
export const QUESTIONS_PER_LEVEL = 5;
export const INITIAL_LIVES = 3;

export const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1, description: "Gerbang Kerajaan", questionCount: 5 },
  { level: 2, description: "Jembatan Kayu", questionCount: 5 },
  { level: 3, description: "Taman Bunga", questionCount: 5 },
  { level: 4, description: "Hutan Pinus", questionCount: 5 },
  { level: 5, description: "Sungai Kristal", questionCount: 5 },
  { level: 6, description: "Bukit Berangin", questionCount: 5 },
  { level: 7, description: "Goa Beruang", questionCount: 5 },
  { level: 8, description: "Ladang Gandum", questionCount: 5 },
  { level: 9, description: "Benteng Luar", questionCount: 5 },
  { level: 10, description: "Istana Megah", questionCount: 5 },
];