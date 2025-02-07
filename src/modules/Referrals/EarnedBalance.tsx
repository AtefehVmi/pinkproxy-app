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

const EarnedBalance = () => {
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const { data: referrals, isLoading } = useQuery({
    queryKey: QUERY_KEYS.REFERRAL_INFO,
    queryFn: () => getReferralInfo(),
  });

  return (
    <div className="bg-white flex flex-col">
      <p className="text-lg leading-[18px] font-medium pt-[30px] px-[30px]">
        Current balance
      </p>

      <div className="mt-[14px] flex items-center justify-between px-[30px]">
        <div className="flex items-center gap-[10px]">
          <WalletIcon />
          <p className="flex items-center text-[28px] leading-7 font-medium">
            ${isLoading ? <Loader /> : referrals?.balance}
          </p>
        </div>

        <Button onClick={onOpen} variant="primary" className="!px-[18px] !py-3">
          Withdraw
        </Button>

        {isOpen && (
          <WithdrawModal open={isOpen} onClose={onClose} setOpen={setIsOpen} />
        )}
      </div>

      <div className="mx-[30px] mt-6 p-[14px] flex justify-between items-center bg-active">
        <div className="flex gap-1">
          <TextSmall>Referral level:</TextSmall>
          <TextSmall className="text-grey">Basic</TextSmall>
        </div>

        <div className="flex gap-[10px] items-center cursor-pointer">
          <Link href={"https://digiproxy.cc/referrals"} target="_blank">
            <TextSmall className="text-grey">Learn more</TextSmall>
          </Link>
          <ChevronRight />
        </div>
      </div>

      <div className="bg-borderColor mt-[30px] h-[1px] w-full"></div>

      <div className="flex gap-[30px] items-center p-[30px]">
        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            ${isLoading ? <Loader /> : referrals?.purchases.amount ?? 0}
          </p>
          <TextSmall className="text-grey">Total Earned</TextSmall>
        </div>

        <div className="bg-borderColor w-[1px] h-full"></div>

        <div className="flex flex-col gap-[10px]">
          <p className="flex items-center text-[22px] leading-none font-medium">
            {isLoading ? <Loader /> : referrals?.purchases.first ?? 0}
          </p>
          <TextSmall className="text-grey">Unique Purchases</TextSmall>
        </div>

        <div className="bg-borderColor w-[1px] h-full"></div>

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
