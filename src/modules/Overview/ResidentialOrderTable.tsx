import TextSmall from "@/components/TextSmall";
import { Order } from "@/services/user/models";
import React from "react";
import InfoIcon from "public/icons/information-fill.svg";
import NoteIcon from "public/icons/sticky-note-fill.svg";
import useDisclosure from "@/hooks/useDisclosure";
import StatusModal from "@/components/StatusModal";

interface OrdersTableProps {
  ordersHistory: Order[];
}

const OrdersTable: React.FC<OrdersTableProps> = ({ ordersHistory }) => {
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Orders</h3>
        <div className="text-sm lg:text-base w-full overflow-x-auto sm:overflow-visible">
          <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey min-w-[600px]">
            <p className="col-span-1">ID</p>
            <p className="col-span-5 lg:col-span-3">Name</p>
            <p className="col-span-2 lg:col-span-5">Date</p>
            <p>Traffic</p>
            <p className="col-span-2 lg:col-span-1">Amount</p>
            <p>Status</p>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible">
        {!(ordersHistory && ordersHistory?.length) && (
          <div className="bg-white py-10 flex items-center justify-center">
            No Orders!
          </div>
        )}
        <div className="flex flex-col gap-3.5">
          {ordersHistory.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-12 bg-white p-5 justify-between min-w-[600px] w-fit lg:w-auto"
            >
              <TextSmall responsive className="text-grey">
                {item.id}
              </TextSmall>
              <div className="flex flex-wrap gap-1.5 items-center col-span-5 lg:col-span-3">
                <TextSmall responsive>
                  {item.product.name}
                  <InfoIcon />
                </TextSmall>
              </div>
              <TextSmall
                className="text-grey col-span-2 lg:col-span-4 xl:col-span-5"
                responsive
              >
                {new Date(+item.created).toLocaleDateString()}
              </TextSmall>

              <TextSmall className="col-span-2 lg:col-span-1" responsive>
                {item.product.amount ?? item.product.plan.quantity}GB
              </TextSmall>
              <TextSmall responsive>${item.price.toFixed(2)}</TextSmall>
              <div className="flex gap-2.5">
                <TextSmall className="text-primary" responsive>
                  {item.status === 1 ? "Completed" : "Pending"}
                  <NoteIcon className="cursor-pointer" onClick={onOpen} />
                </TextSmall>

                {isOpen && (
                  <StatusModal
                    open={isOpen}
                    onClose={onClose}
                    setOpen={setIsOpen}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default OrdersTable;
