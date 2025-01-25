import type { Metadata } from "next";
import React from "react";

import Navbar from "@/components/Navbar/Navbar";
import Sidebar from "@/components/Sidebar/Sidebar";

const DashboardLayout = () => {
  return (
    <div className={`w-screen h-screen overflow-x-hidden bg-background`}>
      <Navbar />
      <div className="flex">
        <Sidebar />
      </div>
    </div>
  );
};

export default DashboardLayout;
