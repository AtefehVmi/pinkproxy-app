import React from "react";

import Logo from "public/logo.svg";
import Hamburger from "public/icons/menu-line.svg";
import UserIcon from "public/icons/user-line.svg";
import Notification from "public/icons/notification-3-line.svg";
import Wallet from "public/icons/wallet-3-fill.svg";

const Navbar = () => {
  return (
    <header className="flex py-6 px-7 bg-deepPurple">
      <div className="flex grow gap-5 items-center">
        <button className="cursor-pointer" id="hamburger-button">
          <Hamburger />
        </button>
        <Logo />
      </div>
      <div className="flex gap-5 items-center">
        <div className="flex items-center">
          <Wallet className="text-white" />
          <p className="leading-4 text-base text-white font-medium ml-[10px]">
            100.00$
          </p>
        </div>
        <Notification />
        <UserIcon />
      </div>
    </header>
  );
};

export default Navbar;
