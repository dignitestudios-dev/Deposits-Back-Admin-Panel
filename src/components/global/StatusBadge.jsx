import { formatStatus } from "../../lib/helpers";

const TONE_BY_STATUS = {
  active: "success",
  approved: "success",
  paid: "success",
  inactive: "danger",
  cancelled: "danger",
  rejected: "danger",
  unpaid: "danger",
  expired: "danger",
  past_due: "danger",
  pending: "warning",
  paused: "warning",
};

const TONES = {
  success: { chip: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "bg-emerald-500" },
  danger: { chip: "bg-red-50 text-red-700 ring-red-600/15", dot: "bg-red-500" },
  warning: { chip: "bg-amber-50 text-amber-700 ring-amber-600/20", dot: "bg-amber-500" },
  neutral: { chip: "bg-ink-100 text-ink-700 ring-ink-300/50", dot: "bg-ink-400" },
};

// Shows a status with a capital first letter and a matching colour.
// `palette` is kept so existing callers keep working; every table now shares one look.
// eslint-disable-next-line no-unused-vars
export default function StatusBadge({ status, palette }) {
  if (!status) return <span className="text-ink-400">--</span>;
  const tone = TONES[TONE_BY_STATUS[String(status).toLowerCase()] || "neutral"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${tone.chip}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {formatStatus(status)}
    </span>
  );
}
