import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  total: number;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ total, page, limit, onPageChange }: PaginationProps) => {
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex items-center justify-center  gap-1">
      {/* Previous */}
      <Button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="py-2 bg-white h-full cursor-pointer"
      >
        <ChevronLeft />
      </Button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <div
          key={p}
          className={`w-10 text-center py-2 select-none text-sm rounded-md cursor-pointer ${
            p === page ? "bg-[#E4E4E4]" : "bg-white"
          }`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </div>
      ))}

      {/* Next */}
      <Button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="py-2 bg-white h-full cursor-pointer"
      >
        <ChevronRight />
      </Button>
    </div>
  );
};

export default Pagination;
