import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router";
import StatusBadge from "../../global/StatusBadge";
import EmptyState from "../../global/EmptyState";

export default function PropertieList({properties = []}) {
    const navigate = useNavigate();
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        {/* Header */}
        <div className="grid grid-cols-6 items-center gap-3 rounded-xl bg-ink-50 px-4 py-3">
          <div className="th">Unique Code</div>
          <div className="th">Name</div>
          <div className="th">Type</div>
          <div className="th">Rent</div>
          <div className="th">Status</div>
          <div className="th">Rent Status</div>
        </div>
        {/* Rows */}
        {properties.map((item, idx) => (
          <div
            key={idx}
            onClick={() => navigate(`/properties/${item._id}`)}
            className="grid cursor-pointer grid-cols-6 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
          >
            <div className="flex items-center gap-1.5 font-medium text-brand-600">
              <span>{item.uniquePropertyCode}</span>
              <FiArrowUpRight size={14} />
            </div>
            <div className="truncate font-medium text-ink-900" title={item.name}>{item.name}</div>
            <div>{item.type}</div>
            <div>${item.rent}</div>
            <div>{item.status}</div>
            <div>
              <StatusBadge status={item.paymentStatus} />
            </div>
          </div>
        ))}
        {properties.length === 0 && <EmptyState message="No properties found." />}
      </div>
    </div>
  );
}
