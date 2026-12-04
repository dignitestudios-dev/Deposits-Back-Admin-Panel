import Modal from "react-modal";
import { FiX } from "react-icons/fi";

Modal.setAppElement("#root");

// Shared popup: dimmed backdrop, rounded card, optional title and close button.
export default function ModalShell({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-[520px]",
  hideClose = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink-900/40 p-4 backdrop-blur-[2px]"
      className={`relative max-h-[92vh] w-full ${maxWidth} animate-rise-in overflow-y-auto rounded-2xl bg-white p-6 shadow-pop outline-none`}
    >
      {!hideClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
        >
          <FiX size={18} />
        </button>
      )}
      {title && <h3 className="mb-4 pr-8 text-lg font-semibold text-ink-900">{title}</h3>}
      {children}
    </Modal>
  );
}
