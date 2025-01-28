import WalletBalanceCart from "@/components/WalletBalanceCart";
import ActiveProxy from "@/modules/Dashboard/ActiveProxy";
import Hero from "@/modules/Dashboard/Hero";
import LastOrders from "@/modules/Dashboard/LastOrders";
import React from "react";

const Dashboard = () => {
  return (
    <div>
      <Hero />

      <div className="py-5"></div>
      <ActiveProxy />

      <div className="py-5"></div>

      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2">
          <WalletBalanceCart />
        </div>
        <div className="col-span-3">
          <LastOrders />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
