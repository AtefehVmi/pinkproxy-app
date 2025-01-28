import TextSmall from "@/components/TextSmall";
import AddIcon from "public/icons/add-circle-line.svg";

const balanceHistory = [
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
  {
    type: "Balance Deposit",
    time: "22:20 10.08.24",
    status: "Complete",
    amount: 162.3,
  },
];

const TransactionsHistory = () => {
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
