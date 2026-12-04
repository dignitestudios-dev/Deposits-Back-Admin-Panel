import { FiGift, FiMail, FiPhone } from "react-icons/fi";
import { useState } from "react";
import { FiMaximize2 } from "react-icons/fi";
import StatusBadge from "./StatusBadge";
import ImageViewer from "./ImageViewer";

const Label = ({ children }) => (
  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-500">{children}</p>
);

const IdImage = ({ src, label, onOpen }) => (
  <div>
    {src ? (
      <button
        type="button"
        onClick={onOpen}
        title="View full size"
        className="group relative block h-24 w-40 overflow-hidden rounded-xl border border-ink-200 bg-ink-50"
      >
        <img src={src} alt={`ID ${label}`} className="h-full w-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-ink-900/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <FiMaximize2 size={20} />
        </span>
      </button>
    ) : (
      <div className="flex h-24 w-40 items-center justify-center rounded-xl border border-ink-200 bg-ink-50">
        <span className="text-xs text-ink-400">Not uploaded</span>
      </div>
    )}
    <p className="mt-1 text-center text-xs text-ink-500">{label}</p>
  </div>
);

// Contact details + subscription for a tenant / landlord details page.
export default function ContactPanel({ email, phone, country, ssn, idFront, idBack, plan, planStatus, price }) {
  const [viewIndex, setViewIndex] = useState(-1);
  const idImages = [
    idFront && { src: idFront, title: "Government ID - Front" },
    idBack && { src: idBack, title: "Government ID - Back" },
  ].filter(Boolean);
  const openId = (src) => setViewIndex(Math.max(0, idImages.findIndex((image) => image.src === src)));
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-5">
        <p className="section-title mb-4">Contacts</p>
        <div className="mb-5 flex flex-col gap-2">
          <div className="flex w-fit max-w-full items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm">
            <FiMail className="shrink-0 text-ink-500" />
            <span className="truncate">{email}</span>
          </div>
          <div className="flex w-fit items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm">
            <FiPhone className="shrink-0 text-ink-500" />
            <span>{phone}</span>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label>Location</Label>
            <div className="flex items-center gap-2 text-sm text-ink-900">
              <img src="https://flagcdn.com/us.svg" alt="" className="h-4 w-6 rounded object-cover" />
              <span>{country}</span>
            </div>
          </div>
          <div>
            <Label>Last four digits of SSN</Label>
            <p className="text-sm text-ink-900">{ssn}</p>
          </div>
        </div>
        <div className="mt-5">
          <Label>Government ID</Label>
          <div className="flex flex-wrap gap-4">
            <IdImage src={idFront} label="Front" onOpen={() => openId(idFront)} />
            <IdImage src={idBack} label="Back" onOpen={() => openId(idBack)} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-200 bg-white p-5">
        <p className="section-title mb-4">Subscription Plan</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <FiGift size={18} />
            </span>
            <span className="font-semibold text-ink-900">{plan || (planStatus ? "Subscription" : "No Subscription")}</span>
            {(plan || planStatus) && <StatusBadge status={planStatus} />}
          </div>
          {price ? <span className="text-2xl font-semibold text-ink-900">${price}</span> : null}
        </div>
      </div>
      <ImageViewer images={idImages} index={viewIndex} onClose={() => setViewIndex(-1)} />
    </div>
  );
}
