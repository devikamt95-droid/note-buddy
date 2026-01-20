
export interface Note {
  id: string;
  title: string;
  subject: string;
  content: string;
  author: string;
  date: string;
  image?: string;
  tags: string[];
}

export enum Subject {
  MATH = 'Mathematics',
  SCIENCE = 'Science',
  HISTORY = 'History',
  LITERATURE = 'Literature',
  CS = 'Computer Science',
  OTHER = 'Other'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
