import TextSmall from "@/components/TextSmall";
import AddIcon from "public/icons/add-circle-line-minus.svg";

const balanceHistory: any = [];

const TransactionsHistory = () => {
  return (
    <div className="col-span-1 lg:col-span-2 flex flex-col gap-[14px]">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">
          Transaction history
        </h3>

        <div className="flex justify-between text-grey font-medium text-sm leading-none">
          <div className="flex items-center gap-[154px]">
            <p>Type</p>
            <p>Date</p>
          </div>
          <div className="flex items-center gap-[48px]">
            <p>Status</p>
            <p>Amount</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[14px] h-full">
        {!balanceHistory.length && (
          <div className="bg-white flex items-center justify-center grow text-grey py-10">
            No Withdrawals to show!
          </div>
        )}
        {balanceHistory.map((item: any, index: number) => (
          <div key={index} className="bg-white p-5 flex justify-between">
            <div className="flex items-center gap-[30px]">
              <div className="flex items-center gap-[14px]">
                <AddIcon className="text-primary" />
                <TextSmall>{item.type}</TextSmall>
              </div>
              <TextSmall className="text-grey">{item.time}</TextSmall>
            </div>

            <div className="flex items-center gap-[50px]">
              <TextSmall className="text-primary">{item.status}</TextSmall>
              <TextSmall>{item.amount}$</TextSmall>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TransactionsHistory;
