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

const PALETTES = {
  dashboard: {
    base: "px-4 py-1 rounded-full text-[13px] font-medium",
    success: "bg-[#E8FFF3] text-[#4CD964]",
    danger: "bg-[#FFE8E8] text-[#FF3B30]",
    warning: "bg-[#FFF4E5] text-[#FF9F1C]",
    neutral: "bg-gray-200 text-gray-700",
  },
  list: {
    base: "rounded-full px-4 py-1 font-semibold text-xs",
    success: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-600",
    warning: "bg-yellow-100 text-yellow-700",
    neutral: "bg-gray-200 text-gray-700",
  },
};

// Shows a status with a capital first letter and a matching colour.
export default function StatusBadge({ status, palette = "list" }) {
  if (!status) return <span>--</span>;
  const colors = PALETTES[palette] || PALETTES.list;
  const tone = TONE_BY_STATUS[String(status).toLowerCase()] || "neutral";
  return (
    <span className={`${colors.base} ${colors[tone]}`}>
      {formatStatus(status)}
    </span>
  );
}
