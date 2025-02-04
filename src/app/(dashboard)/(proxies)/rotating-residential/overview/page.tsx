import FiltersCard from "@/modules/Overview/FiltersCard";
import TrafficLeftCard from "@/modules/Overview/TrafficLeftCard";

const Overview = () => {
  return (
    <div>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2">
          <TrafficLeftCard />
        </div>
        <div className="col-span-3"></div>
      </div>

      <div className="mt-10">
        <FiltersCard />
      </div>
    </div>
  );
};

export default Overview;
