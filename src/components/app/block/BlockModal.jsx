import React, { useState } from "react";
import { ErrorToast } from "../../global/Toaster";
import ModalShell from "../../global/ModalShell";
import Avatar from "../../global/Avatar";

export default function BlockModal({ isOpen, onClose , block , user, role, loading = false}) {
  const [desc, setDesc] = useState("");

  return (
    <ModalShell isOpen={isOpen} onClose={onClose}>
      <div className="flex items-center gap-3 pb-5 pr-8">
        <Avatar src={user?.profilePicture|| user?.user?.profilePicture} name={user?.name || user?.user?.name} className="h-12 w-12" />
        <p className="flex flex-col font-semibold text-ink-900">
          {user?.name|| user?.user?.name }
          <span className="text-sm font-normal text-ink-500">{role || (user?.name ? "Tenant" : user?.user?.name ? "Landlord" : "")}</span>
        </p>
      </div>

      {/* Description */}
      <div className="mb-6">
        <label htmlFor="block-reason" className="mb-1.5 block text-sm font-medium text-ink-700">Reason for blocking</label>
        <textarea
          id="block-reason"
          className="field h-auto max-h-[160px] min-h-[110px] resize-none py-3"
          placeholder="Description here"
          maxLength={1000}
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
        <div className="mt-1 text-right text-xs text-ink-400">{desc.length}/1000</div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          className="btn-danger min-w-[96px]"
          onClick={() => {
            if (!desc.trim()) {
              ErrorToast("Please enter a reason for blocking");
              return;
            }
            block(desc.trim(), setDesc);
          }}
        >
          Block
        </button>
      </div>
    </ModalShell>
  );
}
