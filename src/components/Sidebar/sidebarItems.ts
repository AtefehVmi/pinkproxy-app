import HomeIcon from "public/icons/dashboard.svg";
import ResidentialIcon from "public/icons/proxies.svg";
import SettingsIcon from "public/icons/settings.svg";
import WalletIcon from "public/icons/wallet.svg";
import ReferralsIcon from "public/icons/referral.svg";

const SIDEBAR_ITEMS = [
  { name: "Dashboard", icon: HomeIcon, href: "/" },
  {
    name: "Residential Proxies",
    icon: ResidentialIcon,
    href: "/residential",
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
