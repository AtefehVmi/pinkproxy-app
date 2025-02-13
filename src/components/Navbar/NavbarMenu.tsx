"use client";

import { useRouter } from "next/navigation";
import LogOutIcon from "public/icons/logout.svg";
import { logOut } from "../../services/user";
import { ROUTES } from "@/constants/routes";
import { toast } from "react-toastify";
import MoonIcon from "public/icons/moon-icon.svg";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import UserIcon from "public/icons/user-line.svg";
import SunIcon from "public/icons/sun-icon.svg";
import ChevronIcon from "public/icons/chevron-down.svg";
import cn from "@/utils/cn";
import useDisclosure from "@/hooks/useDisclosure";

const NavbarMenu = () => {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const { isOpen, onToggle } = useDisclosure();
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onToggle();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onToggle]);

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
    <div className="flex gap-1 items-center" ref={dropdownRef}>
      <button onClick={onToggle} className="flex gap-1 items-center">
        <UserIcon />
        <ChevronIcon
          className={cn(
            "text-white cursor-pointer transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {isOpen && (
        <div
          className={cn(
            "absolute right-0 top-[52px] lg:top-full mt-6 mr-2 w-72 z-50",
            "bg-white dark:bg-dark-300 shadow-md"
          )}
        >
          <div className="flex flex-col py-2 border border-borderColor dark:border-dark-500">
            <button
              className="py-3 px-5 flex items-center gap-3.5 hover:bg-active dark:hover:bg-dark-600"
              onClick={() => router.push(ROUTES.SETTINGS)}
            >
              <UserIcon className="text-black dark:text-dark-800" />
              <div className="text-base leading-4 font-medium">Profile</div>
            </button>
            <button
              onClick={toggleTheme}
              className="py-3 px-5 flex items-center justify-between hover:bg-active dark:hover:bg-dark-600 text-base leading-4 font-medium"
            >
              <div className="flex items-center gap-3.5">
                {theme === "light" ? (
                  <SunIcon />
                ) : (
                  <MoonIcon className="text-black" />
                )}
                <div>Dark theme</div>
              </div>
              <div>{theme === "light" ? "Off" : "On"}</div>
            </button>
            <button
              onClick={handleLogout}
              className="py-3 px-5 flex items-center gap-3.5 hover:bg-active dark:hover:bg-dark-600"
            >
              <LogOutIcon className="" />
              <div className="text-base leading-4 font-medium">Logout</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default NavbarMenu;
