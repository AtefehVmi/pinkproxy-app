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

const SIDEBAR_ITEMS = [
  { name: "Dashboard", icon: HomeIcon, href: "/" },
  {
    name: "Proxies",
    icon: ProxiesIcon,
    href: "/rotating-residential/plans",
    children: [
      {
        name: "Rotating Residential",
        icon: RotatingIcon,
        href: "/rotating-residential/plans",
      },
      {
        name: "Budget Residential",
        icon: BudgetIcon,
        href: "/budget-residential/plans",
      },
      {
        name: "Static",
        icon: StaticIcon,
        href: "/static-residential/plans",
      },
      {
        name: "Datacenter IPV4",
        icon: DatacenterIcon,
        href: "/datacenter-ipv4/plans",
      },
      {
        name: "Datacenter IPV6",
        icon: DatacenterIcon,
        href: "/datacenter-ipv6/plans",
      },
      {
        name: "24h LTE",
        icon: MobileIcon,
        href: "/lte/plans",
      },
    ],
  },
  {
    name: "Wallet",
    icon: WalletIcon,
    href: "/profile",
  },
  {
    name: "Referral",
    icon: ReferralsIcon,
    href: "/referrals",
  },
  {
    name: "Settings",
    icon: SettingsIcon,
    href: "/settings",
  },
];

export default SIDEBAR_ITEMS;
