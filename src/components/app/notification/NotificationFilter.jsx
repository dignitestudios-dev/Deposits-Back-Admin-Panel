import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";

const NOTIFICATION_SORT_OPTIONS = ["Newest", "Oldest"];

export default function NotificationFilter({ setSearch, sortBy, setSortBy }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]">
          <span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span>
          Notification
        </p>
      </div>
      <div className="flex items-center gap-2">
        <SearchInput onSearch={setSearch} />
        <SelectFilter value={sortBy} options={NOTIFICATION_SORT_OPTIONS} onChange={setSortBy} />
      </div>
    </div>
  );
}
