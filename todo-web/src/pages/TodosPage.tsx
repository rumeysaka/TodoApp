import { useEffect, useState, useCallback, useMemo } from "react";
import type { CreateTodoDto, Todo } from "../types/types";
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  toggleDone,
} from "../services/todos";
import { ErrorAlert } from "../components/ErrorAlert";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { isOverdue } from "../utils/date";

type Filter = "all" | "open" | "overdue" | "done";

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const load = useCallback(async () => {
    setError("");
    const res = await fetchTodos();
    if (!res.ok) return setError(res.error);
    setTodos(res.data);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const onAdd = async (dto: CreateTodoDto) => {
    const res = await createTodo(dto);
    if (!res.ok) return res.error;
    setTodos((prev) => [res.data, ...prev]);
    return null;
  };

  const onToggle = async (id: number) => {
    setError("");
    const res = await toggleDone(id);
    if (!res.ok) return setError(res.error);
    setTodos((prev) => prev.map((t) => (t.id === id ? res.data : t)));
  };

  const onDelete = async (id: number) => {
    setError("");
    const res = await deleteTodo(id);
    if (!res.ok) return setError(res.error);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const isTodoOverdue = (t: Todo) => !t.isDone && isOverdue(t.dueAt);

  const counts = useMemo(() => {
    const open = todos.filter((t) => !t.isDone).length;
    const done = todos.filter((t) => t.isDone).length;
    const overdue = todos.filter(isTodoOverdue).length;
    return { all: todos.length, open, overdue, done };
  }, [todos]);

  const filtered = useMemo(() => {
    switch (filter) {
      case "open":
        return todos.filter((t) => !t.isDone);
      case "done":
        return todos.filter((t) => t.isDone);
      case "overdue":
        return todos.filter(isTodoOverdue);
      default:
        return todos;
    }
  }, [todos, filter]);
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4 py-10">
      <h1 className="flex inline-flex items-center text-4xl mb-4 font-bold">
        Your Todos
      </h1>

      <div className="mx-auto max-w-2xl space-y-4 p-4 card shadow-lg shadow-teal-950/30">
        {error && <ErrorAlert message={error} />}

        <TodoForm onAdd={onAdd} />

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={`btn btn-xs py-1 ${
              filter === "all" ? "btn-primary" : "btn-ghost"
            }`}
          >
            All <span className="ml-2">{counts.all}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter("open")}
            aria-pressed={filter === "open"}
            className={`btn btn-xs py-1 ${
              filter === "open" ? "btn-primary" : "btn-ghost"
            }`}
          >
            Open <span className="ml-2">{counts.open}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter("overdue")}
            aria-pressed={filter === "overdue"}
            className={`btn btn-xs py-1 ${
              filter === "overdue" ? "btn-primary" : "btn-ghost"
            }`}
          >
            Overdue <span className="ml-2">{counts.overdue}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter("done")}
            aria-pressed={filter === "done"}
            className={`btn btn-xs py-1 ${
              filter === "done" ? "btn-primary" : "btn-ghost"
            }`}
          >
            Done <span className="ml-2">{counts.done}</span>
          </button>
        </div>

        <TodoList items={filtered} onToggle={onToggle} onDelete={onDelete} />
      </div>
    </div>
  );
}
