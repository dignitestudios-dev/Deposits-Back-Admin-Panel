// Shown when a table has no rows.
// `filtered` = a search or filter is active, so the user is told how to recover.
export default function EmptyState({ filtered = false, message }) {
  const text =
    message ||
    (filtered
      ? "No matching records found. Try changing your search or filter."
      : "No data available.");
  return (
    <div className="flex items-center justify-center py-16 text-center">
      <p className="text-[14px] text-[#565656]">{text}</p>
    </div>
  );
}
