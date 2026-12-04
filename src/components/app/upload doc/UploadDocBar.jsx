import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiPlus } from "react-icons/fi";
import { FaFilePdf, FaLink } from "react-icons/fa";
import { PiTextTBold } from "react-icons/pi";

const OPTIONS = [
  { value: "file", label: "Upload as a file", icon: FaFilePdf, tone: "text-red-500" },
  { value: "link", label: "Upload as a link", icon: FaLink, tone: "text-brand-600" },
  { value: "text", label: "Upload as text", icon: PiTextTBold, tone: "text-ink-500" },
];

export default function UploadDocBar({ setDropDownModal }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="page-title">Legal Documents</h2>
        <p className="mt-0.5 text-sm text-ink-500">Upload and manage the documents shown in the apps.</p>
      </div>
      <div className="relative" ref={menuRef}>
        <button type="button" onClick={() => setMenuOpen((prev) => !prev)} className="btn-primary">
          <FiPlus size={16} />
          Upload Document
          <FiChevronDown size={16} className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} />
        </button>
        {menuOpen && (
          <ul className="absolute right-0 z-20 mt-2 w-56 animate-rise-in rounded-xl border border-ink-200 bg-white p-1 shadow-pop">
            {OPTIONS.map(({ value, label, icon: Icon, tone }) => (
              <li key={value}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropDownModal(value);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-ink-700 hover:bg-ink-100"
                >
                  <Icon className={tone} /> {label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
