import SearchInput from "../../global/SearchInput";
import DateRangeFilter from "../../global/DateRangeFilter";

// Search + date range filter for the "Revenue Generated" table.
export default function FilterToolBar({ onSearch, dateRange, onDateRangeChange }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]"><span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span> Revenue Generated</p>
      <div className="flex items-center gap-3 ">
        <SearchInput onSearch={onSearch} className="w-[250px]" />
        <DateRangeFilter dateRange={dateRange} onChange={onDateRangeChange} />
      </div>
    </div>
  );
}
