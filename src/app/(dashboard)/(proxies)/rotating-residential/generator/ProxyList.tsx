"use client";

import { useEffect, useId, useState } from "react";
import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import InputNumber from "@/components/InputNumber";
import Loader from "@/components/Loader";
import CopyIcon from "public/generator/copy.svg";
import DownloadIcon from "public/icons/download-fill.svg";
import TickIcon from "public/icons/tick.svg";
import { GeneratorSearchParams } from "./ProxyAccess";
import cn from "@/utils/cn";
import { useRouter, useSearchParams } from "next/navigation";

const formatOptions: Option<string>[] = [
  {
    label: "host:port:user:pass",
    value: "host:port:user:pass",
  },
  {
    label: "host:port@user:pass",
    value: "host:port@user:pass",
  },
  {
    label: "user:pass:host:port",
    value: "user:pass:host:port",
  },
  {
    label: "user:pass@host:port",
    value: "user:pass@host:port",
  },
];

type PropsType = {
  proxies: any[];
  className?: string;
} & GeneratorSearchParams;

export default function ProxyList(props: PropsType) {
  const { className, proxies } = props;

  const searchParams = useSearchParams();
  const router = useRouter();
  const id = useId();
  const [quantity, setQuantity] = useState<number>();
  const [format, setFormat] = useState(formatOptions[0].value);
  const [isLoading, setIsLoading] = useState(false);

  const changeQuantity = (value: number) => {
    const query = new URLSearchParams(searchParams);
    query.set("count", value.toString());
    setQuantity(value);
    setIsLoading(true);
    router.replace(`?${query.toString()}`, { scroll: false });
  };

  const changeFormat = (value: string) => {
    const query = new URLSearchParams(searchParams);
    query.set("format", value);
    setIsLoading(true);
    setFormat(value);
    router.replace(`?${query.toString()}`, { scroll: false });
  };

  useEffect(() => {
    setIsLoading(false);
  }, [proxies]);

  //---------------------------------------------------------------------------------------------------------------
  const [copyIsSuccess, setCopyIsSuccess] = useState(false);
  const [downloadIsSuccess, setDownloadIsSuccess] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard
        .writeText(Array.isArray(proxies) ? proxies.join("\n") : proxies)
        .then(() => {
          setCopyIsSuccess(true);
        });
      setTimeout(() => {
        setCopyIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error("Failed to copy text", error);
    }
  };

  const handleDownload = () => {
    const proxiesList = [proxies.join("\n")];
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

  return (
    <div className={cn("bg-white dark:bg-dark-300 p-5", className)}>
      <p className="font-medium text-lg">Proxy access</p>
      <div className="mt-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Autocomplete
            fullWidth
            searchable={false}
            label="Format"
            value={format}
            options={formatOptions}
            onChange={({ value }) => changeFormat(value)}
          />

          <InputNumber
            fullWidth
            label="Quantity"
            placeholder="Quantity"
            value={quantity}
            onChange={({ value }) => changeQuantity(value ?? 1)}
          />
        </div>

        <ul className="py-3 px-4 border border-solid border-borderColor dark:border-dark-500 rounded flex flex-col gap-2 overflow-y-auto min-h-44 max-h-44">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              {Array.isArray(proxies) &&
                proxies?.map((proxy: string, i: number) => (
                  <li
                    className="text-base font-medium break-words break-all"
                    key={`${id}-${i}`}
                    style={{ overflowAnchor: "none" }}
                  >
                    {proxy}
                  </li>
                ))}
            </>
          )}
        </ul>

        <div className="flex justify-start items-center gap-3">
          <Button
            onClick={handleDownload}
            className="!py-3"
            variant="primary"
            Icon={downloadIsSuccess ? TickIcon : DownloadIcon}
          >
            {downloadIsSuccess ? "Downloaded!" : "Download"}
          </Button>
          <Button
            onClick={handleCopy}
            variant="tertiary"
            Icon={copyIsSuccess ? TickIcon : CopyIcon}
          >
            {copyIsSuccess ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>
    </div>
  );
}
