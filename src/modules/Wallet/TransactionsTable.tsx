"use client";

import TransactionsHistory from "./TransactionsHistory";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getTransactions } from "@/services/user";
import { Transaction } from "@/services/user/models";
import FiltersCard from "../Shared/FiltersCard";
import { useSearchParams } from "next/navigation";
import Pagination from "@/components/Pagination/Pagination";

const TransactionsTable = () => {
  const [filteredOrders, setFilteredOrders] = useState<Transaction[]>([]);

  const params = useSearchParams();
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const status = params.get("status");
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const { data } = useQuery({
    queryKey: [
      ...QUERY_KEYS.TRANSACTIONS,
      { startDate, endDate, status, limit, offset },
    ],
    queryFn: () => getTransactions(limit, offset),
    select: (data) =>
      data.filter(
        (transaction: any) =>
          (!status || transaction.status === +status) &&
          (!startDate ||
            new Date(+transaction.created) >= new Date(startDate)) &&
          (!endDate || new Date(+transaction.created) <= new Date(endDate))
      ),
  });

  useEffect(() => {
    if (!data) {
      return;
    }
    setFilteredOrders(data);
  }, [data]);

  return (
    <div className="grid grid-cols-7 gap-5">
      <div className="col-span-7 lg:col-span-5">
        <TransactionsHistory balanceHistory={filteredOrders ?? []} />
        <Pagination
          limit={limit}
          offset={offset}
          isDataAvailable={filteredOrders?.length >= limit}
        />
      </div>

      <FiltersCard />
    </div>
  );
};
export default TransactionsTable;
