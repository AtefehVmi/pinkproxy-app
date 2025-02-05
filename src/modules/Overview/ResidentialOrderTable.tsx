import TextSmall from "@/components/TextSmall";
import InfoIcon from "public/icons/information-fill.svg";
import StickyIcon from "public/icons/sticky-note-fill.svg";
import React from "react";

interface OrdersHistory {
  id: number;
  proxy: string;
  date: string;
  traffic: number;
  status: string;
  amount: number;
}

interface OrdersTableProps {
  ordersHistory: OrdersHistory[];
}

const OrdersTable: React.FC<OrdersTableProps> = ({ ordersHistory }) => {
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Orders</h3>

        <div className="flex justify-between">
          <div className="flex items-center gap-[48px]">
            <p className="text-sm leading-[14px] font-medium text-grey">ID</p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Proxy
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey ml-28">
              Date
            </p>
          </div>
          <div className="flex items-center gap-12">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Traffic
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Status
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[14px]">
        {ordersHistory.map((item, index) => (
          <div key={index} className="bg-white p-5 flex justify-between">
            <div className="flex items-center gap-5">
              <TextSmall className="text-grey">{item.id}</TextSmall>
              <div className="flex items-center gap-1.5">
                <TextSmall>{item.proxy}</TextSmall>
                <InfoIcon />
              </div>
              <TextSmall className="text-grey">{item.date}</TextSmall>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-[30px]">
                <TextSmall>{item.traffic}$</TextSmall>
                <TextSmall>{item.amount}$</TextSmall>
                <TextSmall className="text-primary">{item.status}</TextSmall>
              </div>
              <StickyIcon />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrdersTable;
