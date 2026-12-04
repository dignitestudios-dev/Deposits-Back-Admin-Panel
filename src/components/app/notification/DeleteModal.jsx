import React from "react";
import Modal from "react-modal";
import { FiX, FiTrash2 } from "react-icons/fi";
import { TbLoaderQuarter } from "react-icons/tb";
Modal.setAppElement("#root"); // Make sure your app root id is 'root'

export default function DeleteModal({
  isOpen,
  onClose,
  onDelete,
  loading,
  title = "Delete Notification",
  description = "Are you sure you want to delete this notification? This action cannot be undone.",
}) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-4"
      className="bg-white rounded-2xl shadow-xl w-full max-w-xs p-6 outline-none relative"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
      >
        <FiX />
      </button>

      {/* Trash Icon */}
      <div className="flex justify-center mb-2">
        <div className="bg-[#FFF2F0] rounded-full w-12 h-12 flex items-center justify-center">
          <FiTrash2 size={28} className="text-[#F04438]" />
        </div>
      </div> 

      {/* Title */}
      <div className="text-center font-semibold text-lg mb-2 break-words">{title}</div>

      {/* Description */}
      <div className="text-center text-[13px] text-[#181818] mb-6 break-words">
        {description}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-2 border-t pt-4">
        <button
          className="flex-1 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium"
          onClick={onClose}
        >
          Cancel
        </button>
        {loading ?  <button
          className=" flex-1 py-2 rounded-full bg-[#F04438] text-white font-medium cursor-not-allowed justify-center items-center"
          onClick={onDelete}
        >
          <TbLoaderQuarter size={25} className=" animate-spin justify-center items-center flex w-full" /> 
        </button> : <button
          className="flex-1 py-2 rounded-full bg-[#F04438] text-white font-medium"
          onClick={onDelete}
        >
          Delete
        </button>}
        
      </div>
    </Modal>
  );
}