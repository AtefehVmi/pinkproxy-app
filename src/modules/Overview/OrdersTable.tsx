"use client";

import React, { useEffect, useState } from "react";
import AdvancedOrdersTable from "./AdvancedOrdersTable";
import { Order } from "@/services/user/models";
import { QUERY_KEYS } from "@/constants/keys";
import { ProductIdEnum } from "@/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { getOrders } from "@/services/user";
import { useSearchParams } from "next/navigation";
import FiltersCard from "../Shared/FiltersCard";
import Pagination from "@/components/Pagination/Pagination";

const OrdersTable = ({ productId }: { productId: ProductIdEnum }) => {
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);

  const params = useSearchParams();
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const status = params.get("status") ?? 1;
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const { data } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, limit, offset, productId],
    queryFn: () => getOrders(false, limit, offset),
    select: (data) =>
      data.filter(
        (order) =>
          order.product.id === productId &&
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
        <AdvancedOrdersTable orders={filteredOrders} />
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
export default OrdersTable;
