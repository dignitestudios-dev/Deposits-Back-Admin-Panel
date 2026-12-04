const TABS = [
    { value: "landlord", label: "Landlords" },
    { value: "tenant", label: "Tenants" },
];

export default function ToggleButton({activeTab , setActiveTab}) {
    return (
        <div className="mb-4 mt-5 inline-flex rounded-full bg-ink-100 p-1">
            {TABS.map((tab) => (
                <button
                    type="button"
                    key={tab.value}
                    className={`h-9 rounded-full px-8 text-sm font-medium transition-all duration-200 ${
                        activeTab === tab.value
                            ? "bg-white text-ink-900 shadow-card"
                            : "text-ink-500 hover:text-ink-900"
                    }`}
                    onClick={() => setActiveTab(tab.value)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
