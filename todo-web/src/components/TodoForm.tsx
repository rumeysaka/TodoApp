import { useState } from "react";
import * as yup from "yup";
import { ErrorAlert } from "../components/ErrorAlert";
import type { CreateTodoDto } from "../types/types";
import { toLocalInputNow } from "../utils/date";

type Props = { onAdd: (dto: CreateTodoDto) => Promise<string | null> };

const MIN_DT = toLocalInputNow();
const MAX_DT = "2099-12-31T23:59";

const schema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Title is required.")
    .min(11, "Task must be longer than 10 characters."),
  dueAt: yup
    .string()
    .nullable()
    .transform((v) => (v === "" ? null : v))
    .test("not-in-past", "Deadline cannot be in the past.", (value) => {
      if (!value) return true;
      const chosen = new Date(value);
      const now = new Date();
      now.setSeconds(0, 0);
      return chosen.getTime() >= now.getTime();
    }),
});
type FormValues = yup.InferType<typeof schema>;

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const values: FormValues = { title, dueAt: dueAt || null };

    try {
      schema.validateSync(values, { abortEarly: true });
    } catch (err: any) {
      setError(err?.errors?.[0] ?? "Invalid form.");
      return;
    }

    try {
      setSubmitting(true);
      const apiError = await onAdd({
        title: values.title.trim(),
        dueAt: values.dueAt ? new Date(values.dueAt).toISOString() : null,
      });
      setSubmitting(false);

      if (apiError) setError(apiError);
      else {
        setTitle("");
        setDueAt("");
      }
    } catch {
      setSubmitting(false);
      setError("Something went wrong.");
    }
  };

  return (
    <>
      <form
        onSubmit={submit}
        noValidate
        className="mb-4 space-y-2 sm:space-y-0 sm:flex sm:gap-2"
      >
        <div className="w-full">
          <input
            className="input w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task"
            aria-label="Enter new todo title"
          />
        </div>

        <div className="w-full sm:w-auto">
          <input
            type="datetime-local"
            className="input text-gray-500 text-sm w-full sm:w-auto sm:min-w-[200px]"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            min={MIN_DT}
            max={MAX_DT}
            step={60}
            aria-label="Set due date and time"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary text-xs w-full sm:w-auto disabled:opacity-60"
          disabled={submitting}
          aria-label="Add new todo"
        >
          {submitting ? "Adding…" : "Add"}
        </button>
      </form>

      {error && <ErrorAlert message={error} />}
    </>
  );
}
