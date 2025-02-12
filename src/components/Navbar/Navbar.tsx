"use client";
import React, { useState } from "react";
import Logo from "public/logo.svg";
import UserIcon from "public/icons/user-line.svg";
import Link from "next/link";
import UserBalance from "@/modules/Dashboard/UserBalance";
import Notifications from "@/modules/Shared/Notifications";
import ChevronIcon from "public/icons/chevron-down.svg";
import cn from "@/utils/cn";
import NavbarMenu from "./NavbarMenu";

const Navbar = ({ className }: { className?: string }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={cn(
        className,
        "relative flex py-6 px-[18px] md:px-7 bg-deepPurple overflow-visible"
      )}
    >
      <div className="flex grow gap-5 items-center">
        <Link href={"https://digiproxy.cc"}>
          <Logo />
        </Link>
      </div>
      <div className="lg:relative flex gap-3.5 md:gap-5 items-center">
        <UserBalance />

        <Notifications />
        <div className="flex items-center gap-1">
          <Link href={"/settings/general"}>
            <UserIcon />
          </Link>
          <ChevronIcon
            onClick={toggleMenu}
            className={cn(
              "text-white cursor-pointer",
              isMenuOpen && "rotate-180"
            )}
          />
          {isMenuOpen && (
            <div
              className={cn(
                "absolute right-0 top-full mt-6 mr-2 w-72 z-50",
                "bg-white shadow-md"
              )}
            >
              <NavbarMenu />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
