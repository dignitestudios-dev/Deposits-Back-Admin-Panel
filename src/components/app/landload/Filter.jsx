import SearchInput from "../../global/SearchInput";
import SelectFilter from "../../global/SelectFilter";
import ListToolbar from "../../global/ListToolbar";

const RENT_STATUSES = ["All", "Paid", "Pending", "Unpaid"];
const PROPERTY_TYPES = ["All", "Apartment", "House", "Condo", "Townhouse", "Duplex", "Office", "Retail", "Warehouse", "Land"];

// Filters for the property list on the tenant / landlord details pages.
export default function Filter({setType,setRentStatus,setSearch ,type,rentStatus}) {
  return (
    <ListToolbar title="Properties">
      <SearchInput onSearch={setSearch} />
      <SelectFilter
        value={rentStatus}
        display={rentStatus === "All" ? "Rent Status" : rentStatus}
        options={RENT_STATUSES}
        onChange={setRentStatus}
      />
      <SelectFilter
        value={type}
        display={type === "All" ? "Type" : type}
        options={PROPERTY_TYPES}
        onChange={setType}
      />
    </ListToolbar>
  );
}
