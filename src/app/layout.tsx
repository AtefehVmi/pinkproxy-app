import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ThemeProvider } from "next-themes";
import { DM_Sans } from "next/font/google";
import { ReactQueryClientProvider } from "./providers";
import { ToastContainer } from "react-toastify";
import cn from "@/utils/cn";
import Script from "next/script";

const dmsans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
  variable: "--font-dmsans",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Your Premium Proxy Provider",
    default: "DigiProxy | Your Premium Proxy Provider",
  },
  description:
    "A wide range of products offered with the most affordable prices to cover all your use cases",
  openGraph: {
    title: "DigiProxy | Your Premium Proxy Provider",
    description:
      "A wide range of products offered with the most affordable prices to cover all your use cases",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(dmsans.variable, "antialiased")}>
        <ToastContainer
          position="top-right"
          toastStyle={{
            borderRadius: "5px",
          }}
          className={"toast-container"}
        />
        <ThemeProvider attribute="class">
          <Suspense>
            <ReactQueryClientProvider>{children}</ReactQueryClientProvider>
          </Suspense>
          <Script
            id="crisp-widget"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.$crisp=[];window.CRISP_WEBSITE_ID="16816d4f-a392-413f-b9e7-2156deb2b112";(function(){d=document;s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);})();`,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
