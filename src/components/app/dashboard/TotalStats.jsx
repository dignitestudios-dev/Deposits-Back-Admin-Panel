import { FiCheckCircle, FiDollarSign } from "react-icons/fi";

export default function TotalStats({stats, loading = false}) {
    return (
        <div className="flex w-full flex-col gap-4 lg:w-[34%]">
            <div className="card flex flex-1 flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-ink-500">Total deposit submitted</p>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <FiDollarSign size={17} />
                    </span>
                </div>
                {loading ? (
                    <div className="mt-6 h-10 w-36 animate-pulse rounded-lg bg-ink-100" />
                ) : (
                    <p className="mt-6 text-4xl font-semibold tracking-tight text-ink-900">${stats?.totalDeposit}</p>
                )}
            </div>
            <div className="card flex flex-1 flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-ink-500">No. of Lease completed</p>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <FiCheckCircle size={17} />
                    </span>
                </div>
                {loading ? (
                    <div className="mt-6 h-10 w-20 animate-pulse rounded-lg bg-ink-100" />
                ) : (
                    <p className="mt-6 text-4xl font-semibold tracking-tight text-ink-900">{stats?.totalLeaseCompleted}</p>
                )}
            </div>
        </div>
    );
}
