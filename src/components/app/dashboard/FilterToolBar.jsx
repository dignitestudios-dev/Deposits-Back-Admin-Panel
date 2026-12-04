import SearchInput from "../../global/SearchInput";
import DateRangeFilter from "../../global/DateRangeFilter";

// Search + date range filter for the "Revenue Generated" table.
export default function FilterToolBar({ onSearch, dateRange, onDateRangeChange }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="section-title">
        <span className="h-5 w-1.5 rounded-full bg-brand-600" />
        Revenue Generated
      </p>
      <div className="flex items-center gap-3">
        <SearchInput onSearch={onSearch} className="w-[240px]" />
        <DateRangeFilter dateRange={dateRange} onChange={onDateRangeChange} />
      </div>
    </div>
  );
}
