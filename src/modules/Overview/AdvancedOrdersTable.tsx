import TextSmall from "@/components/TextSmall";
import React, { useEffect, useState } from "react";
import ChevronIcon from "public/icons/chevron-down.svg";
import InfoIcon from "public/icons/information-fill.svg";
import NoteIcon from "public/icons/sticky-note-fill.svg";
import ExpandedRows from "./ExpandedRows";
import { Order } from "@/services/user/models";
import StatusText from "@/constants/status";
import NoteModal from "@/components/NoteModal";
import useDisclosure from "@/hooks/useDisclosure";
import Tooltip from "@/components/Tooltip";
import FolderIcon from "public/icons/folder.svg";

interface OrdersTableProps {
  orders: Order[];
}

const AdvancedOrdersTable: React.FC<OrdersTableProps> = ({ orders }) => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [activeNote, setActiveNote] = useState<Order>();
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const toggleRow = (id: number) => {
    setExpandedRow((prev) => (prev === id ? null : id));
  };

  const handleOpenNote = (item: Order) => {
    setActiveNote(item);
    if (activeNote) {
      onOpen();
    }
  };

  const handleCloseNote = () => {
    setActiveNote(undefined);
    onClose();
  };

  useEffect(() => {
    console.log(activeNote);
    if (activeNote) {
      onOpen();
    }
  }, [activeNote]);

  return (
    <div className="flex flex-col gap-3.5 xl:overflow-visible overflow-x-auto items-stretch">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 bg-white dark:bg-dark-300 min-w-[640px]">
        <h3 className="text-lg leading-none font-medium">Orders</h3>
        <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey">
          <p className="col-span-2">ID</p>
          <p className="col-span-3">Date</p>
          <p className="col-span-3 lg:col-span-2">Expire</p>
          <p>IPS</p>
          <p className="col-span-1 lg:col-span-1">Price</p>
          <p className="col-span-2">Status</p>
        </div>
      </div>
      {!(orders && orders?.length) && (
        <div className="bg-white dark:bg-dark-300 py-20 flex flex-col gap-3 items-center justify-center">
          <div className="flex gap-2 items-center">
            <FolderIcon />
            <p className="dark:text-dark-800 font-medium">No data to display</p>
          </div>
          <p className="text-grey dark:text-dark-700">
            Looks like you dont have any orders yet!
          </p>
        </div>
      )}
      <div className="min-w-[640px] lg:w-full flex flex-col gap-3.5">
        {orders.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-dark-300 p-5 lg:text-base grid grid-cols-12 items-center cursor-pointer"
          >
            <div
              className="flex items-center gap-1.5 col-span-2"
              onClick={() => toggleRow(item.id)}
            >
              <ChevronIcon
                className={`cursor-pointer transition-transform duration-300 ${
                  expandedRow === item.id
                    ? "rotate-180 text-black dark:text-dark-800"
                    : "text-grey dark:text-dark-700"
                }`}
              />
              <div className="flex items-center gap-2">
                <TextSmall responsive className="flex items-center gap-2">
                  {item.id}{" "}
                </TextSmall>
                <Tooltip
                  content={
                    item.note ??
                    "Press on the paper icon on the right to set a note!"
                  }
                >
                  <InfoIcon />
                </Tooltip>
              </div>
            </div>
            <TextSmall className="text-grey col-span-3" responsive>
              {new Date(+item.created).toDateString()}
            </TextSmall>
            <TextSmall className="col-span-3 lg:col-span-2" responsive>
              {item.status === 0
                ? "Pending..."
                : new Date(+item.expire).toDateString()}
            </TextSmall>
            <TextSmall responsive>
              {item.product.amount ?? item.product.plan.quantity}
            </TextSmall>
            <TextSmall responsive>${item.price.toFixed(2)}</TextSmall>
            <TextSmall
              className="flex items-center gap-2 text-primary col-span-2"
              responsive
            >
              {StatusText[item.status]}
              <NoteIcon
                className="cursor-pointer"
                onClick={() => handleOpenNote(item)}
              />
            </TextSmall>
            {expandedRow === item.id && <ExpandedRows details={item} />}
          </div>
        ))}
        <NoteModal
          open={isOpen}
          id={activeNote?.id ?? 0}
          onClose={handleCloseNote}
          setOpen={setIsOpen}
          initialNote={activeNote?.note}
        />
      </div>
    </div>
  );
};
export default AdvancedOrdersTable;
