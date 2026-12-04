import { NavLink, useLocation } from "react-router";
import { useState } from "react";
import { FiChevronDown, FiLogOut } from "react-icons/fi";
import { sidebarData } from "../../static/Sidebar";
import { logo } from "../../assets/export";
import useApp from "../../context/AppContext";

const itemBase =
  "group flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors";
const itemIdle = "text-ink-500 hover:bg-ink-100 hover:text-ink-900";
const itemActive = "bg-brand-50 text-brand-700";

const Sidebaar = ({ onNavigate }) => {
  const { pathname } = useLocation();
  const { setLogOutModal } = useApp();
  // Groups are open by default when one of their pages is showing.
  const [openGroups, setOpenGroups] = useState({});

  const isGroupOpen = (item) =>
    item.children.some((child) => pathname.startsWith(child.link)) ||
    Boolean(openGroups[item.title]);

  const toggleGroup = (title) =>
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-3 px-5">
        <img src={logo} alt="Deposits Back" className="h-8 w-auto" />
        <span className="text-[15px] font-semibold tracking-tight text-ink-900">
          Admin Panel
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
          Menu
        </p>
        {sidebarData.map((item) => {
          const Icon = item.icon;
          if (item.children) {
            const open = isGroupOpen(item);
            const childActive = item.children.some((c) => pathname.startsWith(c.link));
            return (
              <div key={item.title}>
                <button
                  type="button"
                  onClick={() => toggleGroup(item.title)}
                  aria-expanded={open}
                  className={`${itemBase} ${childActive ? "text-brand-700" : itemIdle}`}
                >
                  <Icon size={18} className="shrink-0" />
                  <span className="flex-1 text-left">{item.title}</span>
                  <FiChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && (
                  <div className="ml-[22px] mt-1 space-y-1 border-l border-ink-200 pl-3">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.link}
                        to={child.link}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          `${itemBase} h-9 ${isActive ? itemActive : itemIdle}`
                        }
                      >
                        {child.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return (
            <NavLink
              key={item.link}
              to={item.link}
              onClick={onNavigate}
              className={({ isActive }) => `${itemBase} ${isActive ? itemActive : itemIdle}`}
            >
              <Icon size={18} className="shrink-0" />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-ink-200 p-3">
        <button
          type="button"
          onClick={() => setLogOutModal(true)}
          className={`${itemBase} text-ink-500 hover:bg-red-50 hover:text-red-600`}
        >
          <FiLogOut size={18} />
          Log out
        </button>
      </div>
    </div>
  );
};
export default Sidebaar;
