export function ErrorAlert({
  message,
}: {
  message: string;
}) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3"
    >
      <span className="text-sm text-red-900">{message}</span>
    </div>
  );
}
