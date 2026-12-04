import { useEffect, useRef, useState } from "react";
import { VscSettings } from "react-icons/vsc";

import { NO_DATE_RANGE } from "../../lib/helpers";

// Filter button with a From / To date popover.
// `dateRange` and `onChange` use `{ startDate, endDate }` (YYYY-MM-DD strings).
export default function DateRangeFilter({ dateRange, onChange }) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [draft, setDraft] = useState(dateRange);
  const panelRef = useRef(null);

  const isActive = Boolean(dateRange.startDate || dateRange.endDate);
  const isInvalid = draft.startDate && draft.endDate && draft.startDate > draft.endDate;

  useEffect(() => {
    if (!panelOpen) return;
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setPanelOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [panelOpen]);

  const togglePanel = () => {
    setDraft(dateRange);
    setPanelOpen((prev) => !prev);
  };

  const apply = () => {
    onChange(draft);
    setPanelOpen(false);
  };

  const clear = () => {
    setDraft(NO_DATE_RANGE);
    onChange(NO_DATE_RANGE);
    setPanelOpen(false);
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        aria-label="Filter by date"
        onClick={togglePanel}
        className={`bg-white border rounded-full w-10 h-10 flex items-center justify-center ${
          isActive ? "border-[#0151DA]" : "border-[#E4E4E4]"
        }`}
      >
        <VscSettings className={isActive ? "text-[#0151DA]" : "text-[#181818]"} size={20} />
      </button>
      {panelOpen && (
        <div className="absolute right-0 mt-2 w-[260px] bg-white border border-[#E4E4E4] rounded-lg shadow-lg z-10 p-4 space-y-3">
          <p className="text-[14px] font-[500] text-[#181818]">Date range</p>
          <label className="block text-[13px] text-[#565656]">
            From
            <input
              type="date"
              value={draft.startDate}
              max={draft.endDate || undefined}
              onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
              className="mt-1 w-full bg-[#F6F6F6] rounded-[6px] px-3 py-2 text-[14px] outline-none"
            />
          </label>
          <label className="block text-[13px] text-[#565656]">
            To
            <input
              type="date"
              value={draft.endDate}
              min={draft.startDate || undefined}
              onChange={(e) => setDraft({ ...draft, endDate: e.target.value })}
              className="mt-1 w-full bg-[#F6F6F6] rounded-[6px] px-3 py-2 text-[14px] outline-none"
            />
          </label>
          {isInvalid && (
            <p className="text-[12px] text-[#FF3B30]">Start date must be before end date.</p>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={clear}
              className="px-4 py-1.5 rounded-full border border-[#E6E6E6] text-[13px] font-medium"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={apply}
              disabled={Boolean(isInvalid)}
              className="px-4 py-1.5 rounded-full bg-[#181818] text-white text-[13px] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
