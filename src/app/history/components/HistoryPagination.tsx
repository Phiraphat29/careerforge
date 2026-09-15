import { Pagination } from "@heroui/react";

interface HistoryPaginationProps {
  page: number;
  setPage: (page: number | ((p: number) => number)) => void;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export default function HistoryPagination({
  page,
  setPage,
  totalPages,
  totalItems,
  itemsPerPage,
}: HistoryPaginationProps) {
  if (totalItems === 0 || totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (page <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (page >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(1, "...", page - 1, page, page + 1, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="mt-8 flex justify-center">
      <Pagination>
        <Pagination.Summary>
          Showing {(page - 1) * itemsPerPage + 1}-
          {Math.min(page * itemsPerPage, totalItems)} of {totalItems} results
        </Pagination.Summary>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous
              className="transition-all duration-300 ease-in-out"
              onPress={() => setPage((p) => Math.max(1, p - 1))}
            >
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          {getPageNumbers().map((p, i) => (
            <Pagination.Item key={i}>
              {p === "..." ? (
                <Pagination.Ellipsis />
              ) : (
                <Pagination.Link
                  className="transition-all duration-300 ease-in-out"
                  isActive={page === p}
                  onPress={() => setPage(p as number)}
                >
                  {p}
                </Pagination.Link>
              )}
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Next
              className="transition-all duration-300 ease-in-out"
              onPress={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </div>
  );
}
