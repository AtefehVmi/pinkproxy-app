import React from "react";
import { ProxiesDataProvider } from "@/contexts/proxiesData";
import Navbar from "@/components/Navbar/Navbar";
import MobileSidebar from "@/components/Sidebar/MobileSidebar";
import DesktopSidebar from "@/components/Sidebar/DesktopSidebar";
import MobileMenu from "@/components/Sidebar/MobileMenu";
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
    <div className="bg-[#F5F8F9] dark:bg-dark-200 flex flex-col w-full h-screen text-black dark:text-dark-800">
      <Navbar />
      <div className="flex overflow-hidden">
        <MobileSidebar className="block md:hidden" />
        <DesktopSidebar className="hidden md:block" />
        <main className="grow p-5 overflow-y-auto pb-20 lg:pb-0 max-h-[100vh_+_77px] lg:max-h-[100vh_-_77px]">
          <ProxiesDataProvider>{children}</ProxiesDataProvider>
        </main>
        <MobileMenu className="block md:hidden" />
      </div>
    </div>
  );
};

export default DashboardLayout;
