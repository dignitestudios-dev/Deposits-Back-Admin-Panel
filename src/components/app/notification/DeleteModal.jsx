import { FiTrash2 } from "react-icons/fi";
import { TbLoaderQuarter } from "react-icons/tb";
import ModalShell from "../../global/ModalShell";

export default function DeleteModal({
  isOpen,
  onClose,
  onDelete,
  loading,
  title = "Delete Notification",
  description = "Are you sure you want to delete this notification? This action cannot be undone.",
}) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} maxWidth="max-w-sm">
      <div className="mb-3 flex justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
          <FiTrash2 size={22} className="text-red-500" />
        </div>
      </div>
      <div className="mb-1.5 break-words text-center text-lg font-semibold text-ink-900">{title}</div>
      <div className="mb-6 break-words text-center text-sm text-ink-500">{description}</div>
      <div className="flex gap-2">
        <button type="button" className="btn-secondary flex-1" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="btn-danger flex-1" onClick={onDelete} disabled={loading}>
          {loading ? <TbLoaderQuarter size={20} className="animate-spin" /> : "Delete"}
        </button>
      </div>
    </ModalShell>
  );
}
