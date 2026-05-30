export interface Feedback {
  id: number;
  studentName: string;
  course: string;
  rating: number;
  comment: string;
}

export interface FeedbackInput {
  studentName: string;
  course: string;
  rating: number;
  comment: string;
}
