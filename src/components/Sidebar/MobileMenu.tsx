"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import cn from "@/utils/cn";
import HomeIcon from "public/icons/dashboard.svg";
import ProxiesIcon from "public/icons/proxies.svg";
import SettingsIcon from "public/icons/settings.svg";
import WalletIcon from "public/icons/wallet.svg";
import ReferralsIcon from "public/icons/referral.svg";
import RotatingIcon from "public/icons/rotating.svg";
import BudgetIcon from "public/icons/budget.svg";
import StaticIcon from "public/icons/static.svg";
import DatacenterIcon from "public/icons/datacenter.svg";
import MobileIcon from "public/icons/mobile.svg";

const MENU_ITEMS = [
  { name: "Dashboard", icon: HomeIcon, href: "/" },
  {
    name: "Proxies",
    icon: ProxiesIcon,
    href: "/rotating-residential/overview",
    children: [
      {
        name: "Premium Residential",
        icon: RotatingIcon,
        href: "/rotating-residential/overview",
      },
      {
        name: "Budget Residential",
        icon: BudgetIcon,
        href: "/budget-residential/overview",
      },
      {
        name: "Static Residential",
        icon: StaticIcon,
        href: "/static-residential/overview",
      },
      {
        name: "Datacenter IPV4",
        icon: DatacenterIcon,
        href: "/datacenter-ipv4/overview",
      },
      {
        name: "Datacenter IPV6",
        icon: DatacenterIcon,
        href: "/datacenter-ipv6/overview",
      },
      { name: "24h LTE", icon: MobileIcon, href: "/lte/overview" },
    ],
  },
  { name: "Billing", icon: WalletIcon, href: "/profile" },
  { name: "Referral", icon: ReferralsIcon, href: "/referrals" },
  { name: "Settings", icon: SettingsIcon, href: "/settings/general" },
];

const MobileMenu = ({ className }: { className?: string }) => {
  const pathname = usePathname();
  const [isProxiesMenuOpen, setIsProxiesMenuOpen] = useState(false);

  const handleChildClick = () => {
    setIsProxiesMenuOpen(false);
  };

  return (
    <div
      className={`fixed bottom-0 left-0 w-full bg-white dark:bg-dark-300 shadow-md ${className} border-t border-borderColor dark:border-dark-500`}
    >
      <ul className="relative flex justify-around items-center p-4">
        {MENU_ITEMS.map((item) => {
          const allHrefs = [
            item.href,
            ...(item.children?.map((child) => child.href) || []),
          ];

          const isActive =
            item.href.length > 1
              ? allHrefs.some((href) =>
                  pathname.startsWith(href.split("/").slice(0, 2).join("/"))
                )
              : item.href === pathname;

          const hasChildren = !!item.children;
          return (
            <li key={item.name}>
              {hasChildren ? (
                <button
                  onClick={() => setIsProxiesMenuOpen(!isProxiesMenuOpen)}
                  className="block"
                >
                  <item.icon
                    className={cn(
                      "w-6 h-6",
                      isActive ? "text-primary" : "text-grey dark:text-dark-700"
                    )}
                  />
                </button>
              ) : (
                <Link href={item.href}>
                  <item.icon
                    className={cn(
                      "w-6 h-6",
                      isActive ? "text-primary" : "text-grey dark:text-dark-700"
                    )}
                  />
                </Link>
              )}

              {hasChildren && isProxiesMenuOpen && (
                <ul
                  className={cn(
                    "absolute bottom-[48px] left-0 w-full mb-2 bg-white dark:bg-dark-300 whitespace-nowrap flex flex-col gap-2.5 p-5 border-t border-borderColor dark:border-dark-500"
                  )}
                >
                  {item.children.map((child) => {
                    const isChildActive = pathname.includes(child.href);
                    return (
                      <li key={child.name}>
                        <Link
                          href={child.href}
                          className="flex items-center p-3.5 gap-3.5 hover:bg-active/50 text-base leading-none font-medium"
                          onClick={handleChildClick}
                        >
                          <child.icon
                            className={cn(
                              "w-6 h-6",
                              isChildActive
                                ? "text-primary"
                                : "text-grey dark:text-dark-700"
                            )}
                          />
                          <span className="text-sm text-black dark:text-dark-800">
                            {child.name}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MobileMenu;
