import type { Todo } from "../types/types";
import { CheckCircle, Circle, Trash2 } from "lucide-react";
import { isOverdue } from "../utils/date";

type Props = {
  t: Todo;
  idx: number;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoTableRow({ t, idx, onToggle, onDelete }: Props) {
  const overdue = !t.isDone && isOverdue(t.dueAt);

  return (
    <tr className="hover:bg-gray-50 transition-colors whitespace-normal break-words">
      <td className="px-3 py-3 text-sm text-gray-500 font-mono">{idx + 1}</td>

      <td
        className={`px-3 py-3 text-sm  ${
          t.isDone ? "line-through text-gray-500" : "text-gray-900"
        }`}
      >
        <div className="max-w-[420px]">{t.title}</div>
      </td>

      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-700">
        {t.dueAt ? (
          <div className="flex flex-col">
            <span>{new Date(t.dueAt).toLocaleDateString()}</span>
            <span className="text-xs text-gray-500">
              {new Date(t.dueAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </td>

      <td className="px-3 py-3 text-center">
        {t.isDone ? (
          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">
            Done
          </span>
        ) : overdue ? (
          <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
            Overdue
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-700">
            Open
          </span>
        )}
      </td>

      <td className="px-3 py-3">
        <div className="flex justify-center gap-2">
          <button
            onClick={() => onToggle(t.id)}
            aria-label={
              t.isDone
                ? `Mark as incomplete: ${t.title}`
                : `Mark as complete: ${t.title}`
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-md p-1 text-xs font-medium transition-colors hover:bg-gray-100"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md p-1 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}
