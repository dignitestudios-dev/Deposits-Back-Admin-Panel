import React from "react";
import { useNavigate } from "react-router";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";

export default function LandLordList({data,pagination,setPage,filtered}) {
  const navigate = useNavigate();

  return (
    <div className="">
      {/* Header */}
      <div className="grid grid-cols-7 font-[400] bg-gray-50 py-4 px-2 rounded-[10px] text-[14px] text-gray-700">
        <div className="pl-2">Landlord Name</div>
        <div>Onboard Date</div>
        <div>Total Properties</div>
        <div>Subscription</div>
        <div>Subscription Price</div>
        <div>Status</div>
        <div></div>
      </div>
      {/* Rows */}
      {data.map((landlord, idx) => (
        <div
          key={idx}
          className="grid grid-cols-7 items-center py-4 px-2 text-sm border-b"
        >
          <div className="flex items-center gap-2 pl-2">
            <img
              src={landlord.profilePicture}
              alt={landlord.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="truncate max-w-[120px]">{landlord.name}</span>
          </div>
          <div>{dateFormate(landlord.createdAt)}</div>
          <div>{landlord.propertyUsed||"--"}</div>
          <div>Monthly</div>
          <div>${landlord.currentSubPrice||"--"}</div>
          <div>
            <StatusBadge status={landlord.status} />
          </div>
          <div onClick={() => navigate(`/landlords/${landlord._id}`,{state:{landlord}}) } className="text-[#1569BF] cursor-pointer underline font-medium text-xs">
            
              View Details
            
          </div>
        </div>
      ))}
      {data.length === 0 && <EmptyState filtered={filtered} />}
      <div className="flex justify-end my-4">
                  <Pagination pagnition={pagination} setPageNo={setPage}/>
                </div>
    </div>
  );
}