import React from "react";
import { ProxiesDataProvider } from "@/contexts/proxiesData";
import Navbar from "@/components/Navbar/Navbar";
import MobileSidebar from "@/components/Sidebar/MobileSidebar";
import DesktopSidebar from "@/components/Sidebar/DesktopSidebar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | DigiProxy Dashboard",
    default: "Dashboard",
  },
};

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="bg-[#F5F8F9] flex flex-col w-full min-h-screen">
      <Navbar />
      <div className="flex-grow flex">
        <MobileSidebar className="block md:hidden" />
        <DesktopSidebar className="hidden md:block" />
        <main className="grow p-5">
          <ProxiesDataProvider>{children}</ProxiesDataProvider>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
