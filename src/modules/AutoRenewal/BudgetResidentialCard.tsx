"use client";

import { useState } from "react";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import ToggleBox from "@/components/ToggleBox";
import cn from "@/utils/cn";
import BudgetImage from "public/products/budget_resi.svg";
import useFetch from "@/hooks/useFetch";
import { changeAutoTopup } from "@/services/autoRenewal";
import { toast } from "react-toastify";

const BudgetResidentialCard = ({ className }: { className: string }) => {
  const [autoTopup, setAutoTopup] = useState(true);
  const [whenToAdd, setWhenToAdd] = useState(1);
  const [amountToAdd, setAmountToAdd] = useState(1);

  const { loading, fetch } = useFetch(changeAutoTopup, false, {
    toastOnError: true,
  });

  const handleToggleChange = (value: boolean) => {
    if (value) {
      if (!whenToAdd || !amountToAdd) {
        return toast.error("You need to add threshold and amount!");
      }
    }
    setAutoTopup((prev) => !prev);
    fetch({
      type: "budget",
      enabled: value,
      threshold: whenToAdd,
      amount: amountToAdd,
    }).then((resp) => {
      toast.success(resp.message);
    });
  };

  const handleWhenToAddChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNaN(+e.target.value)) {
      return;
    }
    setWhenToAdd(+e.target.value);
  };

  const handleAmountToAddChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmountToAdd(Number(e.target.value) || 0);
  };

  return (
    <Card className={cn(className)}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3.5">
          <BudgetImage width={46} height={46} />
          <div>
            <p className="text-lg leading-none font-medium">
              Budget Residential
            </p>
            <p className="mt-2 text-sm leading-none text-grey dark:text-dark-700">
              Auto Topup Status:
            </p>
          </div>
        </div>
        <ToggleBox checked={autoTopup} onChange={handleToggleChange} />
      </div>

      <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <InputText
            label="When bandwidth is lower than:"
            placeholder="Enter value"
            endAdornment="GB"
            className="max-w-[270px] md:max-w-full"
            value={whenToAdd}
            onChange={handleWhenToAddChange}
          />

          <InputText
            label="Purchase below bandwidth:"
            endAdornment="GB"
            className="mt-5 max-w-[270px] md:max-w-full"
            value={amountToAdd}
            onChange={handleAmountToAddChange}
          />
        </div>

        <div className="bg-active dark:bg-dark-400 p-5">
          <p className="text-lg leading-none font-medium">Budget Residential</p>
          <div className="flex flex-col md:flex-row justify-between items-start mt-8">
            <div className="flex items-baseline mb-3 md:mb-0">
              <p className="text-3xl leading-7 font-medium">$1.79</p>
              <p className="text-lg leading-none font-medium text-grey dark:text-dark-700">
                / GB
              </p>
            </div>
            <div className="bg-tertiary dark:bg-dark-600 p-2.5 text-sm leading-none font-medium text-grey dark:text-dark-700">
              Save: 20% ($10)
            </div>
          </div>
          <p className="text-sm leading-none font-medium text-grey dark:text-dark-700 mt-4">
            Automatically top up your traffic to never run out of gigs.
          </p>
        </div>
      </div>
    </Card>
  );
};

export default BudgetResidentialCard;
