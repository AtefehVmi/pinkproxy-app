import WalletBalanceCart from "@/components/WalletBalanceCart";
import { ProductIdEnum } from "@/constants/enums";
import ActiveProxy from "@/modules/Dashboard/ActiveProxy";
import Hero from "@/modules/Dashboard/Hero";
import LastOrders from "@/modules/Dashboard/LastOrders";
import RequestsCard from "@/modules/Shared/RequestsCard";
import TrafficUsage from "@/modules/Shared/TrafficUsage";
import React from "react";

const Dashboard = () => {
  return (
    <div>
      <Hero />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        <div className="col-span-1">
          <TrafficUsage />
        </div>
        <div className="col-span-1">
          <RequestsCard />
        </div>
      </div>

      <div className="py-5"></div>
      <ActiveProxy />

      <div className="py-5"></div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="col-span-1 lg:col-span-2">
          <WalletBalanceCart />
        </div>
        <div className="col-span-1 lg:col-span-3 overflow-auto">
          <LastOrders />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
