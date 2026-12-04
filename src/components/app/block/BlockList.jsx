import { useState } from "react";
import BlockReasonModal from "./BlockReasonModal";
import { useNavigate } from "react-router";
import BlockDeletedModal from "./BlockDeletedModal";
import { dateFormate, formatStatus } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import Avatar from "../../global/Avatar";
import Skeleton from "../dashboard/Skeleton";

// A reason longer than this is cut in the table; the full text opens in a popup.
const REASON_PREVIEW_LENGTH = 60;

// The blocked item is a user (tenant / landlord) or a property.
const getTarget = (block) =>
  block.type === "property"
    ? { ...block.property, picture: block.property?.images?.[0] }
    : { ...block.user, picture: block.user?.profilePicture };

export default function BlockList({blockUser,pagination,setPage,type,setType , deleteModalIsOpen , setDeleteModalIsOpen , unblock , unblocking , loading , filtered}) {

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
    <div>
      {/* Tabs */}
      <div className="mb-4 inline-flex rounded-full bg-ink-100 p-1">
        {["landlord","tenant","property"].map((tab) => (
          <button
            type="button"
            key={tab}
            onClick={() => setType(tab)}
            className={`h-9 rounded-full px-7 text-sm font-medium transition-all ${
              type === tab
                ? "bg-white text-ink-900 shadow-card"
                : "text-ink-500 hover:text-ink-900"
            }`}
          >
            {formatStatus(tab)}
          </button>
        ))}
      </div>
      {loading ? <Skeleton columns={6} /> : (
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          {/* Header */}
          <div className="grid grid-cols-6 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">{type === "property" ? "Property Name" : "User Name"}</div>
            <div className="th">Blocked Date</div>
            <div className="th col-span-2">Reason</div>
            <div className="th col-span-2">Action</div>
          </div>
          {/* Rows */}
          {blockUser.map((block) => {
            const target = getTarget(block);
            return (
            <div
              key={block._id}
              className="grid grid-cols-6 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 last:border-0 hover:bg-ink-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={target.picture} name={target.name} className="h-8 w-8" />
                <span className="truncate font-medium text-ink-900" title={target.name}>{target.name}</span>
              </div>
              <div>{dateFormate(block.createdAt)}</div>
              <div className="col-span-2 break-words">
                {block.reason?.length > REASON_PREVIEW_LENGTH ? (
                  <>
                    {block.reason.slice(0, REASON_PREVIEW_LENGTH).trimEnd()}...{" "}
                    <button
                      type="button"
                      onClick={() => setReasonView({ name: target.name, reason: block.reason })}
                      className="text-xs font-medium text-brand-600 hover:underline"
                    >
                      View full reason
                    </button>
                  </>
                ) : (
                  block.reason || "--"
                )}
              </div>
              <div className="col-span-2 flex gap-4">
                <button type="button" onClick={() => openUnblock(block)} className="text-sm font-medium text-red-600 hover:underline">Unblock</button>
                <button
                  type="button"
                  onClick={() => viewDetails(block)}
                  disabled={!target._id}
                  title={target._id ? undefined : "This record no longer exists"}
                  className="text-sm font-medium text-brand-600 hover:underline disabled:cursor-not-allowed disabled:no-underline disabled:opacity-40"
                >
                  View Details
                </button>
              </div>
            </div>
            );
          })}
          {blockUser.length === 0 && <EmptyState filtered={filtered} message={filtered ? undefined : "No blocked records found."} />}
        </div>
      </div>
      )}
      <div className="mt-4 flex justify-end">
        {!loading && <Pagination pagnition={pagination} setPageNo={setPage}/>}
      </div>
      <BlockReasonModal isOpen={Boolean(reasonView)} onClose={() => setReasonView(null)} name={reasonView?.name} reason={reasonView?.reason} />
      <BlockDeletedModal isOpen={deleteModalIsOpen} onClose={() => setDeleteModalIsOpen(false)} userInfo={userInfo} unblock={unblock} loading={unblocking} />
    </div>
  );
}
