"use client";

import React, { useEffect, useState } from "react";
import OrdersTable from "./ResidentialOrderTable";
import { Order } from "@/services/user/models";
import { ProductIdEnum } from "@/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/user";
import FiltersCard from "../Shared/FiltersCard";
import { useSearchParams } from "next/navigation";
import Pagination from "@/components/Pagination/Pagination";

const TransactionsTable = ({ product }: { product: ProductIdEnum }) => {
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);

  const params = useSearchParams();
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const status = params.get("status");
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const { data } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, limit, offset, product],
    queryFn: () => getOrders(false, limit, offset),
    select: (data) =>
      data.filter(
        (order) =>
          order.product.id === product &&
          (!status || order.status === +status) &&
          (!startDate || new Date(+order.created) >= new Date(startDate)) &&
          (!endDate || new Date(+order.created) <= new Date(endDate))
      ),
  });

  useEffect(() => {
    setFilteredOrders(data ?? []);
  }, [data]);

  return (
    <div className="grid grid-cols-7 gap-5 mt-10">
      <div className="order-2 lg:order-1 col-span-7 lg:col-span-5">
        <OrdersTable ordersHistory={filteredOrders ?? []} />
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
