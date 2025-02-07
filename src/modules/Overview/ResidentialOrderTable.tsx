import TextSmall from "@/components/TextSmall";
import { Order } from "@/services/user/models";
import InfoIcon from "public/icons/information-fill.svg";
import StickyIcon from "public/icons/sticky-note-fill.svg";
import React from "react";

interface OrdersTableProps {
  ordersHistory: Order[];
}

const OrdersTable: React.FC<OrdersTableProps> = ({ ordersHistory }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Orders</h3>

        <div className="grid grid-cols-12 text-sm leading-none font-medium text-grey">
          <p className="col-span-1">ID</p>
          <p className="col-span-3">Name</p>
          <p className="col-span-5">Date</p>
          <p>Traffic</p>
          <p>Amount</p>
          <p>Status</p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {!(ordersHistory && ordersHistory?.length) && (
          <div className="bg-white py-10 flex items-center justify-center">
            No Orders!
          </div>
        )}
        {ordersHistory.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-12 bg-white p-5 justify-between"
          >
            <TextSmall className="text-grey">{item.id}</TextSmall>
            <div className="flex items-center col-span-3">
              <TextSmall>{item.product.name}</TextSmall>
            </div>
            <TextSmall className="text-grey col-span-5">
              {new Date(+item.created).toLocaleDateString()}
            </TextSmall>

            <TextSmall>
              {item.product.amount ?? item.product.plan.quantity}GB
            </TextSmall>
            <TextSmall>${item.price.toFixed(2)}</TextSmall>
            <div className="flex gap-2.5">
              <TextSmall className="text-primary">
                {item.status === 1 ? "Completed" : "Pending"}
              </TextSmall>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrdersTable;
