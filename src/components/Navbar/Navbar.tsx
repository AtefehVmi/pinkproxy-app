"use client";
import React from "react";
import Logo from "public/logo.svg";
import UserIcon from "public/icons/user-line.svg";
import LogOutIcon from "public/icons/logout.svg";
import Link from "next/link";
import UserBalance from "@/modules/Dashboard/UserBalance";
import Notifications from "@/modules/Shared/Notifications";
import { logOut } from "../../services/user";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { toast } from "react-toastify";
import cn from "@/utils/cn";

const Navbar = ({ className }: { className?: string }) => {
  const router = useRouter();

  const handleLogout = () => {
    logOut()
      .then((resp) => {
        if (resp.error) {
          return toast.error(resp.message);
        }
        router.push(ROUTES.DASHBOARD);
      })
      .catch(() => {});
  };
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
        <Link href={"/settings/general"}>
          <UserIcon />
        </Link>
        <button onClick={handleLogout}>
          <LogOutIcon />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
