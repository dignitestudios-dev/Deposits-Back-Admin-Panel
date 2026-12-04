import { FiInbox } from "react-icons/fi";

// Shown when a table has no rows.
// `filtered` = a search or filter is active, so the user is told how to recover.
export default function EmptyState({ filtered = false, message }) {
  const text =
    message ||
    (filtered
      ? "No matching records found. Try changing your search or filter."
      : "No data available.");
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 text-ink-400">
        <FiInbox size={22} />
      </span>
      <p className="max-w-xs text-sm text-ink-500">{text}</p>
    </div>
  );
}
