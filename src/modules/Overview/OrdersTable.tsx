"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import React, { useEffect, useState } from "react";
import AdvancedOrdersTable from "./AdvancedOrdersTable";
import FlagIcon from "public/icons/flag.svg";
import { Order } from "@/services/user/models";
import { QUERY_KEYS } from "@/constants/keys";
import { ProductIdEnum } from "@/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { getOrders } from "@/services/user";

const dateOptions = [{ label: "10.08.24", value: "10.08.24" }];
const periodOptions = [{ label: "1 month ago", value: "1 month" }];
const statusOptions = [{ label: "Active", value: "active" }];

const ordersHistory = [
  {
    id: 42567,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
  {
    id: 42565,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
  {
    id: 42564,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
  {
    id: 42563,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
  {
    id: 42568,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
  {
    id: 42569,
    proxy: "DC IPv4",
    date: "10.08.24",
    expire: 10,
    country: "GER",
    countryFlag: FlagIcon,
    ips: 20,
    status: "Active",
    amount: 200,
  },
];

const OrdersTable = ({ productId }: { productId: ProductIdEnum }) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);

  const { data } = useQuery({
    queryKey: QUERY_KEYS.TRANSACTIONS,
    queryFn: () => getOrders(),
    select: (data) =>
      data.filter((order) =>
        productId ? order.product.id === productId : true
      ),
  });

  useEffect(() => {
    setFilteredOrders(data ?? []);
  }, [data]);

  const handleApplyFilters = () => {
    let filterData = data ?? [];

    if (selectedDate)
      filterData = filterData.filter((order) => order.created === selectedDate);

    if (selectedStatus)
      filterData = filterData.filter((order) =>
        selectedStatus === "pending" ? order.status === 0 : order.status === 1
      );

    setFilteredOrders(filterData);
  };

  const handleClearAll = () => {
    setSelectedDate(null);
    setSelectedPeriod(null);
    setSelectedStatus(null);
    setFilteredOrders(data ?? []);
  };

  return (
    <div className="grid grid-cols-7 gap-5 mt-10">
      <div className="order-2 lg:order-1 col-span-7 lg:col-span-5">
        <AdvancedOrdersTable orders={filteredOrders} />
      </div>

      <div className="order-1 lg:order-2 bg-white col-span-7 lg:col-span-2 p-6 h-fit flex flex-col gap-[30px]">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-none font-medium">Filters</p>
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

          <div className="flex flex-col gap-2.5">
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
export default OrdersTable;
