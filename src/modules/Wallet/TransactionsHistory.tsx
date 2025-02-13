import TextSmall from "@/components/TextSmall";
import { Transaction } from "@/services/user/models";
import AddIcon from "public/icons/add-circle-line.svg";
import RemoveIcon from "public/icons/remove.svg";
import React from "react";
import FolderIcon from "public/icons/folder.svg";

interface TransactionsHistoryProps {
  balanceHistory: Transaction[];
}

const getName = (transaction: Transaction) => {
  if (transaction.order.type === "deposit") {
    return (
      <>
        <AddIcon className="text-primary" />
        <TextSmall>Balance Deposit</TextSmall>
      </>
    );
  }
  return (
    <>
      <RemoveIcon />
      <TextSmall>{transaction.order.product.name}</TextSmall>
    </>
  );
};

const TransactionsHistory: React.FC<TransactionsHistoryProps> = ({
  balanceHistory,
}) => {
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="overflow-auto">
        <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] w-fit md:w-full bg-white dark:bg-dark-300">
          <h3 className="text-lg leading-[18px] font-medium">
            Transaction history
          </h3>

          <div className="w-full">
            <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey dark:text-dark-700 min-w-[600px]">
              <p className="col-span-5 lg:col-span-3">Type</p>
              <p className="col-span-4 lg:col-span-6">Date</p>
              <p className="col-span-2">Status</p>
              <p className="col-span-1">Amount</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible">
        {!(balanceHistory && balanceHistory?.length) && (
          <div className="bg-white dark:bg-dark-300 py-20 flex flex-col gap-3 items-center justify-center">
            <div className="flex gap-2 items-center">
              <FolderIcon />
              <p className="dark:text-dark-800 font-medium">
                No data to display
              </p>
            </div>
            <p className="text-grey dark:text-dark-700">
              Looks like you dont have any spendings yet!
            </p>
          </div>
        )}
        <div className="flex flex-col gap-[14px]">
          {balanceHistory.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-dark-300 p-5 grid grid-cols-12 min-w-[600px]"
            >
              <div className="flex items-center gap-[14px] col-span-5 lg:col-span-3">
                {getName(item)}
              </div>
              <TextSmall className="text-grey dark:text-dark-700 col-span-4 lg:col-span-6">
                {new Date(+item.created).toLocaleDateString()}
              </TextSmall>

              <TextSmall className="text-primary text-left col-span-2">
                {item.status === 1 ? "Completed" : "Pending"}
              </TextSmall>
              <TextSmall>${item.amount.final.toFixed(2)}</TextSmall>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TransactionsHistory;
