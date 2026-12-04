import { useEffect, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import axios from "../../../axios";
import { processError } from "../../../lib/utils";
import { dateFormate, getYears } from "../../../lib/helpers";
import EmptyState from "../../global/EmptyState";

const years = getYears();

const STATUS_COLORS = {
  Paid: "bg-[#E8FFF3] text-[#4CD964]",
  Pending: "bg-[#FFD29D] text-[#FF9F1C]",
  Unpaid: "bg-[#FFE8E8] text-[#FF3B30]",
};
const formatAmount = (amount) => {
  const value = Number(amount);
  return Number.isFinite(value) ? `$${value.toLocaleString()}` : "---";
};

const DEFAULT_STATUS_COLOR = "bg-[#E6E6E6] text-[#7D7D7D]"; // e.g. "No Tenant"

export default function RentHistory({ propertyId }) {
  const [year, setYear] = useState(years[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!propertyId) return;
    let ignore = false;
    const getRentHistory = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/admin/rent-history/${propertyId}`, {
          params: { year },
        });
        // Latest month first, so the most recent rent status is on top.
        if (!ignore) setHistory([...(response?.data?.data || [])].reverse());
      } catch (error) {
        if (!ignore) {
          setHistory([]);
          processError(error);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getRentHistory();
    return () => {
      ignore = true;
    };
  }, [propertyId, year]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  return (
    <div className="bg-white rounded-[8px] p-4 mt-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="w-[8px] h-[28px] bg-[#0057FF] rounded-[4px]" />
          <span className="font-semibold text-[16px] text-[#181818]">Rent History</span>
        </div>
        {/* Year Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center border border-[#E4E4E4] bg-white px-4 py-2 rounded-full text-[15px] font-normal"
          >
            {year}
            <IoMdArrowDropdown size={20} className="ml-1" />
          </button>
          {dropdownOpen && (
            <ul className="absolute right-0 mt-2 w-32 bg-white border border-[#E4E4E4] rounded-lg shadow-lg z-10">
              {years.map((option) => (
                <li
                  key={option}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${year === option ? "font-bold text-[#003897]" : ""}`}
                  onClick={() => {
                    setYear(option);
                    setDropdownOpen(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* Header Row */}
      <div className="grid grid-cols-6 items-center bg-[#F6F6F6] rounded-[8px] px-4 py-3 font-medium text-[#8C8C8C] text-[14px] mb-2">
        
        <div>Month</div>
        <div>Tenant</div>
        <div>Rent Amount</div>
        <div>Due Date</div>
        <div>Paid Date</div>
        <div>Rent Status</div>
      </div>
      {/* Data Rows */}
      {loading ? (
        [...Array(4)].map((_, idx) => (
          <div key={idx} className="grid grid-cols-6 items-center px-4 py-3 border-b animate-pulse">
            {[...Array(6)].map((__, cell) => (
              <div key={cell} className="h-4 w-16 bg-gray-300 rounded"></div>
            ))}
          </div>
        ))
      ) : history.length === 0 ? (
        <EmptyState message={`No rent history for ${year}.`} />
      ) : (
        history.map((item) => (
          <div
            key={item.month}
            className="grid grid-cols-6 items-center bg-white px-4 py-3 border-b last:border-0 text-[15px]"
          >
            <div>{item.month}</div>
            <div className="truncate max-w-[110px]" title={item.tenantName}>
              {item.tenantName || "---"}
            </div>
            <div>{formatAmount(item.amount)}</div>
            <div>{item.dueDate ? dateFormate(item.dueDate) : "---"}</div>
            <div>{item.paidOn ? dateFormate(item.paidOn) : "---"}</div>
            <div>
              <span
                className={`px-4 py-1 rounded-full text-[13px] font-medium ${STATUS_COLORS[item.paymentStatus] || DEFAULT_STATUS_COLOR}`}
              >
                {item.paymentStatus || "---"}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
