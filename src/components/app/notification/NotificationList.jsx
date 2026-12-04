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
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Header */}
          <div className={`grid ${gridCols} gap-3 rounded-xl bg-ink-50 px-4 py-3`}>
            <div className="th">Title</div>
            <div className="th col-span-2">Description</div>
            <div className="th">Type</div>
            {showActions && <div className="th text-end">Action</div>}
          </div>
          {/* Rows */}
          {Notification.map((item) => (
            <div
              key={item._id}
              className={`grid ${gridCols} items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 last:border-0 hover:bg-ink-50/70`}
            >
              <div className="truncate font-medium text-ink-900" title={item.title}>{item.title || "--"}</div>
              <div className="col-span-2 truncate" title={item.description}>{item.description}</div>
              <div>{formatStatus(item.type)}</div>
              {showActions && (
                <div className="text-end">
                  {canDelete(item) && (
                    <button
                      type="button"
                      onClick={() => {setIsOpen(true) ; setSelectedDocumentId(item._id)}}
                      className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                      title="Delete Notification"
                    >
                      <FiTrash2 size={17} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
          {Notification.length === 0 && <EmptyState filtered={filtered} />}
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Pagination pagnition={pagination} setPageNo={setPage}/>
      </div>
      <DeleteModal isOpen={isOpen} onClose={() => setIsOpen(false)} onDelete={()=>handleDelete()} loading={loading}/>
    </div>
  );
}
