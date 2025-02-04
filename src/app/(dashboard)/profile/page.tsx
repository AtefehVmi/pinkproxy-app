import WalletBalanceCart from "@/components/WalletBalanceCart";
import FiltersCard from "@/modules/Wallet/FiltersCard";

const Profile = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2">
          <WalletBalanceCart />
        </div>

        <div className="bg-white col-span-3"></div>
      </div>
      <FiltersCard />
    </div>
  );
};

export default Profile;
