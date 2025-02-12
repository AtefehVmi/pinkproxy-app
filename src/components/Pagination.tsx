import React from "react";
import ChevronIcon from "public/icons/chevron-right.svg";

type PaginationProps = {
  pagination: {
    currentPage: number;
    totalPages: number;
    nextPage: () => void;
    prevPage: () => void;
  };
};

const Pagination = ({ pagination }: PaginationProps) => {
  const { currentPage, totalPages, nextPage, prevPage } = pagination;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-1 items-center justify-between">
      <div>
        <nav
          className="isolate inline-flex gap-1.5 -space-x-px rounded-md shadow-xs"
          aria-label="Pagination"
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              prevPage();
            }}
            className="relative inline-flex items-center px-2.5 py-2.5 text-gray-400 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
          >
            <ChevronIcon className="rotate-180" />
          </button>
          {/* Page Numbers */}
          {pages.map((page) => (
            <button
              key={page}
              onClick={(e) => {
                e.preventDefault();
              }}
              className={`relative inline-flex items-center px-4 py-[9px] rounded text-base font-semibold border border-tertiary ${
                page === currentPage
                  ? "bg-primary text-white"
                  : "text-black bg-white"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={(e) => {
              e.preventDefault();
              nextPage();
            }}
            className="relative inline-flex items-center px-2.5 py-2.5 text-gray-400 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
          >
            <ChevronIcon />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
