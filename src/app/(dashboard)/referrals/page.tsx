import EarnedBalance from "@/modules/Referrals/EarnedBalance";
import HowItWorks from "@/modules/Referrals/HowItWorks";
import TransactionsHistory from "@/modules/Referrals/TransactionsHistory";

const Referrals = () => {
  return (
    <div>
      <div className="grid grid-cols-2 gap-5">
        <EarnedBalance />
        <div className="bg-white"></div>
      </div>

      <div className="grid grid-cols-2 gap-5 mt-10">
        <HowItWorks />
        <TransactionsHistory />
      </div>

      <div className="py-5"></div>
    </div>
  );
};
export default Referrals;
