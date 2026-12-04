import { formatStatus } from "../../../lib/helpers";

const PROFILE_TABS = ["pending", "approved", "rejected"];

export default function ProfileFilter({ status, setStatus }) {
  return (
    <div className="flex flex-col space-y-6 bg-white rounded-[10px] p-6 ">
      <div className="flex items-center justify-between ">
        <div>
          <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]">
            <span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span>
            Profile Review
          </p>
        </div>
      </div>
      <div className="flex mb-6 p-1 w-full md:w-1/2 bg-[#F6F6F6] rounded-full">
        {PROFILE_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatus(tab)}
            className={`py-2 rounded-full text-[14px] font-[500] w-full transition-all ${
              status === tab ? "bg-black text-white" : "text-[#181818]"
            }`}
          >
            {formatStatus(tab)}
          </button>
        ))}
      </div>
    </div>
  );
}
