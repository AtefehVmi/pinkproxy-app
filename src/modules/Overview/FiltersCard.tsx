"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import React, { useState } from "react";
import OrdersTable from "./OrdersTable";

const dateOptions = [{ label: "10.08.24", value: "10.08.24" }];
const periodOptions = [{ label: "1 month ago", value: "1 month" }];
const statusOptions = [{ label: "Active", value: "active" }];

const ordersHistory = [
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
  {
    id: 42567,
    proxy: "Rotating Residential",
    date: "10.08.24",
    traffic: 12.4,
    status: "Active",
    amount: 200,
  },
];

const FiltersCard = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [filteredOrders, setFilteredOrders] = useState(ordersHistory);

  const handleApplyFilters = () => {
    let filterData = [...ordersHistory];

    if (selectedDate)
      filterData = filterData.filter((order) => order.date === selectedDate);

    if (selectedStatus)
      filterData = filterData.filter(
        (order) => order.status.toLowerCase() === selectedStatus.toLowerCase()
      );

    setFilteredOrders(filterData);
    console.log("filter applied");
  };

  const handleClearAll = () => {
    setSelectedDate(null);
    setSelectedPeriod(null);
    setSelectedStatus(null);
    setFilteredOrders(ordersHistory);
  };

  return (
    <div className="grid grid-cols-7 gap-5 mt-10">
      <div className="col-span-5">
        <OrdersTable ordersHistory={filteredOrders} />
      </div>

      <div className="bg-white col-span-2 p-6 h-fit flex flex-col gap-[30px]">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-[18px] font-medium">Filters</p>
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <Autocomplete
                placeholder="Create date"
                options={dateOptions}
                value={selectedDate}
                className="w-full"
                borderLess={true}
                onChange={({ value }) => setSelectedDate(value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Autocomplete
                placeholder="Period"
                options={periodOptions}
                value={selectedPeriod}
                className="w-full"
                borderLess={true}
                onChange={({ value }) => setSelectedPeriod(value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Autocomplete
                placeholder="Status"
                options={statusOptions}
                value={selectedStatus}
                className="w-full"
                borderLess={true}
                onChange={({ value }) => setSelectedStatus(value)}
              />
            </div>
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
export default FiltersCard;
