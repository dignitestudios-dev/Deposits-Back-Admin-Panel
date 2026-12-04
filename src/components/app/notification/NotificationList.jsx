import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import axios from "../../../axios";
import { SuccessToast } from "../../global/Toaster";
import { processError } from "../../../lib/utils";
import { formatStatus } from "../../../lib/helpers";
import DeleteModal from "./DeleteModal";

// A notification that was already sent to users must never be deleted.
// Admin notifications are sent as soon as they are created, so only a record
// the backend marks as "draft" can be deleted.
const canDelete = (item) => item.status === "draft";

export default function NotificationList({Notification,pagination,setPage ,getNotificationList, filtered}) {
 const [isOpen, setIsOpen] = useState(false);
 const [selectedDocumentId, setSelectedDocumentId] = useState(null);
 const [loading, setLoading] = useState(false);

  const showActions = Notification.some(canDelete);
  const gridCols = showActions ? "grid-cols-5" : "grid-cols-4";

  const handleDelete = async () => {
    try {
      setLoading(true)
      const response = await axios.delete(`/admin/deleteNotification/${selectedDocumentId}`);
      if (response.data.status === "success" ) {
        SuccessToast("Notification deleted successfully");
        setIsOpen(false);
        setSelectedDocumentId(null);
        getNotificationList();       
      }
    } catch (error) {
      processError(error);
    }finally{
      setLoading(false)
    }
  };
  return (
    <div className=" overflow-hidden">
      {/* Header */}
      <div className={`grid ${gridCols}  font-semibold bg-gray-50  p-4 rounded-xl text-xs text-gray-700`}>
        <div>Title</div>
        <div className="col-span-2">Description</div>
        <div>Type</div>
        {showActions && <div className="text-end">Action</div>}
      </div>
      {/* Rows */}
      {Notification.map((item) => (
        <div
          key={item._id}
          className={`grid ${gridCols} items-center  px-4 text-sm border-b `}
        >
          <div className="truncate max-w-[120px]">{item.title?.length > 15 ? item.title.slice(0, 12) + "..." : item.title || "--"}</div>
          <div className="truncate col-span-2 bg-[#F6F6F6] border border-[#E6E6E6]  px-3 py-4">{item.description}</div>
          <div>{formatStatus(item.type)}</div>
          {showActions && (
            <div className="text-end">
              {canDelete(item) && (
                <button
                  onClick={() => {setIsOpen(true) ; setSelectedDocumentId(item._id)}}
                  className="text-red-500 hover:bg-red-100 rounded-full  transition justify-end"
                  title="Delete Notification"
                >
                  <FiTrash2 size={18} />
                </button>
              )}
            </div>
          )}
        </div>
      ))}
      {Notification.length === 0 && <EmptyState filtered={filtered} />}
      <div className="flex justify-end my-4">
                  <Pagination pagnition={pagination} setPageNo={setPage}/>
                </div>
                <DeleteModal isOpen={isOpen} onClose={() => setIsOpen(false)} onDelete={()=>handleDelete()} loading={loading}/>
    </div>
  );
}
