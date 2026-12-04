import Avatar from "./Avatar";
import { FiSlash, FiUserCheck } from "react-icons/fi";

// Banner at the top of a tenant / landlord details page.
// `stats` is an optional list of { label, value } shown on the right.
export default function ProfileHeader({ name, role, picture, isBlocked, onBlock, onUnblock, stats = [] }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative h-32 bg-gradient-to-r from-brand-800 via-brand-600 to-brand-400 sm:h-36">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute bottom-[-70px] right-24 h-48 w-48 rounded-full bg-white/10" />
        {stats.length > 0 && (
          <div className="absolute right-4 top-4 hidden divide-x divide-white/20 rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur md:flex">
            {stats.map((stat) => (
              <div key={stat.label} className="px-5 py-3">
                <p className="text-xs text-white/80">{stat.label}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-6 pb-5">
        <div className="-mt-12 flex items-end gap-4">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-card">
            <Avatar src={picture} name={name} className="h-full w-full text-2xl" />
          </div>
          <div className="pb-1">
            <p className="text-2xl font-semibold tracking-tight text-ink-900">{name}</p>
            <p className="text-sm text-ink-500">{role}</p>
          </div>
        </div>
        {isBlocked === true ? (
          <button type="button" onClick={onUnblock} className="btn-danger">
            <FiUserCheck size={16} />
            Remove from Block list
          </button>
        ) : (
          <button
            type="button"
            onClick={onBlock}
            className="btn-secondary border-red-200 text-red-600 hover:bg-red-50"
          >
            <FiSlash size={16} />
            Add to Block list
          </button>
        )}
      </div>
    </div>
  );
}
