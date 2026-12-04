import React from "react";
import Modal from "react-modal";
import { FiX } from "react-icons/fi";
import { TbLoaderQuarter } from "react-icons/tb";
import { formatStatus } from "../../../lib/helpers";

// Make sure your app root id is 'root'
Modal.setAppElement("#root");

export default function BlockDeletedModal({
  isOpen,
  onClose,
  userInfo,
  unblock,
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-4"
      className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 outline-none relative"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
      >
        <FiX />
      </button>

      {/* User Info */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={userInfo?.user?.profilePicture}
          alt={userInfo?.user?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-[15px] text-[#181818]">
            {userInfo?.user?.name || userInfo?.name}
          </div>
          <div className="text-xs text-[#565656]">
            {formatStatus(userInfo?.type || userInfo?.role)}
          </div>
        </div>
      </div>

      {/* Title */}
      {/* <div className="font-semibold text-[17px] mb-2">Unblock User</div> */}

      {/* Description */}
      {userInfo?.reason ? (
        <div className="mb-8">
          <div className="text-xs text-[#565656] mb-1">Block reason</div>
          <div className="text-[13px] text-[#181818] bg-[#F6F6F6] border border-[#E6E6E6] rounded-lg p-3 whitespace-pre-wrap break-words max-h-[200px] overflow-y-auto">
            {userInfo.reason}
          </div>
        </div>
      ) : (
        <div className="text-[13px] text-[#181818] mb-8">
          Are you sure you want to remove this {(userInfo?.type || userInfo?.role || "user").toLowerCase()} from the block list?
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-2 border-t pt-4">
        <button
          className="px-6 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium"
          onClick={onClose}
        >
          Cancel
        </button>
        <button
          disabled={loading}
          className="px-8 py-2 rounded-full bg-[#F04438] text-white font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          onClick={() =>
            unblock(
              userInfo?.user?._id || userInfo?._id,
              userInfo?.type || userInfo?.role
            )
          }
        >
          {loading ? <TbLoaderQuarter size={22} className="animate-spin mx-auto" /> : "Unblock"}
        </button>
      </div>
    </Modal>
  );
}
