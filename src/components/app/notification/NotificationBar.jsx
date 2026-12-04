import { FiPlus } from "react-icons/fi";

export default function NotificationBar({setModalIsOpen, modalIsOpen}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="page-title">Push Notification</h2>
        <p className="mt-0.5 text-sm text-ink-500">Send updates to landlords or tenants.</p>
      </div>
      <button type="button" onClick={() => setModalIsOpen(!modalIsOpen)} className="btn-primary">
        <FiPlus size={16} />
        Notification
      </button>
    </div>
  );
}
