"use client";

import InputText from "@/components/InputText";
import Button from "@/components/Button";
import cn from "@/utils/cn";

type PropsType = {
  className?: string;
};

export default function AutoTopup(props: PropsType) {
  const { className } = props;

  return (
    <div
      className={cn(
        "relative bg-white dark:bg-dark-300 p-5 flex justify-center items-stretch flex-col md:flex-row gap-8",
        className
      )}
    >
      <div className="absolute left-0 right-0 top-0 bottom-0 z-10 bg-white/50 dark:bg-dark-300/50 flex justify-center items-center text-primary">
        Coming Soon...
      </div>
      <div className="w-full flex flex-col gap-6">
        <p className="font-medium text-lg">Auto Top-up</p>
        <InputText
          fullWidth
          label="When to add"
          placeholder="Enter value"
          endAdornment={
            <span className="text-grey dark:text-dark-700 font-medium text-base">
              GB
            </span>
          }
        />
        <InputText
          fullWidth
          label="Amount to add"
          placeholder="Enter value"
          endAdornment={
            <span className="text-grey dark:text-dark-700 font-medium text-base">
              GB
            </span>
          }
        />
      </div>
      <div className="w-full flex flex-col justify-between">
        <div className="dark:bg-dark-400 p-5 flex flex-col gap-5">
          <p className="font-medium text-lg">Budget Residential</p>
          <div className="flex justify-between items-center font-medium">
            <div className="flex justify-center items-center">
              <span className="text-3xl">$1.79</span>
              <span className="text-grey mx-2">/</span>
              <span className="text-lg text-grey">1 GB</span>
            </div>
            <div className="text-sm font-medium text-grey bg-tertiary p-2">
              Save: 20% ($10)
            </div>
          </div>
          <p className="font-medium text-sm text-grey">
            Top up automatically when traffic is low
          </p>
        </div>
        <Button variant="primary" className="!py-3 mt-4 w-full">
          Enable auto top-up
        </Button>
      </div>
    </div>
  );
}
