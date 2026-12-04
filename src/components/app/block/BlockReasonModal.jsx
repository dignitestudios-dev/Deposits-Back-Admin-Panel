import ModalShell from "../../global/ModalShell";

// Shows the complete block reason, however long it is.
export default function BlockReasonModal({ isOpen, onClose, name, reason }) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title="Block reason" maxWidth="max-w-lg">
      {name && <div className="-mt-3 mb-4 break-words text-sm text-ink-500">{name}</div>}
      <div className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-ink-200 bg-ink-50 p-3.5 text-sm text-ink-700">
        {reason || "No reason provided."}
      </div>
      <div className="mt-5 flex justify-end">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </ModalShell>
  );
}
