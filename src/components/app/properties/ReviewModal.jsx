import { useEffect, useState } from "react";
import Modal from "react-modal";
import moment from "moment";
import { FaStar } from "react-icons/fa";
import axios from "../../../axios";
import { processError } from "../../../lib/utils";
import { renderStars } from "./Reviews";

Modal.setAppElement("#root"); // accessibility ke liye

const PAGE_SIZE = 10;
const STAR_COUNT_KEYS = {
  5: "fiveRatingCount",
  4: "fourRatingCount",
  3: "threeRatingCount",
  2: "twoRatingCount",
  1: "oneRatingCount",
};

export default function ReviewModal({isOpen, closeModal, landlordId}) {
  const [summary, setSummary] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Loads page 1 each time the modal opens, then "Load more" adds the next pages.
  useEffect(() => {
    if (!isOpen || !landlordId) return;
    let ignore = false;
    const getReviews = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/reviews", {
          params: { landlordId, page, limit: PAGE_SIZE },
        });
        if (ignore) return;
        const data = response?.data?.data;
        setSummary(data?.reviewSummary || null);
        setReviews((prev) => (page === 1 ? data?.reviews || [] : [...prev, ...(data?.reviews || [])]));
        setTotalPages(response?.data?.pagination?.totalPages || 1);
      } catch (error) {
        if (!ignore) processError(error);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getReviews();
    return () => {
      ignore = true;
    };
  }, [isOpen, landlordId, page]);

  const handleClose = () => {
    setPage(1);
    setReviews([]);
    setSummary(null);
    closeModal();
  };

  const total = Number(summary?.totalReviews) || 0;
  const average = Number(summary?.avgRating) || 0;

  return (
      <Modal
        isOpen={isOpen}
        onRequestClose={handleClose}
        className="bg-white rounded-lg shadow-lg max-w-4xl w-full p-6 mx-auto mt-20 outline-none max-h-[85vh] overflow-y-auto"
        overlayClassName="fixed inset-0 bg-black/30 flex items-center justify-center z-20"
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <button onClick={handleClose} className="text-gray-500 text-xl">
            ✕
          </button>
        </div>

    <div className="flex  pt-6 ">
        <div className="flex flex-col items-start space-x-4 mb-4 w-[60%] gap-2">
        <h2 className="text-xl font-semibold mb-8">Rating And Reviews</h2>
          <p className="text-4xl font-bold flex items-center gap-1">{average.toFixed(1)} <FaStar className="text-yellow-400 text-2xl" /></p>
          
          <span className="text-gray-600">{total} Reviews</span>
        </div>

        {/* Progress Bars */}
        <div className="space-y-1 mb-6 w-full">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = Number(summary?.[STAR_COUNT_KEYS[star]]) || 0;
            const percent = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <div key={star} className="flex items-center space-x-2">
                <span className="w-6">{star}</span>
                <div className="w-full h-2 bg-gray-200 rounded">
                  <div className="h-2 rounded bg-blue-600" style={{ width: `${percent}%` }}></div>
                </div>
                <span className="w-8 text-right text-sm text-gray-500">{count}</span>
              </div>
            );
          })}
        </div>
    </div>
        {/* Reviews */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="border-b border-gray-200 pb-3 flex flex-col"
            >
              <div className="flex items-center space-x-1 text-yellow-400">
                {renderStars(review.rating)}
              </div>
              <p className="text-gray-700 font-medium">
                {review.isAnonymous ? "Anonymous" : review.tenantName} - {moment(review.createdAt).fromNow()}
              </p>
              {review.comment && (
                <p className="text-gray-600 text-sm mt-1 break-words">{review.comment}</p>
              )}
            </div>
          ))}
          {loading && <p className="text-center text-sm text-gray-500 py-2">Loading reviews...</p>}
          {!loading && reviews.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-2">No reviews yet.</p>
          )}
          {!loading && page < totalPages && (
            <div className="flex justify-center">
              <button
                onClick={() => setPage((prev) => prev + 1)}
                className="text-blue-600 text-sm font-medium"
              >
                Load more
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end mt-4">
          <button
            onClick={handleClose}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            Close
          </button>
        </div>
      </Modal>

  );
}
