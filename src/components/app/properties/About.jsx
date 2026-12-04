import { useState } from "react";
import { FiGrid, FiMapPin, FiSlash, FiUserCheck } from "react-icons/fi";
import BlockModal from "../block/BlockModal";
import BlockDeletedModal from "../block/BlockDeletedModal";
import StatusBadge from "../../global/StatusBadge";
import ImageViewer from "../../global/ImageViewer";
import { dateFormate } from "../../../lib/helpers";

const hasValue = (value) => value !== undefined && value !== null && value !== "" && value !== "null";

export default function About({ property, blockProperty, isOpen, setIsOpen , unblockProperty , deleteModalIsOpen , setDeleteModalIsOpen , loading }) {

  const [userInfo, setUserInfo] = useState(null);
  const [viewIndex, setViewIndex] = useState(-1);
  const photos = (property?.images || []).map((src, i) => ({ src, title: `${property?.name || "Property"} - photo ${i + 1}` }));
  const shown = photos.slice(0, 5);
  const hidden = photos.length - shown.length;

  const openUnblock = () => {
    setDeleteModalIsOpen(!deleteModalIsOpen);
    setUserInfo({ _id: property?._id, type: "property", user: { _id: property?._id, name: property?.name, profilePicture: property?.images?.[0] } });
  };

  // Only facts the backend returns are shown.
  const facts = [
    { label: "Unique code", value: property?.uniquePropertyCode },
    { label: "Type", value: property?.type },
    { label: "Rent", value: hasValue(property?.rent) ? `$${property.rent}` : undefined },
    { label: "Lease start", value: hasValue(property?.leaseStartDate) ? dateFormate(property.leaseStartDate) : undefined },
    { label: "Lease end", value: hasValue(property?.leaseEndDate) ? dateFormate(property.leaseEndDate) : undefined },
  ].filter((fact) => hasValue(fact.value));

  // One photo fills the row, two share it, three or more show one large picture and up to four small ones.
  const photoClass = (index) => {
    if (shown.length === 1) return "col-span-4 h-[320px]";
    if (shown.length === 2) return "col-span-2 h-[320px]";
    return index === 0 ? "col-span-2 row-span-2 h-[320px]" : "h-[156px]";
  };

  return (
    <div className="card overflow-hidden">
      {shown.length > 0 ? (
        <div className="grid grid-cols-4 gap-2 p-2">
          {shown.map((photo, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setViewIndex(index)}
              title="View full size"
              className={`group relative overflow-hidden rounded-xl bg-ink-100 ${photoClass(index)}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {index === shown.length - 1 && hidden > 0 && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink-900/55 text-lg font-semibold text-white">
                  +{hidden} more
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="m-2 flex h-[200px] flex-col items-center justify-center gap-2 rounded-xl bg-ink-50 text-ink-400">
          <FiGrid size={26} />
          <p className="text-sm">No photos uploaded</p>
        </div>
      )}

      <div className="flex flex-col gap-5 p-5">
        <div className="flex w-full flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="break-words text-2xl font-semibold tracking-tight text-ink-900">
                {property?.name}
              </h2>
              <StatusBadge status={property?.status} />
              {property?.paymentStatus && (
                <span className="flex items-center gap-2 text-sm text-ink-500">
                  Rent <StatusBadge status={property.paymentStatus} />
                </span>
              )}
            </div>
            {property?.address && (
              <p className="mt-2 flex items-start gap-1.5 text-sm text-ink-500">
                <FiMapPin size={15} className="mt-0.5 shrink-0" />
                {property.address}
              </p>
            )}
          </div>
          {property?.isBlocked === true ? (
            <button type="button" onClick={openUnblock} className="btn-danger">
              <FiUserCheck size={16} />
              Remove from Block list
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="btn-secondary border-red-200 text-red-600 hover:bg-red-50"
            >
              <FiSlash size={16} />
              Add to Block list
            </button>
          )}
        </div>

        {facts.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-ink-200 bg-ink-50/60 px-3.5 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{fact.label}</p>
                <p className="mt-1 truncate text-sm font-medium text-ink-900" title={String(fact.value)}>{fact.value}</p>
              </div>
            ))}
          </div>
        )}

        <div>
          <p className="section-title mb-2">
            <span className="h-5 w-1.5 rounded-full bg-brand-600" />
            About Property
          </p>
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-500">
            {property?.description || "No description provided."}
          </p>
        </div>
      </div>

      <ImageViewer images={photos} index={viewIndex} onClose={() => setViewIndex(-1)} />
      <BlockModal
        isOpen={isOpen}
        onClose={() => setIsOpen(!isOpen)}
        block={blockProperty}
        user={property}
        role="Property"
        loading={loading}
      />
      <BlockDeletedModal isOpen={deleteModalIsOpen} onClose={() => setDeleteModalIsOpen(!deleteModalIsOpen)} userInfo={userInfo} unblock={unblockProperty} loading={loading} />
    </div>
  );
}
