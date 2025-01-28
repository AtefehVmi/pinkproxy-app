import Button from "@/components/Button";
import AddIcon from "public/icons/add-circle-line.svg";
import TextSmall from "@/components/TextSmall";
import ChevronDown from "public/icons/chevron-down 1.svg";
import WalletBalanceCart from "@/components/WalletBalanceCart";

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

const Profile = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-[410px_calc(100%-410px)] gap-5">
        <WalletBalanceCart />

        <div className="bg-white"></div>
      </div>
      <div className="grid grid-cols-[calc(100%-300px)_300px] gap-5">
        <div className="flex flex-col gap-[14px]">
          <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
            <h3 className="text-lg leading-[18px] font-medium">
              Transaction history
            </h3>

            <div className="flex justify-between">
              <div className="flex items-center gap-[154px]">
                <p className="text-sm leading-[14px] font-medium text-grey">
                  Type
                </p>
                <p className="text-sm leading-[14px] font-medium text-grey">
                  Date
                </p>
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

        <div className="bg-white p-6 h-fit flex flex-col gap-[30px]">
          <div className="flex flex-col gap-5">
            <p className="text-lg leading-[18px] font-medium">Filters</p>
            <div className="flex flex-col">
              <div className="py-[14px] flex items-center justify-between">
                <TextSmall className="text-grey">Time period</TextSmall>
                <ChevronDown />
              </div>

              <div className="py-[14px] flex items-center justify-between">
                <TextSmall className="text-grey">Transaction type</TextSmall>
                <ChevronDown />
              </div>

              <div className="py-[14px] flex items-center justify-between">
                <TextSmall className="text-grey">Status</TextSmall>
                <ChevronDown />
              </div>
            </div>

            <div className="flex flex-col gap-[10px]">
              <Button variant="tertiary">Apply filters</Button>
              <Button variant="tertiary">Clear all</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
