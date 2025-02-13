"use client";

import React, { useState } from "react";
import Modal from "./Modal";

import Cross from "public/icons/cross.svg";
import cn from "@/utils/cn";
import Button from "./Button";
import useFetch from "@/hooks/useFetch";
import { deposit } from "@/services/purchase";
import { toast } from "react-toastify";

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
  const [method, setMethod] = useState<string>("cryptomus");

  const { loading, fetch } = useFetch(deposit, false, { toastOnError: true });

  const handleChangeAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(+e.target.value);
  };

  const handleChangeMethod = (e: React.MouseEvent<HTMLButtonElement>) => {
    setMethod(e.currentTarget.name);
  };

  const handleDeposit = () => {
    fetch(amount, method).then((resp) => {
      if (resp.error) {
        return toast.error(resp.message);
      }
      window.location.href = resp.url;
    });
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content className="p-5 lg:p-0">
        <div className="flex flex-col w-full md:w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="dark:text-dark-800 text-lg leading-[18px] font-medium">
              Balance deposit
            </h3>
            <button onClick={onClose}>
              <Cross className="text-grey" />
            </button>
          </div>

          <div className="mt-[30px] flex flex-col gap-2">
            <label className="text-sm leading-[14px] font-medium text-grey dark:text-dark-700">
              Amount
            </label>
            <input
              type="text"
              placeholder="Enter amount"
              value={amount}
              onChange={handleChangeAmount}
              className={cn(
                "w-full border-[1px] border-borderColor dark:border-dark-500 rounded-[4px] py-3 px-4",
                "placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey",
                "dark:bg-dark-300 dark:text-dark-800"
              )}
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
                    ? "bg-deepRed dark:bg-dark-800 text-white dark:text-dark-300"
                    : "bg-white dark:bg-dark-300 border-[1px] border-borderColor dark:border-dark-500 text-deepRed dark:text-white"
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
                variant={method === "cryptomus" ? "primary" : "ghost"}
                onClick={handleChangeMethod}
                name="cryptomus"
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[14px] mt-5">
            <Button
              className="!py-3 !px-[18px]"
              variant="primary"
              onClick={handleDeposit}
              loading={loading}
            >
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
