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
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">
          Transaction history
        </h3>

        <div className="flex justify-between">
          <div className="flex items-center gap-[154px]">
            <p className="text-sm leading-[14px] font-medium text-grey">Type</p>
            <p className="text-sm leading-[14px] font-medium text-grey">Date</p>
          </div>
          <div className="flex items-center gap-[48px]">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Status
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[14px]">
        {balanceHistory.map((item, index) => (
          <div key={index} className="bg-white p-5 grid grid-cols-12">
            <div className="flex items-center gap-[30px] col-span-10">
              <div className="flex items-center gap-[14px]">
                <AddIcon className="text-primary" />
                <TextSmall>Balance Deposit</TextSmall>
              </div>
              <TextSmall className="text-grey">
                {new Date(+item.created).toLocaleDateString()}
              </TextSmall>
            </div>

            <div className="flex items-center gap-[50px] col-span-2">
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
