export default function NotificationListSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden">
      <div className="grid grid-cols-4 gap-3 rounded-xl bg-ink-50 px-4 py-3.5">
        <div className="h-3 w-12 rounded bg-ink-200"></div>
        <div className="col-span-2 h-3 w-24 rounded bg-ink-200"></div>
        <div className="h-3 w-10 rounded bg-ink-200"></div>
      </div>
      {[...Array(5)].map((_, idx) => (
        <div key={idx} className="grid grid-cols-4 items-center gap-3 border-b border-ink-100 px-4 py-4">
          <div className="h-4 w-24 rounded bg-ink-100"></div>
          <div className="col-span-2 h-4 w-3/4 rounded bg-ink-100"></div>
          <div className="h-4 w-16 rounded bg-ink-100"></div>
        </div>
      ))}
    </div>
  );
}
