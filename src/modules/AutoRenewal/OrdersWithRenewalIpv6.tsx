"use client";

import TextSmall from "@/components/TextSmall";
import ToggleBox from "@/components/ToggleBox";
import { ProductIdEnum } from "@/constants/enums";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/user";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import InfoIcon from "public/icons/information-fill.svg";
import DeleteIcon from "public/icons/delete-bin-icon.svg";
import { useSearchParams } from "next/navigation";
import { disableAutoRenewal, enableAutoRenewal } from "@/services/autoRenewal";

const OrdersWithRenewalIpv6 = ({ className }: { className?: string }) => {
  const params = useSearchParams();
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const status = params.get("status") ?? 1;

  const { data, isLoading, refetch } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, ProductIdEnum.IPV6_DATACENTER],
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

  const handleToggle = async (newState: boolean, orderId: number) => {
    try {
      if (newState) {
        await enableAutoRenewal(orderId);
      } else {
        await disableAutoRenewal(orderId);
      }
      await refetch();
    } catch (error) {
      console.error("Failed to update auto-renewal:", error);
    }
  };

  return (
    <div className={cn(className)}>
      <p className="text-lg leading-none font-medium">
        Orders with renewal{" "}
        <span className="text-grey dark:text-dark-700">({data?.length})</span>
      </p>

      <div className="flex flex-col gap-5 mt-5 xl:overflow-visible overflow-x-auto items-stretch">
        {!isLoading && !(data && data.length) && (
          <div
            className={cn(
              "bg-white dark:bg-dark-300 p-5 lg:text-base",
              "border border-borderColor dark:border-dark-500"
            )}
          >
            No Orders to show
          </div>
        )}
        {isLoading && (
          <div
            className={cn(
              "bg-white dark:bg-dark-300 p-5 lg:text-base",
              "border border-borderColor dark:border-dark-500"
            )}
          >
            Loading...
          </div>
        )}
        {data &&
          data.map((item) => (
            <div key={item.id}>
              <div
                className={cn(
                  "bg-white dark:bg-dark-300 p-5 lg:text-base grid grid-cols-12 items-center",
                  "border border-borderColor dark:border-dark-500 xl:overflow-visible overflow-x-auto items-stretch min-w-[700px]"
                )}
              >
                <div className="col-span-3">
                  <div className="flex items-center gap-1.5">
                    <TextSmall>
                      Datacenter {item.product.plan.productType}
                    </TextSmall>
                    <InfoIcon className="cursor-pointer" />
                  </div>
                  <p className="text-sm leading-none font-medium text-primary mt-2.5">
                    Active
                  </p>
                </div>

                <div className="col-span-3">
                  <TextSmall>
                    {item.status === 0
                      ? "Pending..."
                      : new Date(+item.expire).toDateString()}
                  </TextSmall>
                  <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-2.5">
                    Expire
                  </p>
                </div>

                <div className="col-span-1">
                  <TextSmall>{item.id}</TextSmall>
                  <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-2.5">
                    ID
                  </p>
                </div>

                <div className="col-span-1">
                  <TextSmall>${item.price.toFixed(2)}</TextSmall>
                  <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-2.5">
                    Price
                  </p>
                </div>

                <div className="col-span-2">
                  <TextSmall>{item.product.plan.quantity}</TextSmall>
                  <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-2.5">
                    Quantity
                  </p>
                </div>

                <div className="col-span-2 flex items-center justify-end gap-5 overflow-hidden">
                  <ToggleBox
                    checked={item.isAutorenewEnabled}
                    onChange={(newState) => handleToggle(newState, item.id)}
                  />
                  <DeleteIcon className="cursor-pointer" />
                </div>
              </div>

              <div
                className={cn(
                  "bg-tertiary dark:bg-dark-600 px-5 py-4",
                  "flex items-center justify-between min-w-[700px]"
                )}
              >
                <div className="flex gap-2">
                  <TextSmall className="text-grey dark:text-dark-700">
                    Plan name:
                  </TextSmall>
                  <TextSmall>
                    Datacenter {item.product.plan.productType}
                  </TextSmall>
                </div>
                <div className="flex gap-2">
                  <TextSmall className="text-grey dark:text-dark-700">
                    Price:
                  </TextSmall>
                  <TextSmall>${item.price.toFixed(2)}</TextSmall>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
export default OrdersWithRenewalIpv6;
