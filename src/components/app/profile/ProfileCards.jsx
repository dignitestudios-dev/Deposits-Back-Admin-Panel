import { useState } from "react";

import { MdOutlineEmail } from "react-icons/md";
import { RiMenu2Line } from "react-icons/ri";
import { FiArrowRight } from "react-icons/fi";
import ProfileDetailModal from "./ProfileDetailModal";
import StatusBadge from "../../global/StatusBadge";
import EmptyState from "../../global/EmptyState";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";

export default function ProfileCards({ profile, pagination, setPage, loading, onReview, emptyMessage }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="space-y-4">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {profile.map((user) => (
          <div
            className="flex flex-col justify-center items-center gap-3 bg-white rounded-[10px] p-4 "
            key={user._id}
          >
            <img
              src={user?.profilePicture}
              alt=""
              className="w-[70px] h-[70px] rounded-full bg-slate-300 object-cover"
            />
            <p className="text-[16px] font-[500] text-[#181818] text-center break-words max-w-full">{user.name}</p>
            <StatusBadge status={user.status} palette="dashboard" />
            <div className="bg-[#F6F6F6] w-[250px] border border-[#E3DBDB] rounded-[8px]  px-2 py-4 space-y-4">
              <div className="flex items-start  gap-2">
                <MdOutlineEmail size={22} className="shrink-0" />
                <p className="text-[16px] flex flex-col font-[500] text-[#181818] min-w-0">
                  Email
                  <span className="text-[14px] font-[500] text-[#565656] break-all">
                    {user.email}
                  </span>
                </p>
              </div>
              <div className="flex items-start  gap-2">
                <RiMenu2Line size={22} />
                <p className="text-[16px] flex flex-col font-[500] text-[#181818]">
                  Last four digits of SSN
                  <span className="text-[14px] font-[500] text-[#565656]">
                    {user.lastFourSSN || "--"}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-16 p-2">
              <p className="text-[13px] font-[300] text-[#565656]">
                Joined on{" "}
                <span className="text-[13px] font-[400] text-[#181818]">
                {dateFormate(user.createdAt)}
                </span>
              </p>
              <button onClick={() => setSelected(user)} className=" text-[13px] flex items-center gap-2 font-[500] text-[#003897]">
                View{" "}
                <span>
                  <FiArrowRight size={20} />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
      {!loading && profile.length === 0 && (
        <div className="bg-white rounded-[10px]">
          <EmptyState message={emptyMessage || "No profiles found in this tab."} />
        </div>
      )}
      <ProfileDetailModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        profile={selected}
        onReview={onReview}
      />
      <div className="flex justify-end my-4">
      <Pagination pagnition={pagination} setPageNo={setPage}/>
    </div>
    </div>
  );
}
