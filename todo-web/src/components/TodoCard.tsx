import type { Todo } from "../types/types";
import { CheckCircle, Circle, Trash2 } from "lucide-react";
import { isOverdue } from "../utils/date";

type Props = {
  t: Todo;
  idx: number;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoCard({ t, idx, onToggle, onDelete }: Props) {
  const overdue = !t.isDone && isOverdue(t.dueAt);

  const StatusBadge = (
    t.isDone ? (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
        Done
      </span>
    ) : overdue ? (
      <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
        Overdue
      </span>
    ) : (
      <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700">
        Open
      </span>
    )
  );

  return (
    <article
      className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm"
      role="group"
      aria-label={`Task ${idx + 1}: ${t.title}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className={`truncate text-sm font-medium ${
              t.isDone ? "line-through text-gray-500" : "text-gray-900"
            }`}
            title={t.title}
          >
            {t.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-600">
            <div className="text-gray-700">
              {t.dueAt ? (
                <time dateTime={t.dueAt} title={new Date(t.dueAt).toLocaleString()}>
                  {new Date(t.dueAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              ) : (
                <span className="text-gray-400">No due date</span>
              )}
            </div>
            {StatusBadge}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => onToggle(t.id)}
            aria-label={t.isDone ? "Mark as incomplete" : "Mark as complete"}
            className="inline-flex h-9 w-9 items-center justify-center text-gray-700 transition-colors hover:bg-gray-50"
          >
            {t.isDone ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <Circle className="h-5 w-5 text-gray-500" />
            )}
          </button>
          <button
            onClick={() => onDelete(t.id)}
            aria-label={`Delete task: ${t.title}`}
            className="inline-flex h-9 w-9 items-center justify-center text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
