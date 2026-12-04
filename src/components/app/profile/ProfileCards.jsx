import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { RiMenu2Line } from "react-icons/ri";
import { FiArrowRight } from "react-icons/fi";
import ProfileDetailModal from "./ProfileDetailModal";
import StatusBadge from "../../global/StatusBadge";
import EmptyState from "../../global/EmptyState";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import Avatar from "../../global/Avatar";

export default function ProfileCards({ profile, pagination, setPage, loading, onReview, emptyMessage }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="space-y-4">
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {loading &&
          [...Array(8)].map((_, idx) => (
            <div key={idx} className="card flex animate-pulse flex-col items-center gap-3 p-5">
              <div className="h-[70px] w-[70px] rounded-full bg-ink-100" />
              <div className="h-4 w-32 rounded bg-ink-100" />
              <div className="h-5 w-20 rounded-full bg-ink-100" />
              <div className="h-24 w-full rounded-xl bg-ink-50" />
            </div>
          ))}
        {!loading && profile.map((user) => (
          <div className="card flex flex-col items-center gap-3 p-5 transition-shadow hover:shadow-pop" key={user._id}>
            <Avatar src={user?.profilePicture} name={user?.name} className="h-[70px] w-[70px]" />
            <p className="max-w-full break-words text-center text-base font-semibold text-ink-900">{user.name}</p>
            <StatusBadge status={user.status} />
            <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-ink-50 p-4">
              <div className="flex items-start gap-2.5">
                <MdOutlineEmail size={20} className="mt-0.5 shrink-0 text-ink-500" />
                <p className="flex min-w-0 flex-col text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Email
                  <span className="mt-0.5 break-all text-sm font-medium normal-case tracking-normal text-ink-900">
                    {user.email}
                  </span>
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <RiMenu2Line size={20} className="mt-0.5 shrink-0 text-ink-500" />
                <p className="flex flex-col text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Last four digits of SSN
                  <span className="mt-0.5 text-sm font-medium normal-case tracking-normal text-ink-900">
                    {user.lastFourSSN || "--"}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex w-full items-center justify-between pt-1">
              <p className="text-xs text-ink-500">
                Joined on{" "}
                <span className="font-medium text-ink-900">{dateFormate(user.createdAt)}</span>
              </p>
              <button
                type="button"
                onClick={() => setSelected(user)}
                className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-800"
              >
                View <FiArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {!loading && profile.length === 0 && (
        <div className="card">
          <EmptyState message={emptyMessage || "No profiles found in this tab."} />
        </div>
      )}
      <ProfileDetailModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        profile={selected}
        onReview={onReview}
      />
      <div className="flex justify-end">
        {!loading && <Pagination pagnition={pagination} setPageNo={setPage}/>}
      </div>
    </div>
  );
}
