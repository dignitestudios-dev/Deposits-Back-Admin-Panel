import React from "react";
import { useNavigate } from "react-router";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";
import Avatar from "../../global/Avatar";

export default function LandLordList({data,pagination,setPage,filtered}) {
  const navigate = useNavigate();

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          {/* Header */}
          <div className="grid grid-cols-7 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">Landlord Name</div>
            <div className="th">Onboard Date</div>
            <div className="th">Total Properties</div>
            <div className="th">Subscription</div>
            <div className="th">Subscription Price</div>
            <div className="th">Status</div>
            <div className="th"></div>
          </div>
          {/* Rows */}
          {data.map((landlord, idx) => (
            <div
              key={idx}
              className="grid grid-cols-7 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={landlord.profilePicture} name={landlord.name} className="h-8 w-8" />
                <span className="truncate font-medium text-ink-900" title={landlord.name}>{landlord.name}</span>
              </div>
              <div>{dateFormate(landlord.createdAt)}</div>
              <div>{landlord.propertyUsed||"--"}</div>
              <div>Monthly</div>
              <div>${landlord.currentSubPrice||"--"}</div>
              <div>
                <StatusBadge status={landlord.status} />
              </div>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => navigate(`/landlords/${landlord._id}`,{state:{landlord}})}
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
