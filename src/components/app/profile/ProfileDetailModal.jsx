import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { RiMenu2Line } from "react-icons/ri";
import { TbLoaderQuarter } from "react-icons/tb";
import StatusBadge from "../../global/StatusBadge";
import { FiMaximize2 } from "react-icons/fi";
import ModalShell from "../../global/ModalShell";
import ImageViewer from "../../global/ImageViewer";
import Avatar from "../../global/Avatar";

const REASON_MAX = 500;

// One government ID image, shown large. Click to open the full size in a new tab.
const IdImage = ({ src, label, onOpen }) => (
  <div className="flex min-w-0 flex-col items-center gap-1.5">
    {src ? (
      <button type="button" onClick={onOpen} className="group relative w-full" title="View full size">
        <img src={src} alt={`ID ${label}`} className="h-[240px] w-full rounded-xl border border-ink-200 bg-ink-50 object-contain transition group-hover:border-brand-400" />
        <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink-900/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <FiMaximize2 size={15} />
        </span>
      </button>
    ) : (
      <div className="flex h-[240px] w-full items-center justify-center rounded-xl border border-ink-200 bg-ink-50 text-sm text-ink-400">
        Not provided
      </div>
    )}
    <span className="text-xs text-ink-500">{label}</span>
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
  const [viewIndex, setViewIndex] = useState(-1);
  const idImages = [
    profile?.governmentIdFront && { src: profile.governmentIdFront, title: "Government ID - Front" },
    profile?.governmentIdBack && { src: profile.governmentIdBack, title: "Government ID - Back" },
  ].filter(Boolean);
  const openId = (src) => setViewIndex(Math.max(0, idImages.findIndex((image) => image.src === src)));

  return (
    <ModalShell isOpen={isOpen} onClose={close} maxWidth="max-w-3xl">
      <div className="mb-5 flex items-center gap-4 pr-8">
        <Avatar src={profile?.profilePicture} name={profile?.name} className="h-[70px] w-[70px]" />
        <div className="min-w-0">
          <p className="break-words text-lg font-semibold text-ink-900">{profile?.name}</p>
          <div className="mt-1">
            <StatusBadge status={status} />
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 rounded-xl border border-ink-200 bg-ink-50 p-4 sm:grid-cols-2">
        <div className="flex min-w-0 items-start gap-2.5">
          <MdOutlineEmail size={20} className="mt-0.5 shrink-0 text-ink-500" />
          <p className="flex min-w-0 flex-col text-xs font-semibold uppercase tracking-wide text-ink-500">
            Email
            <span className="mt-0.5 break-all text-sm font-medium normal-case tracking-normal text-ink-900">{profile?.email || "--"}</span>
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <RiMenu2Line size={20} className="mt-0.5 shrink-0 text-ink-500" />
          <p className="flex flex-col text-xs font-semibold uppercase tracking-wide text-ink-500">
            Last four digits of SSN
            <span className="mt-0.5 text-sm font-medium normal-case tracking-normal text-ink-900">{profile?.lastFourSSN || "--"}</span>
          </p>
        </div>
      </div>

      <p className="section-title mb-3">Government ID</p>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <IdImage src={profile?.governmentIdFront} label="Front" onOpen={() => openId(profile?.governmentIdFront)} />
        <IdImage src={profile?.governmentIdBack} label="Back" onOpen={() => openId(profile?.governmentIdBack)} />
      </div>

      {action && (
        <div className="mb-4 space-y-2 rounded-xl border border-ink-200 p-4">
          <p className="text-sm font-semibold text-ink-900">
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
                className="field h-auto resize-none py-3"
              />
              <div className="text-right text-xs text-ink-400">{reason.length}/{REASON_MAX}</div>
            </>
          )}
        </div>
      )}

      <div className="flex justify-end gap-2 border-t border-ink-100 pt-4">
        {action ? (
          <>
            <button
              type="button"
              disabled={saving}
              onClick={() => { setAction(null); setReason(""); }}
              className="btn-secondary"
            >
              Back
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={confirm}
              className={`btn min-w-[150px] text-white ${
                action === "approved" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {saving ? <TbLoaderQuarter size={20} className="animate-spin" /> : action === "approved" ? "Confirm approve" : "Confirm reject"}
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={close} className="btn-secondary">
              Close
            </button>
            {status !== "rejected" && (
              <button
                type="button"
                onClick={() => setAction("rejected")}
                className="btn-secondary border-red-200 text-red-600 hover:bg-red-50"
              >
                Reject
              </button>
            )}
            {status !== "approved" && (
              <button
                type="button"
                onClick={() => setAction("approved")}
                className="btn bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Approve
              </button>
            )}
          </>
        )}
      </div>
      <ImageViewer images={idImages} index={viewIndex} onClose={() => setViewIndex(-1)} />
    </ModalShell>
  );
}
