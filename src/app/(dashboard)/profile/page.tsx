import WalletBalanceCart from "@/components/WalletBalanceCart";
import FiltersCard from "@/modules/Wallet/FiltersCard";
import TransactionsHistory from "@/modules/Wallet/TransactionsHistory";

const Profile = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2">
          <WalletBalanceCart />
        </div>

        <div className="bg-white col-span-3"></div>
      </div>
      <div className="grid grid-cols-7 gap-5">
        <div className="col-span-5 flex flex-col gap-[14px]">
          <TransactionsHistory />
        </div>

        <div className="col-span-2">
          <FiltersCard />
        </div>
      </div>
    </div>
  );
};

export default Profile;
