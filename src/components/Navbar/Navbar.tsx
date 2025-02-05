import React from "react";

import Logo from "public/logo.svg";
import Hamburger from "public/icons/menu-line.svg";
import UserIcon from "public/icons/user-line.svg";
import Notification from "public/icons/notification-3-line.svg";
import Link from "next/link";
import UserBalance from "@/modules/Dashboard/UserBalance";

const Navbar = () => {
  return (
    <header className="flex py-6 px-[18px] md:px-7 bg-deepPurple">
      <div className="flex grow gap-5 items-center">
        <button
          className="cursor-pointer hidden md:block"
          id="hamburger-button"
        >
          <Hamburger />
        </button>
        <Logo />
      </div>
      <div className="flex gap-3.5 md:gap-5 items-center">
        <UserBalance />

        <Notification />
        <Link href={"/settings"}>
          <UserIcon />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
