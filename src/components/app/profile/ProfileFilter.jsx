import { formatStatus } from "../../../lib/helpers";

const PROFILE_TABS = ["pending", "approved", "rejected"];

export default function ProfileFilter({ status, setStatus }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="page-title">Profile Review</h2>
        <p className="mt-0.5 text-sm text-ink-500">Check identity documents before approving a profile.</p>
      </div>
      <div className="inline-flex rounded-full bg-ink-100 p-1">
        {PROFILE_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatus(tab)}
            className={`h-9 rounded-full px-6 text-sm font-medium transition-all ${
              status === tab ? "bg-white text-ink-900 shadow-card" : "text-ink-500 hover:text-ink-900"
            }`}
          >
            {formatStatus(tab)}
          </button>
        ))}
      </div>
    </div>
  );
}
