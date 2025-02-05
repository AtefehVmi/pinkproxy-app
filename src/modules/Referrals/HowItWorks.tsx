"use client";

import Button from "@/components/Button";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import ChevronRight from "public/icons/chevron-right-big (2).svg";
import PencilIcon from "public/icons/pencil-fill.svg";
import CopyIcon from "public/icons/checkbox-multiple-blank-fill.svg";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { generateLink, getReferralInfo } from "@/services/referrals";
import { useState } from "react";

const HowItWorks = () => {
  const [copied, setCopied] = useState(false);

  const { data: referrals, isLoading } = useQuery({
    queryKey: QUERY_KEYS.REFERRAL_INFO,
    queryFn: () => getReferralInfo(),
  });
  const link = referrals?.link;

  const { data: fallbackReferrals, isLoading: isFallbackLoading } = useQuery({
    queryKey: QUERY_KEYS.FALLBACK_REFERRAL_INFO,
    queryFn: () => generateLink(),
    enabled: !isLoading && !referrals,
  });
  const finalLink = link || fallbackReferrals?.link;

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch (error) {
      console.error("Failed to copy text", error);
    }
  };

  return (
    <div className="bg-white flex flex-col justify-between p-6">
      <div className="flex flex-col">
        <h4 className="text-lg leading-[18px] font-medium">How it works?</h4>
        <Text className="text-grey mt-3">
          DigiProxy delivers versatile proxy solutions crafted to support a wide
          range of applications at any scale. From web scraping and social media
          management to referrals aggregation and analytics, our proxies
          combine.
        </Text>
        <div className="flex gap-[10px] items-center mt-5 cursor-pointer">
          <TextSmall className="text-deepRed">Learn more</TextSmall>
          <ChevronRight />
        </div>
      </div>

      <div className="flex flex-col gap-[30px]">
        <div className="flex flex-col gap-2">
          <p className="text-sm leading-[14px] font-medium text-grey">
            Referral link
          </p>

          <div className="relative">
            <input
              readOnly
              type="text"
              value={
                isLoading || isFallbackLoading
                  ? "loading"
                  : `https://digiproxy.cc/?r=${link || finalLink}`
              }
              placeholder="www.digiproxy/referral/link/example"
              className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
            />
            <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
              <PencilIcon />
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          className="flex items-center justify-center !py-3 !px-[18px] !gap-[6px]"
          Icon={CopyIcon}
          onClick={() =>
            handleCopy(`https://digiproxy.cc/r/${link || finalLink}`)
          }
          disabled={isLoading || isFallbackLoading}
        >
          {copied ? "Copied" : "Copy link"}
        </Button>
      </div>
    </div>
  );
};

export default HowItWorks;
