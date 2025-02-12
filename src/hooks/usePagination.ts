import { useMemo, useState } from "react";

const usePagination = (data: any, itemsPerPage: number) => {
  const [currentPage, setCurrentPage] = useState(1);

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [currentPage, data]);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return { currentData, nextPage, prevPage, currentPage, totalPages };
};

export default usePagination;
