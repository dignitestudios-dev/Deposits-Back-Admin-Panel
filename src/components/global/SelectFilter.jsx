import { useEffect, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";

// Pill-style dropdown used for list filters (sort order, status ...).
// `options` is a list of strings; the chosen one is passed to `onChange`.
export default function SelectFilter({ value, options, onChange, className = "" }) {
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
        className="flex items-center bg-white border border-[#E4E4E4] rounded-full px-6 h-10 text-[16px] font-[300]"
        onClick={() => setOpen((prev) => !prev)}
      >
        {value}
        <IoMdArrowDropdown size={20} className="ml-1" />
      </button>
      {open && (
        <div className="absolute left-0 mt-2 min-w-full bg-white border border-[#E4E4E4] rounded-lg shadow-lg z-10">
          {options.map((option) => (
            <div
              key={option}
              className={`px-4 py-2 cursor-pointer hover:bg-gray-100 whitespace-nowrap ${
                option === value ? "font-semibold text-[#003897]" : ""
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
