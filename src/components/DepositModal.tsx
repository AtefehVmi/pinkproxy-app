"use client";

import React, { useState } from "react";
import Modal from "./Modal";

import Cross from "public/icons/cross.svg";
import Info from "public/icons/information-fill.svg";
import cn from "@/utils/cn";
import Button from "./Button";
import Text from "./Text";

interface DepositModalProps {
  open?: boolean;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
}

const prices = [10, 20, 50, 100];

const DepositModal: React.FC<DepositModalProps> = ({
  open,
  setOpen,
  onClose,
}) => {
  const [amount, setAmount] = useState<number>(5);
  const [method, setMethod] = useState<string>("crypto");

  const handleChangeAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(+e.target.value);
  };

  const handleChangeMethod = (e: React.MouseEvent<HTMLButtonElement>) => {
    setMethod(e.currentTarget.name);
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content className="p-5 lg:p-0">
        <div className="flex flex-col w-full md:w-[410px] bg-white p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-[18px] font-medium">
              Balance deposit
            </h3>
            <button onClick={onClose}>
              <Cross className="text-grey" />
            </button>
          </div>

          <div className="mt-[30px] flex flex-col gap-2">
            <label className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </label>
            <input
              type="text"
              placeholder="Enter amount"
              value={amount}
              onChange={handleChangeAmount}
              className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4"
            />
          </div>

          <div className="grid grid-cols-4 gap-[10px] mt-[30px]">
            {prices.map((item, index) => (
              <p
                onClick={() => {
                  setAmount(item);
                }}
                key={index}
                className={cn(
                  "text-base leading-4 font-semibold px-[18px] py-3 rounded-md text-center cursor-pointer",
                  item === amount
                    ? "bg-deepRed text-white"
                    : "bg-white border-[1px] border-borderColor text-deepRed"
                )}
              >
                {item}$
              </p>
            ))}
          </div>

          <div className="mt-[30px] flex flex-col gap-3">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Choose payment method:
            </p>

            <div className="grid grid-cols-2 gap-[10px]">
              <Button
                className="!py-3 !px-[18px]"
                variant={method === "crypto" ? "primary" : "ghost"}
                onClick={handleChangeMethod}
                name="crypto"
              >
                Cryptocurrency
              </Button>
              <Button
                className="!py-3 !px-[18px]"
                variant={method === "stripe" ? "primary" : "ghost"}
                onClick={handleChangeMethod}
                name="stripe"
              >
                Stripe
              </Button>
            </div>
          </div>

          <div className="bg-borderColor h-[1px] w-full mt-[30px]"></div>

          <div className="flex items-start gap-[10px] mt-5">
            <Info className="min-w-5 min-h-5" />
            <Text>
              Description example for deposit modal page example for deposit
              modal page
            </Text>
          </div>

          <div className="mt-[50px] flex items-center gap-2">
            <input type="checkbox" className="w-5 h-5 accent-primary" />
            <p className="text-sm leading-[14px] font-medium text-grey">
              I agree documents for deposit
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[14px] mt-5">
            <Button className="!py-3 !px-[18px]" variant="primary">
              Continue
            </Button>
            <Button
              onClick={onClose}
              className="!py-3 !px-[18px]"
              variant="tertiary"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal.Content>
    </Modal>
  );
};
export default DepositModal;
