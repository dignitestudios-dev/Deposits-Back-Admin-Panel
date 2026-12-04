import { TbLoaderQuarter } from "react-icons/tb";
import { FiDownload } from "react-icons/fi";

const buttons = ["7d", "30d", "1y", "All"];

export default function DashboardBar({ filter, setFilter, onDownload, downloading }) {
    return (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
                <h2 className="page-title">Overview</h2>
                <p className="mt-0.5 text-sm text-ink-500">Platform activity for the selected period.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex rounded-full border border-ink-200 bg-white p-1 shadow-card">
                    {buttons.map((label) => (
                        <button
                            type="button"
                            key={label}
                            onClick={() => setFilter(label)}
                            className={`h-8 min-w-[48px] rounded-full px-3 text-sm font-medium transition-colors ${
                                filter === label
                                    ? "bg-brand-600 text-white shadow-card"
                                    : "text-ink-500 hover:text-ink-900"
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={onDownload}
                    disabled={downloading}
                    className="btn-dark min-w-[160px]"
                >
                    {downloading ? (
                        <TbLoaderQuarter size={18} className="animate-spin" />
                    ) : (
                        <>
                            <FiDownload size={16} />
                            Download Report
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
