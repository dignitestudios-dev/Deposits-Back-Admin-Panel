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
        className={`flex h-10 w-10 items-center justify-center rounded-full border bg-white transition hover:bg-ink-50 ${
          isActive ? "border-brand-600 bg-brand-50" : "border-ink-200"
        }`}
      >
        <VscSettings className={isActive ? "text-brand-600" : "text-ink-700"} size={18} />
      </button>
      {panelOpen && (
        <div className="absolute right-0 z-20 mt-2 w-[270px] animate-rise-in space-y-3 rounded-xl border border-ink-200 bg-white p-4 shadow-pop">
          <p className="text-sm font-semibold text-ink-900">Date range</p>
          <label className="block text-xs font-medium text-ink-500">
            From
            <input
              type="date"
              value={draft.startDate}
              max={draft.endDate || undefined}
              onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
              className="field mt-1 h-10"
            />
          </label>
          <label className="block text-xs font-medium text-ink-500">
            To
            <input
              type="date"
              value={draft.endDate}
              min={draft.startDate || undefined}
              onChange={(e) => setDraft({ ...draft, endDate: e.target.value })}
              className="field mt-1 h-10"
            />
          </label>
          {isInvalid && (
            <p className="text-xs text-red-600">Start date must be before end date.</p>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={clear}
              className="btn-secondary h-9 px-4 text-[13px]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={apply}
              disabled={Boolean(isInvalid)}
              className="btn-dark h-9 px-4 text-[13px]"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
