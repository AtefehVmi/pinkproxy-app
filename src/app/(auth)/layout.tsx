import type { Metadata } from "next";
import { Suspense } from "react";
import Logo from "public/logo.svg";
import WebIcon from "public/auth/web.svg";
import AdvImage from "public/auth/adv.jpg";
import Image from "next/image";

export const metadata: Metadata = {
  title: "DigiProxy Auth",
  description: "Experience the best proxy experience",
};

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-white dark:bg-dark-300 min-h-screen dark:text-dark-800">
      <header className="p-6 bg-deepPurple dark:bg-dark-100">
        <div className="m-auto max-w-[47.5rem] flex justify-between items-center">
          <Logo />
        </div>
      </header>
      <div className="m-auto max-w-[47.5rem] mt-8 flex md:justify-between justify-center items-start">
        <main className="px-2 md:p-0 flex-grow max-w-[25rem]">
          <Suspense>{children}</Suspense>
        </main>
        <Image
          className="hidden md:block"
          width={310}
          height={424}
          src={AdvImage}
          alt="adv"
        />
      </div>
    </div>
  );
}
