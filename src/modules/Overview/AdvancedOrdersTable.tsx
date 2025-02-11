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
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 bg-white">
        <h3 className="text-lg leading-none font-medium">Orders</h3>
        <div className="w-full overflow-x-auto sm:overflow-visible">
          <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey min-w-[600px]">
            <p className="col-span-2">ID</p>
            <p className="col-span-3">Date</p>
            <p className="col-span-3 lg:col-span-2">Expire</p>
            <p>IPS</p>
            <p className="col-span-1 lg:col-span-1">Price</p>
            <p className="col-span-2">Status</p>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible">
        {!(orders && orders?.length) && (
          <div className="bg-white py-10 flex items-center justify-center">
            No Orders!
          </div>
        )}
        <div className="w-fit lg:w-full flex flex-col gap-3.5">
          {orders.map((item, index) => (
            <div
              key={index}
              className="bg-white p-5 lg:text-base flex flex-col"
            >
              <div
                className="grid grid-cols-12 items-center min-w-[600px] cursor-pointer"
                onClick={() => toggleRow(item.id)}
              >
                <div className="flex items-center gap-1.5 col-span-2">
                  <ChevronIcon
                    className={`cursor-pointer transition-transform duration-300 ${
                      expandedRow === item.id
                        ? "rotate-180 text-black"
                        : "text-grey"
                    }`}
                  />
                  <div className="flex items-center gap-2">
                    <TextSmall responsive className="flex items-center gap-2">
                      {item.id}{" "}
                    </TextSmall>
                    <Tooltip
                      content={item.note ?? "Press paper on right to set note!"}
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
              </div>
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
    </div>
  );
};
export default AdvancedOrdersTable;
