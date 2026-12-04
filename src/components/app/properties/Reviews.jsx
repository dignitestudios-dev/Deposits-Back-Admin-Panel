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
    <div className="bg-[#D6F4C7] rounded-[10px] p-5 w-full flex flex-col items-center gap-6">
      <div className="flex items-center gap-2 w-full">
        <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full border-[#2A4D14] border-[1px]">
          <FiZap className="text-[#2A4D14]" />
        </div>

        <span className="text-[#2A4D14] font-[400] text-[16px]">
          Rating and reviews
        </span>
      </div>

      <div className="flex  items-center w-full gap-6 mt-2">
        <span className="text-[54px] font-[600] text-[#2A4D14] leading-none ">
          {count > 0 ? rating.toFixed(1) : "--"}
        </span>

        <div className="flex flex-col text-[#2A4D14] text-[22px] gap-1">
          <div className="flex items-center gap-1">{renderStars(rating)}</div>
          <span className="text-[16px] text-[#2A4D14]">
            {count > 0 ? <>Based on <span>{count}</span> Reviews</> : "No reviews yet"}
          </span>
        </div>
      </div>

      <button
        onClick={() => setOpenModal(true)}
        disabled={!landlordId || count === 0}
        className="w-full bg-white text-[#2A4D14] font-[400] rounded-full py-2 mt-2  text-[18px] disabled:opacity-60 disabled:cursor-not-allowed"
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
