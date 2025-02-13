import React from "react";
import Modal from "./Modal";
import CrossIcon from "public/icons/cross.svg";
import Text from "./Text";
import Info from "public/icons/information-fill.svg";
import Button from "./Button";

interface SuggestionModalProps {
  open?: boolean;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
}

const SuggestionModal: React.FC<SuggestionModalProps> = ({
  open,
  setOpen,
  onClose,
}) => {
  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content>
        <div className="flex flex-col w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-[18px] font-medium dark:text-dark-800">
              Suggestion
            </h3>
            <button onClick={onClose}>
              <CrossIcon className="text-grey" />
            </button>
          </div>

          <textarea
            className="border border-borderColor dark:border-dark-600 dark:text-dark-800 mt-30 rounded-s py-3 px-4"
            rows={3}
            placeholder="Write your suggestions..."
          />

          <div className="bg-borderColor h-[1px] w-full mt-[30px]"></div>

          <div className="flex items-start gap-[10px] mt-5">
            <Info className="min-w-5 min-h-5" />
            <Text>
              Thank you for using DigiProxy, we greatly
              <br /> appreciate your suggestions.
            </Text>
          </div>

          <div className="grid grid-cols-2 gap-[14px] mt-5">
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
export default SuggestionModal;
