import { ProductIdEnum } from "@/constants/enums";
import AdvancedFiltersCard from "@/modules/Overview/OrdersTable";
import TrafficUsageCard from "@/modules/Overview/TrafficUsageCard";
import RequestsCard from "@/modules/Shared/RequestsCard";

const Overview = () => {
  return (
    <div>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-2">
          <TrafficUsageCard productId={ProductIdEnum.STATIC_RESIDENTIAL} />
        </div>
        <div className="col-span-5 lg:col-span-3">
          <RequestsCard productId={ProductIdEnum.STATIC_RESIDENTIAL} />
        </div>
      </div>

      <div className="mt-10">
        <AdvancedFiltersCard productId={ProductIdEnum.STATIC_RESIDENTIAL} />
      </div>
    </div>
  );
};

export default Overview;
