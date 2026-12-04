import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";
import ListToolbar from "../../global/ListToolbar";

const NOTIFICATION_SORT_OPTIONS = ["Newest", "Oldest"];

export default function NotificationFilter({ setSearch, sortBy, setSortBy }) {
  return (
    <ListToolbar title="Notifications">
      <SearchInput onSearch={setSearch} />
      <SelectFilter value={sortBy} options={NOTIFICATION_SORT_OPTIONS} onChange={setSortBy} />
    </ListToolbar>
  );
}
