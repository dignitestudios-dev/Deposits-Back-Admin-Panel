import { useLocation, useNavigate } from "react-router";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";

// Back bar for the tenant / landlord / property details pages.
// Goes back to the page the user came from (list, dashboard or block list).
// If the page was opened directly there is nothing to go back to, so it goes to `fallback`.
export default function BackBar({ label = "Users", title = "Users Details", fallback = "/dashboard" }) {
    const navigate = useNavigate();
    const location = useLocation();
    const goBack = () => {
      if (location.key !== "default") {
        navigate(-1);
      } else {
        navigate(fallback);
      }
    };
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={goBack}
        aria-label="Go back"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-card transition hover:bg-ink-50"
      >
        <FiArrowLeft size={16} />
      </button>
      <nav className="flex items-center gap-1.5 text-sm">
        <button type="button" onClick={() => navigate(fallback)} className="text-ink-500 hover:text-ink-900">{label}</button>
        <FiChevronRight size={14} className="text-ink-400" />
        <span className="font-medium text-ink-900">{title}</span>
      </nav>
    </div>
  );
}
