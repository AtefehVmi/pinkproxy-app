"use client";

import Card from "@/components/Card";
import InputText from "@/components/InputText";
import ToggleBox from "@/components/ToggleBox";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { changeAutoTopup, getAutoTopup } from "@/services/autoRenewal";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import RotatingImage from "public/icons/rotating-bg.svg";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const type = "premium";

const ResidentialCard = ({ className }: { className: string }) => {
  const [autoTopup, setAutoTopup] = useState(true);
  const [whenToAdd, setWhenToAdd] = useState<number>(0);
  const [amountToAdd, setAmountToAdd] = useState<number>(0);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_AUTO_TOP(type),
    queryFn: () => getAutoTopup(type),
  });

  useEffect(() => {
    if (!data) {
      return;
    }
    setWhenToAdd(data.threshold);
    setAmountToAdd(data.topup_amount);
  }, [data]);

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
      type: type,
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      fetch({
        type: type,
        enabled: autoTopup,
        threshold: whenToAdd,
        amount: amountToAdd,
      }).then((resp) => {
        toast.success(resp.message);
      });
    }
  };

  return (
    <Card className={cn(className)}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3.5">
          <RotatingImage />
          <div>
            <p className="text-lg leading-none font-medium">
              Premium Residential
            </p>
            <p className="mt-2 text-sm leading-none text-grey dark:text-dark-700">
              Proxy status: {autoTopup ? "Active" : "Inactive"}
            </p>
          </div>
        </div>
        <ToggleBox onChange={handleToggleChange} checked={autoTopup} />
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
            onKeyDown={handleKeyDown}
          />

          <InputText
            label="Top up:"
            endAdornment="GB"
            className="mt-5 max-w-[270px] md:max-w-full"
            value={amountToAdd}
            onChange={handleAmountToAddChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="bg-active dark:bg-dark-400 p-5">
          <p className="text-lg leading-none font-medium">
            Premium Residential
          </p>
          <div className="flex flex-col md:flex-row justify-between items-start mt-8">
            <div className="flex items-baseline mb-3 md:mb-0">
              <p className="text-3xl leading-7 font-medium">$2.79</p>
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
export default ResidentialCard;
