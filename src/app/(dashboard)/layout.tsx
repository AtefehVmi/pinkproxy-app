import React from "react";

import Navbar from "@/components/Navbar/Navbar";
import Sidebar from "@/components/Sidebar/Sidebar";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className={`w-screen h-screen overflow-x-hidden bg-background`}>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="dashboard-layout__content grow p-[30px]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
