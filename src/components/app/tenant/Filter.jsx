import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";
import ListToolbar from "../../global/ListToolbar";

// Title, search and sort for the tenant and landlord lists.
export default function Filter({name,setSearch,filter,setFilter}) {
  return (
    <ListToolbar title={name}>
      <SearchInput onSearch={setSearch} />
      <SelectFilter value={filter} options={["Newest", "Oldest"]} onChange={setFilter} />
    </ListToolbar>
  );
}
