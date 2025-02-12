import React from "react";
import Button from "./Button";
import Modal from "./Modal";
import Text from "./Text";
import Cross from "public/icons/cross.svg";
import Info from "public/icons/information-fill.svg";
import TextSmall from "./TextSmall";
import ChevronDown from "public/icons/chevron-down.svg";

interface WithdrawModalProps {
  open?: boolean;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({
  open,
  setOpen,
  onClose,
}) => {
  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content>
        <div className="flex flex-col w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-[18px] font-medium">Withdrawal</h3>
            <button onClick={onClose}>
              <Cross className="text-grey" />
            </button>
          </div>

          <div className="mt-[30px] p-[14px] flex justify-between items-center bg-active">
            <TextSmall className="text-grey">Available balance</TextSmall>
            <TextSmall className="text-grey">24 $</TextSmall>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </label>
            <input
              type="text"
              placeholder="Enter amount"
              className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4"
            />
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label className="text-sm leading-[14px] font-medium text-grey">
              Currency
            </label>

            <div className="relative">
              <input
                type="text"
                placeholder="Select a cryptocurrency"
                className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
              />
              <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                <ChevronDown />
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label className="text-sm leading-[14px] font-medium text-grey">
              Address
            </label>
            <input
              type="text"
              placeholder="Enter address for recieve"
              className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4"
            />
          </div>

          <div className="bg-borderColor h-[1px] w-full mt-[30px]"></div>

          <div className="flex items-start gap-[10px] mt-5">
            <Info className="min-w-5 min-h-5" />
            <Text>
              Description example for deposit modal page
              <br /> example for deposit modal page
            </Text>
          </div>

          <div className="mt-[50px] flex items-center gap-2">
            <input type="checkbox" className="w-5 h-5 accent-primary" />
            <p className="text-sm leading-[14px] font-medium text-grey">
              I agree documents for deposit
            </p>
          </div>

          <div className="grid grid-cols-2 gap-[14px] mt-5">
            <Button className="!py-3 !px-[18px]" variant="primary">
              Continue
            </Button>
            <Button
              onClick={onClose}
              className="!py-3 !px-[18px]"
              variant="ghost"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal.Content>
    </Modal>
  );
};
export default WithdrawModal;
