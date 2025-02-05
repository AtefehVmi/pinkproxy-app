import TextSmall from "@/components/TextSmall";
import InfoIcon from "public/icons/information-fill.svg";
import StickyIcon from "public/icons/sticky-note-fill.svg";
import React, { SVGProps, useState } from "react";
import ChevronIcon from "public/icons/chevron-down.svg";
import ExpandedRows from "./ExpandedRows";

interface OrdersHistory {
  id: number;
  proxy: string;
  date: string;
  expire: number;
  country: string;
  countryFlag: React.FC<SVGProps<SVGElement>>;
  ips: number;
  status: string;
  amount: number;
}

interface OrdersTableProps {
  ordersHistory: OrdersHistory[];
}

const AdvancedOrdersTable: React.FC<OrdersTableProps> = ({ ordersHistory }) => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const toggleRow = (id: number) => {
    setExpandedRow((prev) => (prev === id ? null : id));
  };
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 bg-white">
        <h3 className="text-lg leading-none font-medium">Orders</h3>

        <div className="flex justify-between">
          <div className="flex items-center gap-20">
            <p className="text-sm leading-none font-medium text-grey">ID</p>
            <p className="text-sm leading-none font-medium text-grey">Proxy</p>
            <p className="text-sm leading-none font-medium text-grey">Date</p>
            <p className="text-sm leading-none font-medium text-grey -ml-7">
              Expire
            </p>
            <p className="text-sm leading-none font-medium text-grey -ml-9">
              Country
            </p>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-sm leading-none font-medium text-grey">IPS</p>
            <p className="text-sm leading-none font-medium text-grey">Amount</p>
            <p className="text-sm leading-none font-medium text-grey mr-8">
              Status
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {ordersHistory.map((item, index) => (
          <div key={index} className="bg-white p-5 flex flex-col">
            <div className="flex  justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5">
                  <ChevronIcon
                    onClick={() => toggleRow(item.id)}
                    className={`cursor-pointer transition-transform duration-300 ${
                      expandedRow === item.id
                        ? "rotate-180 text-black"
                        : "text-grey"
                    }`}
                  />
                  <TextSmall>{item.id}</TextSmall>
                </div>
                <div className="flex items-center gap-1.5">
                  <TextSmall>{item.proxy}</TextSmall>
                  <InfoIcon />
                </div>
                <TextSmall className="text-grey">{item.date}</TextSmall>
                <TextSmall className="text-grey">{item.expire} Days</TextSmall>
                <div className="flex items-center gap-1.5">
                  <item.countryFlag />
                  <TextSmall>{item.country}</TextSmall>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-[30px]">
                  <TextSmall>{item.ips}</TextSmall>
                  <TextSmall>{item.amount}$</TextSmall>
                  <TextSmall className="text-primary">{item.status}</TextSmall>
                </div>
                <StickyIcon />
              </div>
            </div>

            {expandedRow === item.id && <ExpandedRows />}
          </div>
        ))}
      </div>
    </div>
  );
};
export default AdvancedOrdersTable;
