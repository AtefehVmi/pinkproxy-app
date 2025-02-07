import TransactionsTable from "@/modules/Overview/TransactionsTable";
import TrafficLeftCard from "@/modules/Overview/TrafficLeftCard";
import TrafficUsage from "@/modules/Shared/TrafficUsage";
import { ProductIdEnum } from "@/constants/enums";

const Overview = () => {
  return (
    <div>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-2">
          <TrafficLeftCard type="premium" />
        </div>
        <div className="col-span-5 lg:col-span-3">
          <TrafficUsage />
        </div>
      </div>

      <div className="mt-10">
        <TransactionsTable product={ProductIdEnum.ROTATING_RESIDENTIAL} />
      </div>
    </div>
  );
};

export default Overview;
