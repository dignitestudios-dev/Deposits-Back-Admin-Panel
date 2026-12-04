import { useNavigate } from "react-router";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";

export default function BackBar() {
    const navigate = useNavigate();
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Go back"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-card transition hover:bg-ink-50"
      >
        <FiArrowLeft size={16} />
      </button>
      <nav className="flex items-center gap-1.5 text-sm">
        <span className="text-ink-500">Dashboard</span>
        <FiChevronRight size={14} className="text-ink-400" />
        <span className="text-ink-500">Users Details</span>
        <FiChevronRight size={14} className="text-ink-400" />
        <span className="font-medium text-ink-900">Properties</span>
      </nav>
    </div>
  );
}
