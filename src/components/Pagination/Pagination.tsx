"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import style from "./pagination.module.css";

import NextIcon from "public/icons/right-arrow.svg";
import PrevIcon from "public/icons/left-arrow.svg";
import PaginationButton from "./PaginationButton";
import PaginationButtton from "./PaginationButton";
import cn from "@/utils/cn";

interface PaginationProps {
  limit: number;
  offset: number;
  totalCount?: number;
  isDataAvailable: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  limit,
  offset,
  totalCount,
  isDataAvailable,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [currentLimit, setCurrentLimit] = useState<number>(limit);
  const [currentOffset, setCurrentOffset] = useState<number>(offset);
  const [totalPages, setTotalPages] = useState<number | undefined>(1);

  useEffect(() => {
    if (!totalCount) {
      return setTotalPages(undefined);
    }
    setTotalPages(Math.ceil(totalCount / currentLimit));
  }, [totalCount, currentLimit]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const newLimit = Number(params.get("limit") ?? limit);
    const newOffset = Number(params.get("offset") ?? offset);
    setCurrentLimit(newLimit);
    setCurrentOffset(newOffset);
  }, [searchParams.toString()]);

  const handlePageChange = (newOffset: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("offset", newOffset.toString());
    setCurrentOffset(newOffset);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const handleSetLimit = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLimit = Number(e.target.value);
    const params = new URLSearchParams(searchParams);
    params.set("limit", newLimit.toString());
    params.set("offset", "0"); // Reset offset when limit changes
    setCurrentLimit(newLimit);
    setCurrentOffset(0);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const pageNumberButtons = () => {
    const currentPage = Math.floor(currentOffset / currentLimit) + 1;
    if (!totalPages) {
      return <></>;
    }
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => (
        <PaginationButton
          key={i + 1}
          pageNumber={i + 1}
          currentPage={currentPage}
          onClick={() => handlePageChange(i * currentLimit)}
        />
      ));
    } else {
      const pages = [];
      if (currentPage > 2) {
        pages.push(
          <PaginationButtton
            key={1}
            pageNumber={1}
            currentPage={currentPage}
            onClick={() => handlePageChange(0)}
          />
        );
        pages.push(
          <span
            key="start-ellipsis"
            className="px-3.5 py-2 h-full text-sm font-medium"
          >
            ...
          </span>
        );
      }
      if (currentPage > 1) {
        pages.push(
          <PaginationButton
            key={currentPage - 1}
            pageNumber={currentPage - 1}
            currentPage={currentPage}
            onClick={() => handlePageChange((currentPage - 2) * currentLimit)}
          />
        );
      }
      pages.push(
        <PaginationButton
          key={currentPage}
          pageNumber={currentPage}
          currentPage={currentPage}
          onClick={() => handlePageChange((currentPage - 1) * currentLimit)}
        />
      );
      if (currentPage < totalPages) {
        pages.push(
          <PaginationButton
            key={currentPage + 1}
            pageNumber={currentPage + 1}
            currentPage={currentPage}
            onClick={() => handlePageChange(currentPage * currentLimit)}
          />
        );
      }
      if (currentPage < totalPages - 1) {
        pages.push(
          <span
            key="end-ellipsis"
            className="px-3.5 py-2 h-full text-sm font-medium"
          >
            ...
          </span>
        );
        pages.push(
          <PaginationButton
            key={totalPages}
            pageNumber={totalPages}
            currentPage={currentPage}
            onClick={() => handlePageChange((totalPages - 1) * currentLimit)}
          />
        );
      }
      return pages;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const currentPage = Math.floor(currentOffset / currentLimit) + 1;

  return (
    <div className="flex flex-col lg:flex-row gap-5 lg:gap-12 pt-6 pb-5">
      <div
        className="flex items-center justify-center px-3"
        style={{ borderRadius: "3px" }}
      >
        <button
          className="px-3 h-full"
          onClick={() => handlePageChange(currentOffset - currentLimit)}
          disabled={currentOffset === 0}
        >
          <PrevIcon />
        </button>
        <span className="flex items-center text-sm ">
          {pageNumberButtons()}
        </span>
        <button
          className="px-3"
          onClick={() => handlePageChange(currentOffset + currentLimit)}
          disabled={
            isDataAvailable &&
            !!totalCount &&
            currentOffset + currentLimit >= totalCount
          }
        >
          <NextIcon />
        </button>
      </div>
      <div className="flex gap-2.5 items-center">
        <select
          value={currentLimit}
          onChange={handleSetLimit}
          className={cn(style.select, "dark:bg-dark-300")}
        >
          {[10, 15, 20, 25, 30, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      <div className="grow">
        {totalCount && (
          <p className="text-sm">
            Showing{" "}
            <span className="font-medium">
              {isDataAvailable ? currentLimit : 0}
            </span>{" "}
            of {totalCount}
          </p>
        )}
      </div>
    </div>
  );
};

export default Pagination;
