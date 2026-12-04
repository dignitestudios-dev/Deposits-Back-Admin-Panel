import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";

const SUBSCRIPTION_STATUS_OPTIONS = ["All", "Active", "Pending", "Cancelled"];

export default function SubscriptionFilter({ setSearch, status, setStatus }) {
  return (
    <div className="flex items-center justify-between gap-10 ">
      <div>
      <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]"><span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span> Subscription Management</p>
      </div>
      <div className="flex items-center gap-2">
        <SearchInput onSearch={setSearch} />
        <SelectFilter value={status} options={SUBSCRIPTION_STATUS_OPTIONS} onChange={setStatus} />
      </div>
    </div>
  );
}
