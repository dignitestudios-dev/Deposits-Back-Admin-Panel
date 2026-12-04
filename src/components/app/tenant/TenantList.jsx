import React from "react";
import { useNavigate } from "react-router";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";
import Avatar from "../../global/Avatar";

export default function TenantLists({data,pagination,setPage,filtered}) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          {/* Header */}
          <div className="grid grid-cols-6 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">Tenant Name</div>
            <div className="th">Onboard Date</div>
            <div className="th">Subscription</div>
            <div className="th">Subscription Price</div>
            <div className="th">Status</div>
            <div className="th"></div>
          </div>
          {/* Rows */}
          {data.map((tenant, idx) => (
            <div
              key={idx}
              className="grid grid-cols-6 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={tenant.profilePicture} name={tenant.name} className="h-8 w-8" />
                <span className="truncate font-medium text-ink-900" title={tenant.name}>{tenant.name}</span>
              </div>
              <div>{dateFormate(tenant.createdAt)}</div>
              <div className="truncate">Monthly</div>
              <div>${tenant.currentSubPrice||"--"}</div>
              <div>
                <StatusBadge status={tenant.status} />
              </div>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => navigate(`/tenants/${tenant._id}`)}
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
        <Pagination pagnition={pagination} setPageNo={setPage}/>
      </div>
    </div>
  );
}
