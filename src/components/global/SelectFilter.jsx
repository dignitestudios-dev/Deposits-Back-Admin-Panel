import { useEffect, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";

// Pill-style dropdown used for list filters (sort order, status ...).
// `options` is a list of strings; the chosen one is passed to `onChange`.
// `display` is the button text when it should differ from the chosen value.
export default function SelectFilter({ value, options, onChange, className = "", display }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        className="flex h-10 items-center gap-1 rounded-full border border-ink-200 bg-white pl-4 pr-2.5 text-sm font-medium text-ink-700 transition hover:bg-ink-50"
        onClick={() => setOpen((prev) => !prev)}
      >
        {display ?? value}
        <IoMdArrowDropdown size={20} className={`text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-0 z-20 mt-2 min-w-full animate-rise-in rounded-xl border border-ink-200 bg-white p-1 shadow-pop">
          {options.map((option) => (
            <div
              key={option}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-sm hover:bg-ink-100 ${
                option === value ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-700"
              }`}
              onClick={() => {
                setOpen(false);
                onChange(option);
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
