// Title on the left, search and filters on the right. Used above every list.
export default function ListToolbar({ title, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="section-title">
        <span className="h-5 w-1.5 rounded-full bg-brand-600" />
        {title}
      </p>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  );
}
