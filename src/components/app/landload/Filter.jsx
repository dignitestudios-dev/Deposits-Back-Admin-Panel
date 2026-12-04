import { IoMdArrowDropdown } from "react-icons/io";
import { useState } from "react";
import SearchInput from "../../global/SearchInput";

const RENT_STATUSES = ["All", "Paid", "Pending", "Unpaid"];
const PROPERTY_TYPES = ["All", "Apartment", "House", "Condo", "Townhouse", "Duplex", "Office", "Retail", "Warehouse", "Land"];

// Filters for the property list on the tenant / landlord details pages.
export default function Filter({setType,setRentStatus,setSearch ,type,rentStatus}) {
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <div className="flex items-center justify-between  ">
     
      <div>
      <p className="text-[16px] flex items-center gap-2 font-[500] text-[#181818]"><span className="h-[32px] w-[12px] bg-gradient-to-t from-[#003897] to-[#0151DA] rounded-[4px]"></span> Properties</p>
      </div>
   <div className="flex items-center gap-2">
      {/* Search */}
      <SearchInput onSearch={setSearch} />
      {/* Rent Status Dropdown */}
      <div className="relative">
        <button
          className="flex items-center bg-white border border-[#E4E4E4] rounded-full px-4 h-10 text-[16px] font-[300]"
          onClick={() => setOpenDropdown(openDropdown === "rent" ? null : "rent")}
        >
          {rentStatus === "All" ? "Rent Status" : rentStatus}
          <IoMdArrowDropdown size={20} className="ml-1" />
        </button>
        {openDropdown === "rent" && (
          <div className="absolute left-0 mt-2 w-[150px] bg-white border border-[#E4E4E4] rounded-lg shadow-lg z-10">
            {RENT_STATUSES.map(option => (
              <div
                key={option}
                className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setRentStatus(option);
                  setOpenDropdown(null);
                 
                }}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Property Type Dropdown */}
      <div className="relative">
        <button
          className="flex items-center bg-white border border-[#E4E4E4] rounded-full px-6 h-10 text-[16px] font-[300]"
          onClick={() => setOpenDropdown(openDropdown === "type" ? null : "type")}
        >
          {type === "All" ? "Type" : type}
          <IoMdArrowDropdown size={20} className="ml-1" />
        </button>
        {openDropdown === "type" && (
          <div className="absolute left-0 mt-2 w-[150px] bg-white border border-[#E4E4E4] rounded-lg shadow-lg z-10">
            {PROPERTY_TYPES.map(option => (
              <div
                key={option}
                className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setType(option);
                  setOpenDropdown(null);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
