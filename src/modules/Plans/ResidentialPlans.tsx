import Button from "@/components/Button";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import cn from "@/utils/cn";
import React from "react";

interface PlansProps {
  basePrice?: number;
  productID: ProductIdEnum;
  plans: Array<{
    amount: number;
    desc: string;
    price: number;
    popular?: boolean;
    discount: number;
    unit?: string;
  }>;
}

const ResidentialPlans = ({ plans, productID }: PlansProps) => {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {plans?.map((item, i) => (
        <li
          className="flex bg-white dark:bg-dark-300 flex-col gap-[30px] p-6 justify-between"
          key={`rotating-residential-plan-${i}`}
        >
          <div className="flex flex-col gap-5 items-start">
            <div
              className={cn(
                `py-2 px-2.5 rounded-md text-white text-sm leading-none font-semibold`,
                item.popular
                  ? "bg-black dark:bg-white dark:text-dark-300"
                  : "bg-primary"
              )}
            >
              {item.popular ? "Most Popular" : `Save ${item.discount}%`}
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="text-xl leading-5 font-semibold">
                {`Plan ${item.amount}GB`}
              </p>
              <p className="text-sm text-grey whitespace-pre-line">
                {item.desc}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[30px]">
            <div className="flex items-end">
              <p className="text-black dark:text-white text-end text-[28px] leading-none font-medium">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <Button
              href={{
                pathname: ROUTES.CART,
                query: {
                  productId: productID,
                  productAmount: item.amount,
                },
              }}
              variant="tertiary"
              className="w-full"
            >
              Buy now
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ResidentialPlans;
