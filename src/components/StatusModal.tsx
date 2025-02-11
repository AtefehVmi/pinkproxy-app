import React from "react";
import Button from "./Button";
import Modal from "./Modal";
import Cross from "public/icons/cross.svg";

interface StatusModalProps {
  open?: boolean;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
}

const StatusModal: React.FC<StatusModalProps> = ({
  open,
  setOpen,
  onClose,
}) => {
  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content>
        <div className="flex flex-col w-[410px] bg-white p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-[18px] font-medium">Status</h3>
            <button onClick={onClose}>
              <Cross className="text-grey" />
            </button>
          </div>

          <textarea
            className="border border-borderColor mt-30 rounded-s py-3 px-4"
            rows={3}
            placeholder="Write your suggestions..."
          />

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
export default StatusModal;
