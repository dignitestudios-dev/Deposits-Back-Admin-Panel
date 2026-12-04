import { FiZap } from "react-icons/fi";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import ReviewModal from "./ReviewModal";
import { useState } from "react";

export const renderStars = (rating) =>
  [1, 2, 3, 4, 5].map((position) => {
    if (rating >= position) return <FaStar key={position} />;
    if (rating >= position - 0.5) return <FaStarHalfAlt key={position} />;
    return <FaRegStar key={position} />;
  });

// Rating card of the property's landlord (reviews belong to the landlord).
export default function Reviews({ avgRating, reviewCount, landlordId }) {
  const [openModal, setOpenModal] = useState(false);
  const count = Number(reviewCount) || 0;
  const rating = count > 0 ? Number(avgRating) || 0 : 0;

  return (
    <div className="flex w-full flex-col items-center gap-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div className="flex items-center gap-2 w-full">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-800/30">
          <FiZap className="text-emerald-900" />
        </div>

        <span className="text-base font-medium text-emerald-900">
          Rating and reviews
        </span>
      </div>

      <div className="flex w-full items-center gap-6">
        <span className="text-5xl font-semibold leading-none text-emerald-900 ">
          {count > 0 ? rating.toFixed(1) : "--"}
        </span>

        <div className="flex flex-col text-xl text-emerald-700 gap-1">
          <div className="flex items-center gap-1">{renderStars(rating)}</div>
          <span className="text-sm text-emerald-900">
            {count > 0 ? <>Based on <span>{count}</span> Reviews</> : "No reviews yet"}
          </span>
        </div>
      </div>

      <button
        onClick={() => setOpenModal(true)}
        disabled={!landlordId || count === 0}
        className="btn-secondary w-full text-emerald-900 hover:bg-white/70"
      >
        Read Reviews
      </button>
      <ReviewModal
        isOpen={openModal}
        closeModal={() => setOpenModal(false)}
        landlordId={landlordId}
      />
    </div>
  );
}
