import React from "react";

import Logo from "public/logo.svg";
import Hamburger from "public/icons/menu-line.svg";
import UserIcon from "public/icons/user-line.svg";
import Link from "next/link";
import UserBalance from "@/modules/Dashboard/UserBalance";
import Notifications from "@/modules/Shared/Notifications";

const Navbar = () => {
  return (
    <header className="relative flex py-6 px-[18px] md:px-7 bg-deepPurple overflow-visible">
      <div className="flex grow gap-5 items-center">
        <button
          className="cursor-pointer hidden md:block"
          id="hamburger-button"
        >
          <Hamburger />
        </button>
        <Logo />
      </div>
      <div className="relative flex gap-3.5 md:gap-5 items-center">
        <UserBalance />

        <Notifications />
        <Link href={"/settings/general"}>
          <UserIcon />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
