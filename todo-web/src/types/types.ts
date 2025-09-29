export type Todo = {
  id: number;
  title: string;
  isDone: boolean;
  dueAt: string | null;
  createdAt: string;
};

export type CreateTodoDto = {
  title: string;
  dueAt: string | null;
};
