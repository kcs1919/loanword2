export interface QuizItem {
  id: number;
  thai: string;
  answer: string;
}

export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED',
}
