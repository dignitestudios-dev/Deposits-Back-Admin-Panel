import Modal from "react-modal";
import { FiX } from "react-icons/fi";

Modal.setAppElement("#root");

// Shows the complete block reason, however long it is.
export default function BlockReasonModal({ isOpen, onClose, name, reason }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-4"
      className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 outline-none relative"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
      >
        <FiX />
      </button>
      <div className="font-semibold text-[17px] mb-1 pr-8">Block reason</div>
      {name && <div className="text-xs text-[#565656] mb-4 break-words">{name}</div>}
      <div className="bg-[#F6F6F6] border border-[#E6E6E6] rounded-lg p-3 text-[14px] text-[#181818] whitespace-pre-wrap break-words max-h-[60vh] overflow-y-auto">
        {reason || "No reason provided."}
      </div>
      <div className="flex justify-end mt-4">
        <button
          type="button"
          className="px-6 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </Modal>
  );
}
