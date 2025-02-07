import EarnedBalance from "@/modules/Referrals/EarnedBalance";
import HowItWorks from "@/modules/Referrals/HowItWorks";
import ReferralsHistory from "@/modules/Referrals/ReferralsHistory";
import TransactionsHistory from "@/modules/Referrals/TransactionsHistory";

const Referrals = () => {
  return (
    <div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-10">
        <EarnedBalance />
        <HowItWorks />
        <TransactionsHistory />
      </div>

      <div className="py-5"></div>

      <ReferralsHistory />
    </div>
  );
};
export default Referrals;
