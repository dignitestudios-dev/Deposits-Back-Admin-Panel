import React from "react";
import { useNavigate } from "react-router";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";
import { formatStatus } from "../../../lib/helpers";
import Avatar from "../../global/Avatar";


export default function SubscriptionList({subscriptions,pagination,setPage,filtered}) {
    const navigate = useNavigate();
  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="grid grid-cols-7 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">User Name</div>
            <div className="th">User Type</div>
            <div className="th">Plan</div>
            <div className="th">Subscription</div>
            <div className="th">Subscription Price</div>
            <div className="th">Status</div>
            <div className="th"></div>
          </div>
          {/* Rows */}
          {subscriptions.map((subscription, idx) => (
            <div
              key={idx}
              className="grid grid-cols-7 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={subscription?.user?.profilePicture} name={subscription?.user?.name} className="h-8 w-8" />
                <span className={`truncate font-medium ${subscription?.user ? "text-ink-900" : "italic text-ink-400"}`} title={subscription?.user?.name}>{subscription?.user?.name || "Deleted user"}</span>
              </div>
              <div>{formatStatus(subscription?.user?.role)}</div>
              <div className="truncate" title={subscription?.sku}>{subscription?.sku}</div>
              <div>Monthly</div>
              <div>${subscription?.price}</div>
              <div>
                <StatusBadge status={subscription?.status} />
              </div>
              <div className="text-right">
                {subscription?.user?._id ? (
                  <button
                    type="button"
                    onClick={() => navigate(subscription.user.role === "tenant" ? `/tenants/${subscription.user._id}` : `/landlords/${subscription.user._id}`)}
                    className="text-sm font-medium text-brand-600 hover:text-brand-800 hover:underline"
                  >
                    View Details
                  </button>
                ) : (
                  <span className="text-ink-400">--</span>
                )}
              </div>
            </div>
          ))}
          {subscriptions.length === 0 && <EmptyState filtered={filtered} />}
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Pagination pagnition={pagination} setPageNo={setPage}/>
      </div>
    </div>
  );
}
