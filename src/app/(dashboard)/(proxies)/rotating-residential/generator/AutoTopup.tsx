"use client";

import InputText from "@/components/InputText";
import Button from "@/components/Button";
import cn from "@/utils/cn";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { changeAutoTopup, getAutoTopup } from "@/services/autoRenewal";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";

type PropsType = {
  className?: string;
};

const type = "premium";

export default function AutoTopup(props: PropsType) {
  const { className } = props;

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
    setAutoTopup(data.enabled);
    setWhenToAdd(data.threshold);
    setAmountToAdd(data.topup_amount);
    console.log(data.enabled);
  }, [data]);

  const { fetch } = useFetch(changeAutoTopup, false, {
    toastOnError: true,
  });

  const handleToggleChange = () => {
    if (autoTopup) {
      if (!whenToAdd || !amountToAdd) {
        return toast.error("You need to add threshold and amount!");
      }
    }

    setAutoTopup((prev) => !prev);
    fetch({
      type: type,
      enabled: autoTopup,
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
    <div
      className={cn(
        "relative bg-white dark:bg-dark-300 p-5 flex justify-center items-stretch flex-col md:flex-row gap-8",
        className
      )}
    >
      <div className="w-full flex flex-col gap-6">
        <p className="font-medium text-lg">Auto Top-up</p>
        <InputText
          fullWidth
          label="When bandwidth is lower than:"
          placeholder="Enter value"
          endAdornment="GB"
          className="max-w-[270px] md:max-w-full"
          value={whenToAdd}
          onChange={handleWhenToAddChange}
          onKeyDown={handleKeyDown}
        />
        <InputText
          fullWidth
          label="Top up:"
          endAdornment="GB"
          className="mt-5 max-w-[270px] md:max-w-full"
          value={amountToAdd}
          onChange={handleAmountToAddChange}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className="w-full flex flex-col justify-between">
        <div className="bg-active dark:bg-dark-400 p-5 flex flex-col gap-5">
          <p className="font-medium text-lg">Premium Residential</p>
          <div className="flex justify-between items-center font-medium">
            <div className="flex justify-center items-center">
              <span className="text-3xl">$2.79</span>
              <span className="text-grey mx-2">/</span>
              <span className="text-lg text-grey">1 GB</span>
            </div>
          </div>
          <p className="font-medium text-sm text-grey">
            Top up automatically when traffic is low
          </p>
        </div>
        <Button
          variant="primary"
          loading={isLoading}
          className="!py-3 mt-4 w-full"
          onClick={handleToggleChange}
        >
          {autoTopup ? "Disable" : "Enable"} auto top-up
        </Button>
      </div>
    </div>
  );
}
