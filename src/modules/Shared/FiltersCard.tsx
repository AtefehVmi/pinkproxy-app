"use client";
import TextSmall from "@/components/TextSmall";
import ChevronIcon from "public/icons/chevron-down.svg";
import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DateRangeSection from "../Overview/DateRangeSection";
import StatusSection from "../Overview/StatusSection";
import Button from "@/components/Button";

const FiltersCard = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const [showDateRange, setShowDateRange] = useState(false);
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "",
    end: "",
  });
  const [showStatusSection, setShowStatusSection] = useState(false);

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (dateRange.start && dateRange.end) {
      params.set("startDate", dateRange.start);
      params.set("endDate", dateRange.end);
    } else {
      params.delete("startDate");
      params.delete("endDate");
    }

    if (Number.isInteger(selectedStatus) && selectedStatus !== null) {
      params.set("status", selectedStatus.toString());
    } else {
      params.delete("status");
    }

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleClearAll = () => {
    setSelectedStatus(null);
    setDateRange({ start: "", end: "" });
    setShowDateRange(false);
    setShowStatusSection(false);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("startDate");
    params.delete("endDate");
    params.delete("status");

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="order-1 lg:order-2 bg-white dark:bg-dark-300 col-span-7 lg:col-span-2 p-6 h-fit flex flex-col gap-[30px]">
      <div className="flex flex-col gap-5">
        <p className="text-lg leading-[18px] font-medium">Filters</p>
        <div className="flex flex-col">
          <div
            onClick={() => setShowDateRange(!showDateRange)}
            className="flex items-center cursor-pointer justify-between py-3.5"
          >
            <TextSmall className="text-grey">Purchase Date</TextSmall>
            <ChevronIcon
              className={`text-grey transition-transform ${
                showDateRange ? "rotate-180" : ""
              }`}
            />
          </div>
          {showDateRange && (
            <DateRangeSection
              onDateRangeChange={(start, end) => setDateRange({ start, end })}
            />
          )}

          <div
            onClick={() => setShowStatusSection(!showStatusSection)}
            className="flex cursor-pointer items-center justify-between py-3.5"
          >
            <TextSmall className="text-grey dark:text-dark-700">
              Status
            </TextSmall>
            <ChevronIcon className="text-grey dark:text-dark-700" />
          </div>
          {showStatusSection && (
            <StatusSection
              selectedStatus={selectedStatus}
              onStatusChange={(status) => setSelectedStatus(status)}
            />
          )}
        </div>

        <div className="flex flex-col gap-[10px]">
          <Button variant="tertiary" onClick={handleApplyFilters}>
            Apply filters
          </Button>
          <Button variant="tertiary" onClick={handleClearAll}>
            Clear all
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FiltersCard;
