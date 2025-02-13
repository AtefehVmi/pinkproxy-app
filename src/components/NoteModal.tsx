import React, { useEffect, useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import Cross from "public/icons/cross.svg";
import { toast } from "react-toastify";
import { changeNote } from "@/services/purchase";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

interface StatusModalProps {
  open?: boolean;
  id: number;
  initialNote?: string;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
}

const NoteModal: React.FC<StatusModalProps> = ({
  open,
  id,
  initialNote,
  setOpen,
  onClose,
}) => {
  const [note, setNote] = useState(initialNote ?? "");
  const queryClient = useQueryClient();

  useEffect(() => {
    setNote(initialNote ?? "");
  }, [id, initialNote]);

  const handleSubmitNote = () => {
    if (note?.length > 150) {
      return toast.error("Note can only be 150 characters.");
    }
    changeNote(id, note).then((resp) => {
      if (resp.error) {
        return toast.error(resp.message);
      }
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      if (onClose) {
        onClose();
      }
    });
  };

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <Modal.Content>
        <div className="flex flex-col w-screen md:w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-[18px] font-medium dark:text-dark-800">
              Note
            </h3>
            <button onClick={onClose}>
              <Cross className="text-grey" />
            </button>
          </div>

          <textarea
            className="border dark:text-dark-800 border-borderColor dark:border-dark-500 mt-30 rounded-s py-3 px-4"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add Note"
          />

          <div className="grid grid-cols-2 gap-[14px] mt-5">
            <Button
              className="!py-3 !px-[18px]"
              variant="primary"
              onClick={handleSubmitNote}
            >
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
export default NoteModal;
