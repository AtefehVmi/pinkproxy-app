import Button from "@/components/Button";
import TextSmall from "@/components/TextSmall";
import ChevronDown from "public/icons/chevron-down 1.svg";
import WalletBalanceCart from "@/components/WalletBalanceCart";
import TransactionsHistory from "@/modules/Wallet/TransactionsHistory";

const Profile = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-[410px_calc(100%-410px)] gap-5">
        <WalletBalanceCart />

        <div className="bg-white"></div>
      </div>
      <div className="grid grid-cols-[calc(100%-300px)_300px] gap-5">
        <div className="flex flex-col gap-[14px]">
          <TransactionsHistory />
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
