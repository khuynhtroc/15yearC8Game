export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  hint?: string;
}

export interface Gift {
  id: number;
  name: string;
  icon: string;
  reward: string;
  condition: string;
  penalty: string;
  question: Question;
}

export interface Classmate {
  id: number;
  name: string;
  nickname: string;
  role: string;
  memory: string;
  gender: 'male' | 'female';
  // Coordinates in percentage (0-100) on the beach photo
  x: number;
  y: number;
  row: 'front' | 'middle' | 'back';
  inPhoto?: boolean;
  avatarUrl?: string;
}
