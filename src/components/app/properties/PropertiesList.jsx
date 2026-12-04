import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router";
import { dateFormate } from "../../../lib/helpers";
import Pagination from "../../global/Pagination";
import EmptyState from "../../global/EmptyState";
import StatusBadge from "../../global/StatusBadge";
import Avatar from "../../global/Avatar";

export default function PropertiesList({properties,pagination,setPage,filtered}) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="grid grid-cols-8 gap-3 rounded-xl bg-ink-50 px-4 py-3">
            <div className="th">Unique Code</div>
            <div className="th">Property Name</div>
            <div className="th">Lease Start</div>
            <div className="th">Lease End</div>
            <div className="th">Rent</div>
            <div className="th">Owner</div>
            <div className="th">Rent Status</div>
            <div className="th">Status</div>
          </div>
          {/* Rows */}
          {properties.map((property, idx) => (
            <div
              key={idx}
              onClick={() => navigate(`/properties/${property._id}`)}
              className="grid cursor-pointer grid-cols-8 items-center gap-3 border-b border-ink-100 px-4 py-3.5 text-sm text-ink-700 transition-colors last:border-0 hover:bg-ink-50/70"
            >
              <div className="flex items-center gap-1.5 font-medium text-brand-600">
                <span>{property.uniquePropertyCode}</span>
                <FiArrowUpRight size={14} />
              </div>
              <div className="truncate font-medium text-ink-900" title={property.name}>{property.name}</div>
              <div>{property.leaseStartDate==="null" ? "--" : dateFormate(property.leaseStartDate) }</div>
              <div>{property.leaseEndDate==="null" ? "--" : dateFormate(property.leaseEndDate) }</div>
              <div>${property.rent}</div>
              <div className="flex min-w-0 items-center gap-2">
                <Avatar src={property.landlord.profilePicture} name={property.landlord.name} className="h-7 w-7" />
                <span className="truncate">{property.landlord.name || property.tenant.name}</span>
              </div>
              <div>
                <StatusBadge status={property.paymentStatus} />
              </div>
              <div>{property.status}</div>
            </div>
          ))}
          {properties.length === 0 && <EmptyState filtered={filtered} />}
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Pagination pagnition={pagination} setPageNo={setPage}/>
      </div>
    </div>
  );
}
