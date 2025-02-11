import { ProductIdEnum } from "@/constants/enums";
import OrdersTable from "@/modules/Overview/OrdersTable";
import TrafficUsageCard from "@/modules/Overview/TrafficUsageCard";
import RequestsCard from "@/modules/Shared/RequestsCard";

const Overview = () => {
  return (
    <div>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-2">
          <TrafficUsageCard productId={ProductIdEnum.DATACENTER} />
        </div>
        <div className="col-span-5 lg:col-span-3">
          <RequestsCard productId={ProductIdEnum.DATACENTER} />
        </div>
      </div>

      <div className="mt-10">
        <OrdersTable productId={ProductIdEnum.DATACENTER} />
      </div>
    </div>
  );
};

export default Overview;
