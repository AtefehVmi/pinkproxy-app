import React from "react";

interface PaginationButtonProps {
  pageNumber: number;
  currentPage: number;
  onClick: (pageNumber: number) => void;
  disabled?: boolean;
}

const PaginationButton: React.FC<PaginationButtonProps> = ({
  pageNumber,
  currentPage,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      className={`px-3.5 py-2 h-full text-sm font-medium rounded-10 ${
        currentPage === pageNumber ? "text-white bg-primaryBlue" : ""
      }`}
      onClick={() => onClick(pageNumber)}
      disabled={disabled}
    >
      {pageNumber}
    </button>
  );
};

export default PaginationButton;
