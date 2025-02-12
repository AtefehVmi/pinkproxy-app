"use client";

import Button from "@/components/Button";
import TextSmall from "@/components/TextSmall";
import WalletIcon from "public/icons/wallet-big.svg";
import ChevronRight from "public/icons/chevron-right.svg";
import useDisclosure from "@/hooks/useDisclosure";
import WithdrawModal from "@/components/WithdrawModal";
import { useQuery } from "@tanstack/react-query";
import { getReferralInfo } from "@/services/referrals";
import { QUERY_KEYS } from "@/constants/keys";
import Link from "next/link";
import Loader from "@/components/Loader";

const Break = () => {
  return (
    <div className="hidden lg:block bg-borderColor mt-30 h-[1px] w-full"></div>
  );
};

const EarnedBalance = () => {
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const { data: referrals, isLoading } = useQuery({
    queryKey: QUERY_KEYS.REFERRAL_INFO,
    queryFn: () => getReferralInfo(),
  });

  return (
    <div className="bg-white dark:bg-dark-300 flex flex-col">
      <p className="text-lg leading-[18px] font-medium pt-30 px-5 lg:px-30">
        Current balance
      </p>

      <div className="mt-[14px] flex items-center justify-between px-5 lg:px-30">
        <div className="flex items-center gap-[10px]">
          <WalletIcon />
          <p className="flex items-center text-[28px] leading-7 font-medium">
            ${isLoading ? <Loader /> : referrals?.balance ?? 0}
          </p>
        </div>

        <Button onClick={onOpen} variant="primary">
          Withdraw
        </Button>

        {isOpen && (
          <WithdrawModal open={isOpen} onClose={onClose} setOpen={setIsOpen} />
        )}
      </div>

      <div className="flex justify-between mx-5 lg:mx-30 mt-6 p-2 lg:p-[14px] bg-active dark:bg-dark-400">
        <div className="flex gap-1">
          <TextSmall>Earn Percentage:</TextSmall>
          <TextSmall className="text-grey">
            {referrals?.percentage ?? 15}%
          </TextSmall>
        </div>

        <div className="flex lg:gap-[10px] items-center cursor-pointer lg:mt-1">
          <Link href={"https://digiproxy.cc/referrals"} target="_blank">
            <TextSmall className="text-grey">Learn more</TextSmall>
          </Link>
          <ChevronRight />
        </div>
      </div>

      <Break />

      <div className="flex flex-wrap lg:flex-nowrap gap-y-5 lg:gap-30 justify-start items-center p-30 *:basis-1/2 *:lg:basis-auto">
        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            ${isLoading ? <Loader /> : referrals?.purchases.amount ?? 0}
          </p>
          <TextSmall className="text-grey">Total Earned</TextSmall>
        </div>

        <Break />

        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            {isLoading ? <Loader /> : referrals?.purchases.first ?? 0}
          </p>
          <TextSmall className="text-grey">Unique Purchases</TextSmall>
        </div>

        <Break />

        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            {isLoading ? <Loader /> : referrals?.purchases.count ?? 0}
          </p>
          <TextSmall className="text-grey">Total Purchases</TextSmall>
        </div>

        <Break />

        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            {isLoading ? <Loader /> : referrals?.registrations ?? 0}
          </p>
          <TextSmall className="text-grey">Referrals</TextSmall>
        </div>
      </div>
    </div>
  );
};

export default EarnedBalance;
