"use client";

import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import Button from "@/components/Button";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProfile } from "@/services/user";
import Link from "next/link";
import { resetApiKey } from "@/services/apiKey";
import RotateIcon from "public/icons/rotate-icon.svg";
import CopyButton from "@/components/CopyButton";

const Api = () => {
  const { data, refetch, isLoading, isFetching } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  const handleResetApiKey = async () => {
    try {
      await resetApiKey();
      refetch();
    } catch (err) {
      console.log("Error resetting apiKey:", err);
    }
  };

  return (
    <div>
      <div className="bg-white dark:bg-dark-300 lg:max-w-880 mx-auto">
        <div className="p-5 lg:p-30 w-full flex flex-col">
          <h2 className="text-lg leading-[18px] font-medium">API settings</h2>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between items-start lg:items-center mt-30">
            <div className="flex flex-col gap-2">
              <TextSmall>Api key</TextSmall>
              <Text>Use this api key to use our reseller api</Text>
            </div>
            <div className="relative w-full md:w-[20rem]">
              <InputText
                className="w-full md:w-[20rem]"
                name="apiKey"
                value={
                  isLoading || isFetching
                    ? "Loading..."
                    : data?.token ?? "No Api Key"
                }
                endAdornment={
                  <div className="h-full gap-2 flex items-center right-2 text-black dark:text-white">
                    <div className="cursor-pointer inline-block">
                      <CopyButton value={data?.token ?? ""} />
                    </div>
                    <div className="cursor-pointer" onClick={handleResetApiKey}>
                      <RotateIcon />
                    </div>
                  </div>
                }
                disabled
              />
            </div>
          </div>

          <div className="my-30 h-[1px] bg-borderColor"></div>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-0">
            <div className="flex flex-col gap-2">
              <TextSmall>API Documentation</TextSmall>
              <Text>
                Scrape any data with real residential proxies to avoid getting
                blocked.
              </Text>
            </div>
            <Link
              href={
                "https://documenter.getpostman.com/view/31256605/2sA3XSCMLK#e37022a7-1077-44e2-ad0d-232c644a5468"
              }
            >
              <Button variant="tertiary">Learn more</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Api;
