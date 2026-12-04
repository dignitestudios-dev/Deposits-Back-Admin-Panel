import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { FiChevronDown, FiLogOut, FiMenu } from "react-icons/fi";
import useApp from "../../context/AppContext";
import { pageTitles } from "../../static/Sidebar";

// The login stores the admin's email in a cookie (JSON string).
const readEmail = (user) => {
  if (!user) return "";
  try {
    const parsed = JSON.parse(user);
    return typeof parsed === "string" ? parsed : "";
  } catch {
    return String(user);
  }
};

const Navbar = ({ onMenuClick }) => {
  const { user, setLogOutModal } = useApp();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const email = readEmail(user);
  const initial = (email[0] || "A").toUpperCase();
  const title = pageTitles[pathname.split("/")[1]] || "Admin Panel";

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-ink-200 bg-white/85 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-700 hover:bg-ink-100 lg:hidden"
        >
          <FiMenu size={20} />
        </button>
        <h1 className="text-lg font-semibold tracking-tight text-ink-900">{title}</h1>
      </div>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className="flex items-center gap-2 rounded-full border border-ink-200 bg-white py-1 pl-1 pr-3 transition hover:bg-ink-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-sm font-semibold text-white">
            {initial}
          </span>
          <span className="hidden max-w-[180px] truncate text-sm font-medium text-ink-700 sm:block">
            {email || "Admin"}
          </span>
          <FiChevronDown
            size={16}
            className={`text-ink-500 transition-transform ${menuOpen ? "rotate-180" : ""}`}
          />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-full mt-2 w-56 animate-rise-in rounded-xl border border-ink-200 bg-white p-1.5 shadow-pop">
            <div className="border-b border-ink-100 px-3 pb-2 pt-1.5">
              <p className="text-xs text-ink-500">Signed in as</p>
              <p className="truncate text-sm font-medium text-ink-900">{email || "Admin"}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setLogOutModal(true);
              }}
              className="mt-1 flex h-9 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <FiLogOut size={16} />
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
