import { FiHome, FiLink, FiLink2, FiUser, FiUsers } from "react-icons/fi";
import { getPeriodText } from "../../../lib/helpers";

const CARDS = [
    { key: "propertyCount", label: "Total Properties", icon: FiHome, tone: "bg-brand-50 text-brand-600" },
    { key: "linkedCount", label: "Linked Properties", icon: FiLink, tone: "bg-emerald-50 text-emerald-600" },
    { key: "unlinkedCount", label: "Unlinked Properties", icon: FiLink2, tone: "bg-amber-50 text-amber-600" },
    { key: "tenantCount", label: "Total Tenants", icon: FiUsers, tone: "bg-violet-50 text-violet-600" },
    { key: "landlordCount", label: "Total Landlords", icon: FiUser, tone: "bg-sky-50 text-sky-600" },
];

export default function DashboardStats({stats, filter, loading = false}) {
    const periodLabel = `from ${getPeriodText(filter)}`;
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {CARDS.map(({ key, label, icon: Icon, tone }) => (
                <div key={key} className="card p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-ink-500">{label}</p>
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
                            <Icon size={17} />
                        </span>
                    </div>
                    {loading ? (
                        <div className="mt-3 h-9 w-24 animate-pulse rounded-lg bg-ink-100" />
                    ) : (
                        <p className="mt-3 text-3xl font-semibold tracking-tight text-ink-900">{stats?.[key]}</p>
                    )}
                    <p className="mt-1 text-xs text-ink-400">{periodLabel}</p>
                </div>
            ))}
        </div>
    );
}
