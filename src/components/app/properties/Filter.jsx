import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";
import ListToolbar from "../../global/ListToolbar";

export default function Filter({type,setType,status,setStatus,setSearch,sortBy,setSortBy}) {
  return (
    <ListToolbar title="Properties">
      <SearchInput onSearch={setSearch} />
      <SelectFilter value={status} options={["Unpaid", "Pending", "Paid"]} onChange={setStatus} />
      <SelectFilter value={type} options={["Occupied", "Vacant"]} onChange={setType} />
      <SelectFilter value={sortBy} options={["Newest", "Oldest"]} onChange={setSortBy} />
    </ListToolbar>
  );
}
