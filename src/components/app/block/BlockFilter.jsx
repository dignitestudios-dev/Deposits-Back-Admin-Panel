import SearchInput from "../../global/SearchInput";
import DateRangeFilter from "../../global/DateRangeFilter";
import ListToolbar from "../../global/ListToolbar";

export default function BlockFilter({ setSearch, dateRange, setDateRange }) {
  return (
    <ListToolbar title="Block List">
      <SearchInput onSearch={setSearch} />
      <DateRangeFilter dateRange={dateRange} onChange={setDateRange} />
    </ListToolbar>
  );
}
