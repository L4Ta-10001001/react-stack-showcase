export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface AddTodoFormData {
  text: string;
}
