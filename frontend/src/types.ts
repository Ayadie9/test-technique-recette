export interface Question {
  id: number;
  question: string;
  answer: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  questions: Question[];
}