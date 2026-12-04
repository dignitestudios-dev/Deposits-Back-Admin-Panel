import { useNavigate } from "react-router";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";
import Avatar from "../../global/Avatar";

const money = (value) => (value === undefined || value === null || value === "" ? "--" : `$${value}`);

export default function Tenant({data,pagination,setPage,filtered}) {
    const navigate = useNavigate();
    return (
        <div>
            <div className="overflow-x-auto">
                <div className="min-w-[880px]">
                    {/* Header */}
                    <div className="grid grid-cols-8 gap-3 rounded-xl bg-ink-50 px-4 py-3">
                        <div className="th">Tenant Name</div>
                        <div className="th">Onboard Date</div>
                        <div className="th">Registered Properties</div>
                        <div className="th">Subscription Plan</div>
                        <div className="th">Price</div>
                        <div className="th">App Revenue</div>
                        <div className="th">Status</div>
                        <div className="th"></div>
                    </div>
                    {/* Rows */}
                    {data.map((item, idx) => (
                        <div
                            key={idx}
                            className="grid grid-cols-8 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <Avatar src={item.profilePicture} name={item.name} className="h-8 w-8" />
                                <span className="truncate font-medium text-ink-900" title={item.name}>
                                    {item.name}
                                </span>
                            </div>
                            <div>{dateFormate(item.onboardDate||"--")}</div>
                            <div>{item.registeredProperties||"--"}</div>
                            <div className="truncate" title={item.subPlan}>{item.subPlan||"--"}</div>
                            <div>{money(item.price)}</div>
                            <div className="truncate">{money(item.totalSpent)}</div>
                            <div>
                                <StatusBadge status={item.subscriptionStatus} />
                            </div>
                            <div className="text-right">
                                <button
                                    type="button"
                                    onClick={() => navigate(`/tenants/${item._id}`,{state:{tenant:item}})}
                                    className="text-sm font-medium text-brand-600 hover:text-brand-800 hover:underline"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                    {data.length === 0 && <EmptyState filtered={filtered} />}
                </div>
            </div>
            <div className="mt-4 flex justify-end">
                <Pagination pagnition={pagination} setPageNo={setPage} />
            </div>
        </div>
    );
}
