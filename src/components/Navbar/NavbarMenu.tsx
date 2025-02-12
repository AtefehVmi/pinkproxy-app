"use client";

import { useRouter } from "next/navigation";
import LogOutIcon from "public/icons/logout.svg";
import { logOut } from "../../services/user";
import { ROUTES } from "@/constants/routes";
import { toast } from "react-toastify";
import MoonIcon from "public/icons/moon-icon.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import AddIcon from "public/icons/add-circle-line.svg";
import SunIcon from "public/icons/sun-icon.svg";

const NavbarMenu = () => {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === "light") {
      return setTheme("dark");
    }
    setTheme("light");
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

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
    <div className="flex flex-col py-2 border border-borderColor">
      <button className="py-3 px-5 flex items-center gap-3.5 hover:bg-active">
        <AddIcon className="text-black" />
        <div className="text-base leading-4 font-medium">Deposit balance</div>
      </button>
      <button
        onClick={toggleTheme}
        className="py-3 px-5 flex items-center justify-between hover:bg-active text-base leading-4 font-medium"
      >
        <div className="flex items-center gap-3.5">
          {theme === "light" ? (
            <SunIcon />
          ) : (
            <MoonIcon className="text-black" />
          )}
          <div className="text-black">Dark theme</div>
        </div>
        <div>{theme === "light" ? "Off" : "On"}</div>
      </button>
      <button
        onClick={handleLogout}
        className="py-3 px-5 flex items-center gap-3.5 hover:bg-active"
      >
        <LogOutIcon className="text-black" />
        <div className="text-base leading-4 font-medium">Logout</div>
      </button>
    </div>
  );
};
export default NavbarMenu;
