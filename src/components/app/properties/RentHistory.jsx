import { useEffect, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import axios from "../../../axios";
import { processError } from "../../../lib/utils";
import { dateFormate, getYears } from "../../../lib/helpers";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";

const years = getYears();

const formatAmount = (amount) => {
  const value = Number(amount);
  return Number.isFinite(value) ? `$${value.toLocaleString()}` : "---";
};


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
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="section-title">
          <span className="h-5 w-1.5 rounded-full bg-brand-600" />
          Rent History
        </p>
        {/* Year Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex h-10 items-center gap-1 rounded-full border border-ink-200 bg-white pl-4 pr-2.5 text-sm font-medium text-ink-700 transition hover:bg-ink-50"
          >
            {year}
            <IoMdArrowDropdown size={20} className={`text-ink-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>
          {dropdownOpen && (
            <ul className="absolute right-0 z-20 mt-2 w-32 animate-rise-in rounded-xl border border-ink-200 bg-white p-1 shadow-pop">
              {years.map((option) => (
                <li
                  key={option}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-sm hover:bg-ink-100 ${year === option ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-700"}`}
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
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Header Row */}
          <div className="grid grid-cols-6 items-center gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">Month</div>
            <div className="th">Tenant</div>
            <div className="th">Rent Amount</div>
            <div className="th">Due Date</div>
            <div className="th">Paid Date</div>
            <div className="th">Rent Status</div>
          </div>
          {/* Data Rows */}
          {loading ? (
            [...Array(4)].map((_, idx) => (
              <div key={idx} className="grid animate-pulse grid-cols-6 items-center gap-3 border-b border-ink-100 px-4 py-4">
                {[...Array(6)].map((__, cell) => (
                  <div key={cell} className="h-4 w-16 rounded bg-ink-100"></div>
                ))}
              </div>
            ))
          ) : history.length === 0 ? (
            <EmptyState message={`No rent history for ${year}.`} />
          ) : (
            history.map((item) => (
              <div
                key={item.month}
                className="grid grid-cols-6 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 last:border-0"
              >
                <div className="font-medium text-ink-900">{item.month}</div>
                <div className="truncate" title={item.tenantName}>
                  {item.tenantName || "---"}
                </div>
                <div>{formatAmount(item.amount)}</div>
                <div>{item.dueDate ? dateFormate(item.dueDate) : "---"}</div>
                <div>{item.paidOn ? dateFormate(item.paidOn) : "---"}</div>
                <div>
                  {item.paymentStatus ? <StatusBadge status={item.paymentStatus} /> : "---"}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
