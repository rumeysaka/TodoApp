import type { CreateTodoDto, Todo } from "../types/types";
import { http, type ApiResult } from "./api";

export function fetchTodos(): Promise<ApiResult<Todo[]>> {
  return http.get<Todo[]>("/todos");
}

export function createTodo(dto: CreateTodoDto): Promise<ApiResult<Todo>> {
  return http.post<Todo>("/todos", dto);
}

export function toggleDone(id: number): Promise<ApiResult<Todo>> {
  return http.put<Todo>(`/todos/${id}/toggle-done`);
}

export function deleteTodo(id: number): Promise<ApiResult<void>> {
  return http.del<void>(`/todos/${id}`);
}
