"use client";

import TextSmall from "@/components/TextSmall";
import ToggleBox from "@/components/ToggleBox";
import { ProductIdEnum } from "@/constants/enums";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/user";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import RenewalOrderList from "./OrdersList";

const OrdersWithRenewalIpv6 = ({ className }: { className?: string }) => {
  const params = useSearchParams();
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const status = params.get("status") ?? 1;

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => getOrders(false, 50, 0),
    select: (data) =>
      data.filter(
        (order) =>
          order.product.id === ProductIdEnum.IPV6_DATACENTER &&
          (!status || order.status === +status) &&
          (!startDate || new Date(+order.created) >= new Date(startDate)) &&
          (!endDate || new Date(+order.created) <= new Date(endDate))
      ),
  });

  return (
    <div className={cn(className)}>
      <p className="text-lg leading-none font-medium">
        Orders with renewal{" "}
        <span className="text-grey dark:text-dark-700">({data?.length})</span>
      </p>

      <RenewalOrderList data={data ?? []} isLoading={isLoading} />
    </div>
  );
};
export default OrdersWithRenewalIpv6;
