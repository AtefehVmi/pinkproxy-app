"use client";

import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import CopyIcon from "public/generator/copy.svg";
import Button from "@/components/Button";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProfile } from "@/services/user";
import Link from "next/link";
import { resetApiKey } from "@/services/apiKey";
import RotateIcon from "public/icons/rotate-icon.svg";

const Api = () => {
  const { data, refetch } = useQuery({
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
            <div className="relative w-full md:w-[20rem] h-6">
              <InputText
                className="w-full md:w-[20rem]"
                name="apiKey"
                value={data?.token ?? "No Api Key"}
                disabled
              />
              <div className="absolute top-1/3 cursor-pointer right-8 p-1.5 bg-white dark:bg-dark-300">
                <CopyIcon />
              </div>
              <div
                className="absolute top-1/3 cursor-pointer right-1 p-1.5 bg-white dark:bg-dark-300"
                onClick={handleResetApiKey}
              >
                <RotateIcon />
              </div>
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
