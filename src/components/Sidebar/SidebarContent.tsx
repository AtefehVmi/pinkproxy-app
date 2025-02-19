"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
import ChevronIcon from "public/icons/chevron-down.svg";
import BulbIcon from "public/icons/lightbulb-fill.svg";
import SupportIcon from "public/icons/message-fill.svg";

import cn from "@/utils/cn";
import useDisclosure from "@/hooks/useDisclosure";
import SuggestionModal from "../SuggestionModal";
import { ROUTES } from "@/constants/routes";

const SIDEBAR_ITEMS = [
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
      {
        name: "24h LTE",
        icon: MobileIcon,
        href: "/lte/overview",
      },
    ],
  },
  {
    name: "Billing",
    icon: WalletIcon,
    href: "/profile",
  },
  {
    name: "Referral",
    icon: ReferralsIcon,
    href: "/referrals",
  },
];

export default function SidebarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const [isProxiesMenuOpen, setIsProxiesMenuOpen] = useState(true);

  const toggleProxiesMenu = () => {
    setIsProxiesMenuOpen((open) => !open);
  };

  return (
    <div className="p-5 flex flex-col h-full">
      <ul className="flex-1 flex flex-col grow">
        {SIDEBAR_ITEMS.map((item) => {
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
            <li
              key={item.name}
              className={cn(
                !hasChildren &&
                  "hover:bg-active/50 dark:hover:bg-dark-400 rounded-lg",
                isActive &&
                  !hasChildren &&
                  "bg-active dark:bg-dark-400 dark:text-dark-700"
              )}
            >
              <div
                onClick={hasChildren ? toggleProxiesMenu : undefined} // Only toggle menu if the item has children
                className={cn(
                  "flex items-center justify-between cursor-pointer",
                  hasChildren &&
                    "hover:bg-active/50 dark:hover:bg-dark-400 rounded-lg"
                )}
              >
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if (hasChildren) {
                      e.preventDefault();
                      toggleProxiesMenu();
                    }
                    e.stopPropagation(); // Prevent parent `onClick` from firing
                  }}
                  className={cn(
                    `flex items-center gap-4 px-5 py-4 grow`,
                    isActive && !hasChildren
                      ? "text-black dark:text-dark-800"
                      : "text-grey dark:text-dark-700"
                  )}
                >
                  <span
                    className={cn(
                      isActive && !hasChildren
                        ? "text-primary"
                        : "text-grey dark:text-dark-700"
                    )}
                  >
                    <item.icon />
                  </span>
                  <span className="text-lg leading-none font-medium">
                    {item.name}
                  </span>
                </Link>

                {hasChildren && (
                  <div className="pr-5">
                    <ChevronIcon
                      className={cn(
                        "transition-transform duration-300",
                        isActive
                          ? "text-primary"
                          : "text-grey dark:text-dark-700",
                        isProxiesMenuOpen && "rotate-180"
                      )}
                    />
                  </div>
                )}
              </div>
              {/* Render children if the item has them */}
              {hasChildren && isProxiesMenuOpen && (
                <ul className="transition-transform duration-300">
                  {item.children.map((child) => {
                    const childHref = child.href.split("/")[1];
                    const isChildActive = pathname.includes(childHref);
                    return (
                      <li key={child.name} className="rounded-lg">
                        <Link
                          href={child.href}
                          onClick={(e) => e.stopPropagation()} // Prevent parent `onClick` from firing
                          className={cn(
                            "flex items-center pl-10 gap-[14px] py-[17px] rounded-lg",
                            isChildActive
                              ? "text-black dark:bg-dark-400 dark:text-dark-800 bg-active"
                              : "text-grey hover:bg-active/50 dark:hover:bg-dark-400"
                          )}
                        >
                          <span
                            className={cn(
                              isChildActive
                                ? "text-primary"
                                : "text-grey dark:text-dark-700"
                            )}
                          >
                            <child.icon />
                          </span>
                          <span className="text-lg leading-none font-medium">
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

      <div className="text-grey dark:text-dark-700">
        <button
          onClick={onOpen}
          className={cn(
            "flex gap-4 items-center justify-between cursor-pointer px-5 py-4"
          )}
        >
          <span className={cn("text-grey dark:text-dark-700")}>
            <BulbIcon />
          </span>
          <span className="text-lg leading-none font-medium">Suggestions</span>
        </button>
        <SuggestionModal open={isOpen} onClose={onClose} setOpen={setIsOpen} />
        <button
          className={cn(
            "flex gap-4 items-center justify-between cursor-pointer px-5 py-4"
          )}
          onClick={() => {
            if (window.$crisp) {
              window.$crisp.push(["do", "chat:open"]);
            } else {
              router.push(ROUTES.DISCORD);
            }
          }}
        >
          <span className={cn("text-grey dark:text-dark-700")}>
            <SupportIcon />
          </span>
          <span className="text-lg leading-[18px] font-medium">Support</span>
        </button>
        <button
          className={cn(
            "flex items-center justify-between cursor-pointer w-full",
            pathname.includes("/settings") && "bg-active/50 dark:bg-dark-400"
          )}
        >
          <Link
            className={cn(`flex items-center gap-4 px-5 py-4 grow`)}
            href={"/settings/general"}
          >
            <span
              className={cn(
                pathname.includes("/settings")
                  ? "text-primary"
                  : "text-grey dark:text-dark-700"
              )}
            >
              <SettingsIcon />
            </span>
            <span
              className={cn(
                "text-lg leading-[18px] font-medium",
                pathname.includes("/settings")
                  ? "text-black dark:text-dark-800"
                  : "text-grey dark:text-dark-700"
              )}
            >
              Settings
            </span>
          </Link>
        </button>
      </div>
    </div>
  );
}
