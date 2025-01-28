import EarnedBalance from "@/modules/Referrals/EarnedBalance";

const Referrals = () => {
  return (
    <div>
      <div className="grid grid-cols-2 gap-5">
        <EarnedBalance />
        <div className="bg-white"></div>
      </div>
    </div>
  );
};
export default Referrals;
