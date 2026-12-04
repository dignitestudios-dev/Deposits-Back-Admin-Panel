import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";
import ListToolbar from "../../global/ListToolbar";

const SUBSCRIPTION_STATUS_OPTIONS = ["All", "Active", "Pending", "Cancelled"];

export default function SubscriptionFilter({ setSearch, status, setStatus }) {
  return (
    <ListToolbar title="Subscription Management">
      <SearchInput onSearch={setSearch} />
      <SelectFilter
        value={status}
        display={status === "All" ? "Status" : status}
        options={SUBSCRIPTION_STATUS_OPTIONS}
        onChange={setStatus}
      />
    </ListToolbar>
  );
}
