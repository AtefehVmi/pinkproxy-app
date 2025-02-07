import TextSmall from "@/components/TextSmall";
import InfoIcon from "public/icons/information-fill.svg";
import StickyIcon from "public/icons/sticky-note-fill.svg";
import React, { SVGProps, useState } from "react";
import ChevronIcon from "public/icons/chevron-down.svg";
import ExpandedRows from "./ExpandedRows";
import { Order } from "@/services/user/models";
import StatusText from "@/constants/status";

interface OrdersTableProps {
  orders: Order[];
}

const AdvancedOrdersTable: React.FC<OrdersTableProps> = ({ orders }) => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const toggleRow = (id: number) => {
    setExpandedRow((prev) => (prev === id ? null : id));
  };
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 bg-white">
        <h3 className="text-lg leading-none font-medium">Orders</h3>
        <div className="w-full overflow-x-auto sm:overflow-visible">
          <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey min-w-[600px]">
            <p className="col-span-2">ID</p>
            <p className="col-span-4">Date</p>
            <p className="col-span-2 lg:col-span-3">Expire</p>
            <p>IPS</p>
            <p className="col-span-2 lg:col-span-1">Amount</p>
            <p>Status</p>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible">
        <div className="w-fit lg:w-full flex flex-col gap-3.5">
          {!(orders && orders?.length) && (
            <div className="bg-white py-10 flex items-center justify-center">
              No Orders!
            </div>
          )}
          {orders.map((item, index) => (
            <div
              key={index}
              className="bg-white p-5 lg:text-base flex flex-col"
            >
              <div className="grid grid-cols-12 min-w-[600px]">
                <div className="flex items-center gap-1.5 col-span-2">
                  <ChevronIcon
                    onClick={() => toggleRow(item.id)}
                    className={`cursor-pointer transition-transform duration-300 ${
                      expandedRow === item.id
                        ? "rotate-180 text-black"
                        : "text-grey"
                    }`}
                  />
                  <TextSmall responsive>{item.id}</TextSmall>
                </div>
                <TextSmall className="text-grey col-span-4" responsive>
                  {new Date(+item.created).toDateString()}
                </TextSmall>
                <TextSmall className="text-grey col-span-3" responsive>
                  {new Date(+item.expire).toDateString()}
                </TextSmall>
                <TextSmall responsive>
                  {item.product.amount ?? item.product.plan.quantity}
                </TextSmall>
                <TextSmall responsive>${item.price.toFixed(2)}</TextSmall>
                <TextSmall className="text-primary" responsive>
                  {StatusText[item.status]}
                </TextSmall>
              </div>

              {expandedRow === item.id && <ExpandedRows details={item} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AdvancedOrdersTable;
