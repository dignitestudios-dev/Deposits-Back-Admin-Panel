import { FaAngleRight, FaChevronLeft } from "react-icons/fa6";

export default function Pagination({ pagnition, setPageNo }) {
  const currentPage = Number(pagnition?.page || pagnition?.currentPage) || 1;
  const totalPages = Number(pagnition?.totalPages) || 1;
  const totalItems = pagnition?.totalItems ?? pagnition?.total;

  // Nothing to page through when there are no records.
  if (Number(totalItems) === 0 || Number(pagnition?.totalPages) === 0) {
    return null;
  }

  const canGoBack = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const getPagination = () => {
    const pages = [];

    if (totalPages <= 3) {
      // agar total pages 3 ya kam ho toh direct sab dikhado
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 2) {
        // start pages
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 1) {
        // end pages
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        // middle pages
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }

    return pages;
  };

  const paginationItems = getPagination();

  return (
    <div className="flex items-center gap-1">
      {/* Previous Button */}
      <button
        type="button"
        aria-label="Previous page"
        onClick={() => setPageNo(Math.max(currentPage - 1, 1))}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 transition hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        disabled={!canGoBack}
      >
        <FaChevronLeft size={12} />
      </button>

      {/* Pages */}
      {paginationItems.map((page, idx) =>
        page === "..." ? (
          <span key={idx} className="px-1 text-sm text-ink-400">
            ...
          </span>
        ) : (
          <button
            type="button"
            key={idx}
            onClick={() => setPageNo(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`h-9 min-w-[36px] rounded-lg px-2 text-sm font-medium transition ${
              page === currentPage
                ? "bg-brand-600 text-white shadow-card"
                : "text-ink-500 hover:bg-ink-100"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next Button */}
      <button
        type="button"
        aria-label="Next page"
        onClick={() => setPageNo(Math.min(currentPage + 1, totalPages))}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 transition hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        disabled={!canGoNext}
      >
        <FaAngleRight size={14} />
      </button>
    </div>
  );
}
