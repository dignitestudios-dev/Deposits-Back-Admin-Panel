import { useState } from "react";
import BlockReasonModal from "./BlockReasonModal";
import { useNavigate } from "react-router";
import BlockDeletedModal from "./BlockDeletedModal";
import { dateFormate, formatStatus } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";

// A reason longer than this is cut in the table; the full text opens in a popup.
const REASON_PREVIEW_LENGTH = 60;

// The blocked item is a user (tenant / landlord) or a property.
const getTarget = (block) =>
  block.type === "property"
    ? { ...block.property, picture: block.property?.images?.[0] }
    : { ...block.user, picture: block.user?.profilePicture };

export default function BlockList({blockUser,pagination,setPage,type,setType , deleteModalIsOpen , setDeleteModalIsOpen , unblock , unblocking , filtered}) {

const navigate = useNavigate(); 
const [userInfo, setUserInfo] = useState(null);
const [reasonView, setReasonView] = useState(null);

const openUnblock = (block) => {
  const target = getTarget(block);
  // Shape expected by BlockDeletedModal: `unblock` must receive the id of the
  // user / property, not the id of the block record.
  setUserInfo({
    _id: target._id,
    type: block.type,
    reason: block.reason,
    user: { _id: target._id, name: target.name, profilePicture: target.picture },
  });
  setDeleteModalIsOpen(true);
};

const viewDetails = (block) => {
  const target = getTarget(block);
  navigate(block.type === "property" ? `/properties/${target._id}` : `/${block.type}s/${target._id}`);
};

  return (
    <div className="overflow-hidden">
      {/* Tabs */}
      <div className="flex gap-4 mb-2 p-1 w-[40%] bg-[#F6F6F6] rounded-full">
        {["landlord","tenant","property"].map((tab ,index) => (
          <button
            key={index}
           
            onClick={() => setType(tab)}
            className={`px-10 py-2 rounded-full text-[14px] font-[500] w-full   transition-all ${
              type === tab
                ? "bg-black text-white"
                : " text-[#181818]"
            }`}
          >
            {formatStatus(tab)}
          </button>
        ))}
      </div>
      {/* Header */}
      <div className="grid grid-cols-6 font-semibold bg-gray-50 py-4 px-2 rounded-xl text-xs text-gray-700">
        <div>{type === "property" ? "Property Name" : "User Name"}</div>
        <div>Blocked Date</div>
        <div className="col-span-2">Reason</div>
        <div className="pl-10">Action</div>
      </div>
      {/* Rows */}
      {blockUser.map((block) => {
        const target = getTarget(block);
        return (
        <div
          key={block._id}
          className="grid grid-cols-6 items-center  px-2 text-sm border-b last:border-b-0"
        >
          <div className="flex items-center gap-2">
            <img
              src={target.picture}
              alt={target.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="truncate max-w-[120px]">{target.name}</span>
          </div>
          <div>{dateFormate(block.createdAt)}</div>
          <div className="col-span-2 bg-[#F6F6F6] border border-[#E6E6E6] px-2 py-3 mr-2 break-words">
            {block.reason?.length > REASON_PREVIEW_LENGTH ? (
              <>
                {block.reason.slice(0, REASON_PREVIEW_LENGTH).trimEnd()}...{" "}
                <button
                  type="button"
                  onClick={() => setReasonView({ name: target.name, reason: block.reason })}
                  className="text-[#1569BF] font-medium text-xs hover:underline"
                >
                  View full reason
                </button>
              </>
            ) : (
              block.reason || "--"
            )}
          </div>
          <div className="flex gap-3 pl-10">
            <button onClick={() => openUnblock(block)} className="text-[#F04438] font-medium text-xs hover:underline">Unblock</button>
            <button
              onClick={() => viewDetails(block)}
              disabled={!target._id}
              title={target._id ? undefined : "This record no longer exists"}
              className="text-[#1569BF] font-medium text-xs hover:underline disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed"
            >
              View Details
            </button>
          </div>
        </div>
        );
      })}
      {blockUser.length === 0 && <EmptyState filtered={filtered} message={filtered ? undefined : "No blocked records found."} />}
      <div className="flex justify-end my-4">

      <Pagination pagnition={pagination} setPageNo={setPage}/>
      </div>
    <BlockReasonModal isOpen={Boolean(reasonView)} onClose={() => setReasonView(null)} name={reasonView?.name} reason={reasonView?.reason} />
    <BlockDeletedModal isOpen={deleteModalIsOpen} onClose={() => setDeleteModalIsOpen(false)} userInfo={userInfo} unblock={unblock} loading={unblocking} />
    </div>
   
  );
}
