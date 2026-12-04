import React from "react";
import { TbLoaderQuarter } from "react-icons/tb";
import { formatStatus } from "../../../lib/helpers";
import ModalShell from "../../global/ModalShell";
import Avatar from "../../global/Avatar";

export default function BlockDeletedModal({
  isOpen,
  onClose,
  userInfo,
  unblock,
  loading = false,
}) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidth="max-w-lg">
      {/* User Info */}
      <div className="mb-4 flex items-center gap-3 pr-8">
        <Avatar src={userInfo?.user?.profilePicture} name={userInfo?.user?.name} className="h-12 w-12" />
        <div>
          <div className="font-semibold text-ink-900">
            {userInfo?.user?.name || userInfo?.name}
          </div>
          <div className="text-xs text-ink-500">
            {formatStatus(userInfo?.type || userInfo?.role)}
          </div>
        </div>
      </div>

      {/* Description */}
      {userInfo?.reason ? (
        <div className="mb-6">
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-500">Block reason</div>
          <div className="max-h-[200px] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-ink-200 bg-ink-50 p-3.5 text-sm text-ink-700">
            {userInfo.reason}
          </div>
        </div>
      ) : (
        <div className="mb-6 text-sm text-ink-500">
          Are you sure you want to remove this {(userInfo?.type || userInfo?.role || "user").toLowerCase()} from the block list?
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-2 border-t border-ink-100 pt-4">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          className="btn-danger min-w-[104px]"
          onClick={() =>
            unblock(
              userInfo?.user?._id || userInfo?._id,
              userInfo?.type || userInfo?.role
            )
          }
        >
          {loading ? <TbLoaderQuarter size={20} className="animate-spin" /> : "Unblock"}
        </button>
      </div>
    </ModalShell>
  );
}
