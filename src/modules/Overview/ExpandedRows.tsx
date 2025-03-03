"use client";
import Button from "@/components/Button";
import DownloadIcon from "public/icons/download-fill.svg";
import CopyIcon from "public/icons/checkbox-multiple-blank-fill.svg";
import { Order } from "@/services/user/models";
import { useState } from "react";
import { changeProxyType } from "../../services/Api";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { ProductIdEnum } from "@/constants/enums";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const portMap = {
  "http|https": "HTTPS",
  socks5: "SOCKS5",
};

const ExpandedRows = ({ details }: { details: Order }) => {
  const port = (details?.product?.plan?.port ||
    details?.product?.info?.port ||
    (details?.product?.port && portMap[details?.product?.port]) ||
    "HTTPS") as "HTTPS" | "SOCKS5";

  const [copyIsSuccess, setCopyIsSuccess] = useState(false);
  const [downloadIsSuccess, setDownloadIsSuccess] = useState(false);

  const client = useQueryClient();

  const handleChangeType = (type: string) => {
    changeProxyType(details.id, type).then((resp) => {
      if (resp.error) {
        return toast.error(resp.message);
      }
      toast.success("Proxy Type Changed");
      client.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
    });
  };

  const handleDownload = () => {
    if (!details.product.proxies) return;
    const proxies = details.product.proxies;
    const proxiesList = [proxies];
    const blob = new Blob(proxiesList, { type: "text/plain" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "DigiProxy-Proxies.txt";
    a.click();
    a.remove();

    setDownloadIsSuccess(true);
    setTimeout(() => {
      setDownloadIsSuccess(false);
    }, 5000);
  };

  const handleCopy = () => {
    if (!details.product.proxies) return;
    const proxies = details.product.proxies;
    window.navigator.clipboard.writeText(proxies).then(() => {
      setCopyIsSuccess(true);
    });
    setTimeout(() => {
      setCopyIsSuccess(false);
    }, 5000);
  };

  return (
    <div className="col-span-full">
      <div className="bg-borderColor h-px mt-[22px]"></div>

      <div className="mt-[22px] flex flex-col gap-3">
        {details?.product.id !== ProductIdEnum.LTE_MOBILE && (
          <>
            <p className="text-sm leading-none font-medium text-grey">
              Protocol type
            </p>
            <div className="w-full flex flex-col lg:flex-row gap-2.5">
              <Button
                variant={port === "HTTPS" ? "primary" : "ghost"}
                onClick={() => handleChangeType("http|https")}
                className="w-full lg:w-1/2"
              >
                HTTP / HTTPS
              </Button>
              <Button
                variant={port === "SOCKS5" ? "primary" : "ghost"}
                onClick={() => handleChangeType("socks5")}
                className="w-full lg:w-1/2"
              >
                SOCKS5
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="mt-[22px] rounded border border-borderColor px-4 py-3">
        {details?.product.proxies?.split("\n").map((proxy, index) => (
          <p key={index} className="text-base text-grey font-medium">
            {proxy}
          </p>
        ))}
      </div>

      <div className="flex justify-between mt-[22px]">
        <div className="flex gap-3.5">
          <Button
            variant="tertiary"
            Icon={DownloadIcon}
            onClick={handleDownload}
          >
            {downloadIsSuccess ? "Downloaded!" : "Download"}
          </Button>
          <Button variant="tertiary" Icon={CopyIcon} onClick={handleCopy}>
            {copyIsSuccess ? "Copied!" : "Copy"}
          </Button>
        </div>
        {details?.product.id !== ProductIdEnum.LTE_MOBILE && (
          <div className="flex gap-3.5">
            <Link href={ROUTES.AUTO_RENEWALS}>
              <Button>Auto renewal</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
export default ExpandedRows;
