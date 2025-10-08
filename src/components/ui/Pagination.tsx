import {ChevronLeft, ChevronRight} from "lucide-react";
import {cnBase} from "tailwind-variants";

interface PaginationProps {
  className?: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({className, currentPage, totalPages, onPageChange}: PaginationProps) => {
  return (
    <div className={cnBase("mx-auto grid grid-flow-col items-center gap-2 text-xl", className)}>
      <button
        className="h-full cursor-pointer rounded-lg px-3 transition-colors hover:bg-blue-400 hover:text-white disabled:text-gray-400 disabled:hover:bg-transparent"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft />
      </button>

      {Array.from({length: totalPages}, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={cnBase(
            "cursor-pointer rounded-lg px-3 py-1 hover:bg-blue-400 hover:text-white",
            page === currentPage && "bg-blue-400 text-white",
          )}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        className="h-full cursor-pointer rounded-lg px-3 transition-colors hover:bg-blue-400 hover:text-white disabled:text-gray-400 disabled:hover:bg-transparent"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
};
