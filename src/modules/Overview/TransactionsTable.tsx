"use client";

import Button from "@/components/Button";
import React, { useEffect, useState } from "react";
import OrdersTable from "./ResidentialOrderTable";
import { Order } from "@/services/user/models";
import { ProductIdEnum } from "@/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/user";
import DateRangeSection from "./DateRangeSection";
import TextSmall from "@/components/TextSmall";
import ChevronIcon from "public/icons/chevron-down.svg";
import StatusSection from "./StatusSection";

const TransactionsTable = ({ product }: { product: ProductIdEnum }) => {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>();
  const [showDateRange, setShowDateRange] = useState(false);
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "",
    end: "",
  });

  const [showStatusSection, setShowStatusSection] = useState(false);

  const { data } = useQuery({
    queryKey: QUERY_KEYS.TRANSACTIONS,
    queryFn: () => getOrders(false),
    select: (data) => data.filter((order) => order.product.id === product),
  });

  useEffect(() => {
    setFilteredOrders(data ?? []);
  }, [data]);

  const handleApplyFilters = () => {
    let filterData = data ?? [];

    if (dateRange.start && dateRange.end) {
      filterData = filterData.filter((order) => {
        const orderDate = new Date(order.created);
        return (
          orderDate >= new Date(dateRange.start) &&
          orderDate <= new Date(dateRange.end)
        );
      });
    }

    if (selectedStatus && selectedStatus !== "all") {
      filterData = filterData.filter((order) =>
        selectedStatus === "active" ? order.status === 1 : order.status === 2
      );
    }

    setFilteredOrders(filterData);
  };

  const handleClearAll = () => {
    setSelectedStatus(null);
    setFilteredOrders(data);
    setDateRange({ start: "", end: "" });
    setShowDateRange(false);
    setShowStatusSection(false);
  };

  return (
    <div className="grid grid-cols-7 gap-5 mt-10">
      <div className="order-2 lg:order-1 col-span-7 lg:col-span-5">
        <OrdersTable ordersHistory={filteredOrders ?? []} />
      </div>

      <div className="order-1 lg:order-2 bg-white col-span-7 lg:col-span-2 p-6 h-fit flex flex-col gap-[30px]">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-[18px] font-medium">Filters</p>
          <div className="flex flex-col">
            <div
              onClick={() => setShowDateRange(!showDateRange)}
              className="flex items-center cursor-pointer justify-between py-3.5"
            >
              <TextSmall className="text-grey">Create date</TextSmall>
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
              <TextSmall className="text-grey">Status</TextSmall>
              <ChevronIcon className="text-grey" />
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
    </div>
  );
};
export default TransactionsTable;
