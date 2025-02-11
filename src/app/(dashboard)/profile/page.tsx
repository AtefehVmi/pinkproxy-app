import WalletBalanceCart from "@/components/WalletBalanceCart";
import TransactionsTable from "@/modules/Wallet/TransactionsTable";
import SpentCard from "@/modules/Wallet/SpentCard";

const Profile = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-2">
          <WalletBalanceCart />
        </div>

        <div className="col-span-5 lg:col-span-3">
          <SpentCard />
        </div>
      </div>
      <TransactionsTable />
    </div>
  );
};

export default Profile;
