import TextSmall from "@/components/TextSmall";
import AddIcon from "public/icons/add-circle-line-minus.svg";
import FolderIcon from "public/icons/folder.svg";

const balanceHistory: any = [];

const TransactionsHistory = () => {
  return (
    <div className="col-span-1 lg:col-span-2 flex flex-col gap-[14px] overflow-auto">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white dark:bg-dark-300 min-w-[600px]">
        <h3 className="text-lg leading-[18px] font-medium">
          Withdrawal history
        </h3>
        <div className="grid grid-cols-12 justify-between text-grey font-medium text-sm leading-none">
          <p className="col-span-4">Type</p>
          <p className="col-span-4 lg:col-span-6">Date</p>
          <p className="col-span-2 lg:col-span-1">Status</p>
          <p className="col-span-2 lg:col-span-1">Amount</p>
        </div>
      </div>
      {!balanceHistory.length && (
        <div className="bg-white dark:bg-dark-300 py-20 flex flex-col gap-3 items-center justify-center">
          <div className="flex gap-2 items-center">
            <FolderIcon />
            <p className="dark:text-dark-800 font-medium">No data to display</p>
          </div>
          <p className="text-grey dark:text-dark-700">
            Looks like you dont have any withdrawals yet!
          </p>
        </div>
      )}
      <div className="w-fit lg:w-full flex flex-col gap-3.5">
        {balanceHistory.map((item: any, index: number) => (
          <div
            key={index}
            className="bg-white p-5 grid grid-cols-12 min-w-[600px]"
          >
            <div className="flex items-center gap-[14px] col-span-4">
              <AddIcon className="text-primary" />
              <TextSmall>{item.type}</TextSmall>
            </div>
            <TextSmall className="text-grey col-span-4 lg:col-span-6">
              {item.time}
            </TextSmall>

            <TextSmall className="text-primary col-span-2 lg:col-span-1">
              {item.status}
            </TextSmall>
            <TextSmall className="col-span-2 lg:col-span-1">
              {item.amount}$
            </TextSmall>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TransactionsHistory;
