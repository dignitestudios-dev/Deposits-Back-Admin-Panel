import SearchInput from "../../global/SearchInput";
import DateRangeFilter from "../../global/DateRangeFilter";

export default function BlockFilter({ setSearch, dateRange, setDateRange }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]">
          <span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span>
          Block List
        </p>
      </div>
      <div className="flex items-center gap-2">
        <SearchInput onSearch={setSearch} />
        <DateRangeFilter dateRange={dateRange} onChange={setDateRange} />
      </div>
    </div>
  );
}
