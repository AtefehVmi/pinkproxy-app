import React from "react";
import cn from "@/utils/cn";
import TextSmall from "@/components/TextSmall";
import ToggleBox from "@/components/ToggleBox";
import InfoIcon from "public/icons/information-fill.svg";
import { Order } from "@/services/user/models";
import { disableAutoRenewal, enableAutoRenewal } from "@/services/autoRenewal";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import Tooltip from "@/components/Tooltip";

interface RenewalOrderProps {
  data: Order[];
  isLoading: boolean;
}

const RenewalOrderList = ({ data, isLoading }: RenewalOrderProps) => {
  const queryClient = useQueryClient();

  const handleToggle = async (newState: boolean, orderId: number) => {
    try {
      if (newState) {
        await enableAutoRenewal(orderId);
      } else {
        await disableAutoRenewal(orderId);
      }
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.ORDERS,
      });
    } catch (error) {
      console.error("Failed to update auto-renewal:", error);
    }
  };

  return (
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
                    {item.product.plan.productType.toLocaleUpperCase()}
                  </TextSmall>
                  {item.note && (
                    <Tooltip content={item.note}>
                      <InfoIcon className="cursor-pointer" />
                    </Tooltip>
                  )}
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

              <div className="col-span-2">
                <TextSmall>${item.price.toFixed(2)}</TextSmall>
                <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-2.5">
                  Price
                </p>
              </div>

              <div className="col-span-1">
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
                  {item.product.plan.productType.toLocaleUpperCase()}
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
  );
};

export default RenewalOrderList;
