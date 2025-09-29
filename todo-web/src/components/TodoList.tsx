import type { Todo } from "../types/types";
import TodoCard from "./TodoCard";
import TodoTableRow from "./TodoTableRow";

type Props = {
  items: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoList({ items, onToggle, onDelete }: Props) {
  return (
    <>
      <div className="sm:hidden space-y-3">
        {items.map((t, i) => (
          <TodoCard
            key={t.id}
            t={t}
            idx={i}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>

      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full table-fixed">
          <thead>
            <tr className="text-left text-xs uppercase text-gray-500 ">
              <th className="px-3 py-2 w-10">#</th>
              <th className="px-3 py-2 w-56">
                Title
              </th>
              <th className="px-3 py-2 w-32">Due</th>
              <th className="px-3 py-2 text-center w-24">Status</th>
              <th className="px-3 py-2 text-center w-28">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((t, i) => (
              <TodoTableRow
                key={t.id}
                t={t}
                idx={i}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
