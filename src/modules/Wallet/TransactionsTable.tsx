"use client";

import Button from "@/components/Button";
import TransactionsHistory from "./TransactionsHistory";
import Autocomplete from "@/components/Autocomplete";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getTransactions } from "@/services/user";
import { Transaction } from "@/services/user/models";

const transactionTypeOptions = [{ label: "deposit", value: "deposit" }];
const periodOptions = [{ label: "1 month ago", value: "1 month" }];
const statusOptions = [{ label: "Complete", value: "complete" }];

const TransactionsTable = () => {
  const [selectedtransactionType, setSelectedTransactionType] = useState<
    string | null
  >(null);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [filteredOrders, setFilteredOrders] = useState<Transaction[]>([]);

  const { data } = useQuery({
    queryKey: QUERY_KEYS.TRANSACTIONS,
    queryFn: () => getTransactions(),
    select: (data) =>
      data.filter((transaction: any) => transaction?.order.type === "deposit"),
  });

  useEffect(() => {
    if (!data) {
      return;
    }
    setFilteredOrders(data);
  }, [data]);

  const handleApplyFilters = () => {
    let filterData = data ?? [];

    if (selectedtransactionType)
      filterData = filterData.filter(
        (order) => order.created === selectedtransactionType
      );

    if (selectedStatus)
      filterData = filterData.filter((order) =>
        selectedStatus === "pending" ? order.status === 0 : order.status === 1
      );

    setFilteredOrders(filterData);
  };

  const handleClearAll = () => {
    setSelectedTransactionType(null);
    setSelectedPeriod(null);
    setSelectedStatus(null);
    setFilteredOrders(data ?? []);
  };

  return (
    <div className="grid grid-cols-7 gap-5">
      <div className="col-span-7 lg:col-span-5">
        <TransactionsHistory balanceHistory={filteredOrders ?? []} />
      </div>

      <div className="bg-white col-span-7 lg:col-span-2 p-6 h-fit flex flex-col gap-[30px]">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-[18px] font-medium">Filters</p>
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <Autocomplete
                placeholder="Time period"
                options={periodOptions}
                value={selectedPeriod}
                className="w-full"
                borderLess={true}
                onChange={({ value }) => setSelectedPeriod(value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Autocomplete
                placeholder="Transaction type"
                options={transactionTypeOptions}
                value={selectedtransactionType}
                className="w-full"
                borderLess={true}
                onChange={({ value }) => setSelectedTransactionType(value)}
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
export default TransactionsTable;
