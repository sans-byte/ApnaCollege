export interface Problem {
  _id: string;
  title: string;
  youtubeLink: string;
  practiceLink: string;
  articleLink: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Topic {
  _id: string;
  topicName: string;
  problems: Problem[];
}

export interface User {
  id: string;
  username: string;
  completedProblems: string[];
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface SheetResponse {
  topics: Topic[];
  userCompletedProblems: string[];
}</parameter>