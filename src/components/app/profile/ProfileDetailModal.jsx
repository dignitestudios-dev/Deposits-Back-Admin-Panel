import { useState } from "react";
import Modal from "react-modal";
import { FiX } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { RiMenu2Line } from "react-icons/ri";
import { TbLoaderQuarter } from "react-icons/tb";
import StatusBadge from "../../global/StatusBadge";

Modal.setAppElement("#root");

const REASON_MAX = 500;

// One government ID image, shown large. Click to open the full size in a new tab.
const IdImage = ({ src, label }) => (
  <div className="flex flex-col items-center gap-1 min-w-0">
    {src ? (
      <a href={src} target="_blank" rel="noopener noreferrer" className="w-full" title="Open full size">
        <img src={src} alt={`ID ${label}`} className="w-full h-[240px] object-contain bg-[#F6F6F6] rounded-md border" />
      </a>
    ) : (
      <div className="w-full h-[240px] flex items-center justify-center bg-[#F6F6F6] rounded-md border text-[13px] text-[#7D7D7D]">
        Not provided
      </div>
    )}
    <span className="text-[13px] text-[#7D7D7D]">{label}</span>
  </div>
);

// Centered popup with the profile details, large ID images and Approve / Reject.
export default function ProfileDetailModal({ isOpen, onClose, profile, onReview }) {
  const [action, setAction] = useState(null); // null | "approved" | "rejected"
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);

  const close = () => {
    setAction(null);
    setReason("");
    onClose();
  };

  const confirm = async () => {
    setSaving(true);
    const ok = await onReview(profile._id, action, action === "rejected" ? reason.trim() : "");
    setSaving(false);
    if (ok) close();
  };

  const status = profile?.status;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={close}
      overlayClassName="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
      className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 outline-none relative"
    >
      <button
        type="button"
        onClick={close}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
      >
        <FiX />
      </button>

      <div className="flex items-center gap-4 mb-5 pr-8">
        <img
          src={profile?.profilePicture}
          alt=""
          className="w-[70px] h-[70px] rounded-full bg-slate-300 object-cover"
        />
        <div className="min-w-0">
          <p className="text-[18px] font-[500] text-[#181818] break-words">{profile?.name}</p>
          <div className="mt-1">
            <StatusBadge status={status} palette="dashboard" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F6F6F6] border border-[#E3DBDB] rounded-[8px] p-4 mb-5">
        <div className="flex items-start gap-2 min-w-0">
          <MdOutlineEmail size={22} className="shrink-0" />
          <p className="text-[15px] flex flex-col font-[500] text-[#181818] min-w-0">
            Email
            <span className="text-[14px] text-[#565656] break-all">{profile?.email || "--"}</span>
          </p>
        </div>
        <div className="flex items-start gap-2">
          <RiMenu2Line size={22} className="shrink-0" />
          <p className="text-[15px] flex flex-col font-[500] text-[#181818]">
            Last four digits of SSN
            <span className="text-[14px] text-[#565656]">{profile?.lastFourSSN || "--"}</span>
          </p>
        </div>
      </div>

      <p className="font-semibold text-[16px] mb-2">Government ID</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <IdImage src={profile?.governmentIdFront} label="Front" />
        <IdImage src={profile?.governmentIdBack} label="Back" />
      </div>

      {action && (
        <div className="border border-[#E3DBDB] rounded-lg p-4 mb-4 space-y-2">
          <p className="text-[14px] font-[500] text-[#181818]">
            {action === "approved" ? "Approve this profile?" : "Reject this profile?"}
          </p>
          {action === "rejected" && (
            <>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={REASON_MAX}
                rows={3}
                placeholder="Reason for rejection (optional). The user receives it by email."
                className="w-full bg-[#F6F6F6] rounded-[8px] px-3 py-2 text-[14px] outline-none resize-none"
              />
              <div className="text-right text-[12px] text-[#565656]">{reason.length}/{REASON_MAX}</div>
            </>
          )}
        </div>
      )}

      <div className="flex justify-end gap-2 border-t pt-4">
        {action ? (
          <>
            <button
              type="button"
              disabled={saving}
              onClick={() => { setAction(null); setReason(""); }}
              className="px-6 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium disabled:opacity-60"
            >
              Back
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={confirm}
              className={`px-8 py-2 rounded-full text-white font-medium disabled:opacity-60 disabled:cursor-not-allowed ${
                action === "approved" ? "bg-[#16A34A]" : "bg-[#F04438]"
              }`}
            >
              {saving ? <TbLoaderQuarter size={22} className="animate-spin mx-auto" /> : action === "approved" ? "Confirm approve" : "Confirm reject"}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={close}
              className="px-6 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium"
            >
              Close
            </button>
            {status !== "rejected" && (
              <button
                type="button"
                onClick={() => setAction("rejected")}
                className="px-6 py-2 rounded-full bg-white border border-[#F04438] text-[#F04438] font-medium"
              >
                Reject
              </button>
            )}
            {status !== "approved" && (
              <button
                type="button"
                onClick={() => setAction("approved")}
                className="px-6 py-2 rounded-full bg-[#16A34A] text-white font-medium"
              >
                Approve
              </button>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}
