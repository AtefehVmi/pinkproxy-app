import React, { useState } from "react";
import Modal from "@/components/Modal";
import Text from "@/components/Text";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import { QRCodeSVG } from "qrcode.react";
import Loader from "@/components/Loader";
import TextSmall from "@/components/TextSmall";
import useFetch from "@/hooks/useFetch";
import { enableAppTFA } from "@/services/user";
import { toast } from "react-toastify";

interface Enable2FaModalProps {
  open?: boolean;
  setOpen?: (v: boolean) => void;
  onClose?: () => void;
  onToggle?: () => void;
  qrValue?: string;
}

const Enable2FaModal: React.FC<Enable2FaModalProps> = ({
  open,
  onToggle,
  qrValue,
}) => {
  const [code, setCode] = useState("");

  const { fetch, loading } = useFetch(enableAppTFA, false, {
    toastOnError: true,
  });

  const handleSubmit = () => {
    if (code.length === 0) {
      return toast.error("Please Enter The Code.");
    }
    fetch(code)
      .then(() => {
        toast.success("Two-Factor Authentication Enabled.");
      })
      .catch(() => {});
  };

  return (
    <Modal open={open} onOpenChange={onToggle}>
      <Modal.Content>
        <div className="flex flex-col gap-5 w-full md:w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="text-center">
            <Text className="mb-2 text-lg font-semibold dark:text-dark-800">
              Scan the QR Code
            </Text>
            <TextSmall className="dark:text-dark-700">
              After scanning, enter the code below to complete the process.
            </TextSmall>
          </div>
          <div className="flex justify-center mb-4">
            {qrValue ? <QRCodeSVG value={qrValue} size={200} /> : <Loader />}
          </div>
          <InputText
            type="text"
            placeholder="Enter authentication code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="!w-full"
          />
          <Button onClick={handleSubmit} className="w-full" loading={loading}>
            Submit Code
          </Button>
        </div>
      </Modal.Content>
    </Modal>
  );
};

export default Enable2FaModal;
