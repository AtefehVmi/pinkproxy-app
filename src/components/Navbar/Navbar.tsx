import React from "react";

import Logo from "public/logo.svg";
import Hamburger from "public/icons/menu-line.svg";

const Navbar = () => {
  return (
    <div className="flex py-6 px-7 bg-deepPurple">
      <div className="flex grow gap-5 items-center">
        <Hamburger />
        <Logo />
      </div>
    </div>
  );
};

export default Navbar;
