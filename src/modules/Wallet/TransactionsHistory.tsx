import TextSmall from "@/components/TextSmall";
import { Transaction } from "@/services/user/models";
import AddIcon from "public/icons/add-circle-line.svg";
import React from "react";

interface TransactionsHistoryProps {
  balanceHistory: Transaction[];
}

const TransactionsHistory: React.FC<TransactionsHistoryProps> = ({
  balanceHistory,
}) => {
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="overflow-auto">
        <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] w-fit md:w-full bg-white">
          <h3 className="text-lg leading-[18px] font-medium">
            Transaction history
          </h3>

          <div className="w-full">
            <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey min-w-[600px]">
              <p className="col-span-3">Type</p>
              <p className="col-span-6">Date</p>
              <p className="col-span-2">Status</p>
              <p className="col-span-1">Amount</p>
            </div>
          </div>
        </div>
      </div>

      {!(balanceHistory && balanceHistory?.length) && (
        <div className="bg-white py-10 flex items-center justify-center">
          No Orders!
        </div>
      )}

      <div className="flex flex-col gap-[14px] overflow-scroll">
        {balanceHistory.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 grid grid-cols-12 min-w-[600px]"
          >
            <div className="flex items-center gap-[30px] col-span-9">
              <div className="flex items-center gap-[14px]">
                <AddIcon className="text-primary" />
                <TextSmall>Balance Deposit</TextSmall>
              </div>
              <TextSmall className="text-grey">
                {new Date(+item.created).toLocaleDateString()}
              </TextSmall>
            </div>

            <div className="flex items-center col-span-3">
              <TextSmall className="text-primary text-left grow">
                {item.status === 1 ? "Completed" : "Pending"}
              </TextSmall>
              <TextSmall>{item.amount.final}$</TextSmall>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionsHistory;
