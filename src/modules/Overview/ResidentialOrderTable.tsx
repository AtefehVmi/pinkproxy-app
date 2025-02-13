import TextSmall from "@/components/TextSmall";
import { Order } from "@/services/user/models";
import FolderIcon from "public/icons/folder.svg";

import React from "react";

interface OrdersTableProps {
  ordersHistory: Order[];
}

const OrdersTable: React.FC<OrdersTableProps> = ({ ordersHistory }) => {
  return (
    <div className="flex flex-col gap-3.5 overflow-auto items-stretch">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white dark:bg-dark-300 min-w-[650px]">
        <h3 className="text-lg leading-[18px] font-medium">Orders</h3>
        <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey dark:text-dark-700">
          <p className="col-span-1">ID</p>
          <p className="col-span-4 lg:col-span-3">Name</p>
          <p className="col-span-2 lg:col-span-4">Date</p>
          <p>Traffic</p>
          <p className="col-span-2 lg:col-span-1">Amount</p>
          <p className="col-span-2 lg:col-span-2">Status</p>
        </div>
      </div>

      {!(ordersHistory && ordersHistory?.length) && (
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
      <div className="min-w-[650px] flex flex-col gap-3.5">
        {ordersHistory.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-12 bg-white dark:bg-dark-300 p-5 justify-between lg:w-auto"
          >
            <TextSmall responsive className="text-grey">
              {item.id}
            </TextSmall>
            <div className="flex flex-wrap gap-1.5 items-center col-span-4 lg:col-span-3">
              <TextSmall responsive>{item.product.name}</TextSmall>
            </div>
            <TextSmall
              className="text-grey col-span-2 lg:col-span-4 xl:col-span-4"
              responsive
            >
              {new Date(+item.created).toLocaleDateString()}
            </TextSmall>

            <TextSmall className="col-span-1 lg:col-span-1" responsive>
              {item.product.amount ?? item.product.plan.quantity}GB
            </TextSmall>
            <TextSmall responsive className="col-span-2 lg:col-span-1">
              ${item.price.toFixed(2)}
            </TextSmall>
            <TextSmall
              className="text-primary col-span-2 lg:col-span-2"
              responsive
            >
              {item.status === 1 ? "Completed" : "Pending"}
            </TextSmall>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrdersTable;
