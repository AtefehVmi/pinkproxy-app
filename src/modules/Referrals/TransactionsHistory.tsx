import TextSmall from "@/components/TextSmall";
import AddIcon from "public/icons/add-circle-line-minus.svg";

const balanceHistory: any = [];

const TransactionsHistory = () => {
  return (
    <div className="col-span-1 lg:col-span-2 flex flex-col gap-[14px]">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">
          Withdrawal history
        </h3>
        <div className="w-full overflow-x-auto sm:overflow-visible">
          <div className="grid grid-cols-12 justify-between text-grey font-medium text-sm leading-none min-w-[600px]">
            <p className="col-span-4">Type</p>
            <p className="col-span-4 lg:col-span-6">Date</p>
            <p className="col-span-2 lg:col-span-1">Status</p>
            <p className="col-span-2 lg:col-span-1">Amount</p>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible">
        {!balanceHistory.length && (
          <div className="bg-white w-full flex items-center justify-center grow text-grey py-10">
            No Withdrawals to show!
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
    </div>
  );
};
export default TransactionsHistory;
