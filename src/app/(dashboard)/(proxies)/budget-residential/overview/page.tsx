import TransactionsTable from "@/modules/Overview/TransactionsTable";
import TrafficLeftCard from "@/modules/Overview/TrafficLeftCard";
import TrafficUsage from "@/modules/Shared/TrafficUsage";
import { ProductIdEnum } from "@/constants/enums";
import RequestsCard from "@/modules/Shared/RequestsCard";

const Overview = () => {
  return (
    <div>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-2">
          <TrafficLeftCard type="budget" />
        </div>
        <div className="col-span-5 lg:col-span-3">
          <RequestsCard productId={ProductIdEnum.BUDGET_RESIDENTIAL} />
        </div>
      </div>

      <div className="mt-10">
        <TransactionsTable product={ProductIdEnum.BUDGET_RESIDENTIAL} />
      </div>
    </div>
  );
};

export default Overview;
