"use client";

import Link from "next/link";
import TextSmall from "./TextSmall";
import DepositModal from "./DepositModal";
import ChevronRight from "public/icons/chevron-right.svg";
import useDisclosure from "@/hooks/useDisclosure";
import Button from "./Button";
import Wallet from "public/icons/wallet.svg";
import AddIcon from "public/icons/add-circle-line.svg";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProfile } from "@/services/user";
import Loader from "./Loader";
import { ROUTES } from "@/constants/routes";

const WalletBalanceCart = () => {
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  return (
    <div className="bg-white dark:bg-dark-300 py-5 md:py-30">
      <h3 className="text-lg leading-none font-medium pl-5 md:pl-30">
        Wallet balance
      </h3>
      <div className="flex items-center justify-between mt-3.5 px-5 md:px-30">
        <div className="flex items-center gap-2.5">
          <Wallet className="text-primary" />
          <p className="leading-none text-2xl md:text-[28px] font-medium">
            {isLoading ? <Loader /> : `$${data?.balance}`}
          </p>
        </div>

        <Button
          variant="primary"
          className="!py-3 !px-[18px]"
          Icon={AddIcon}
          onClick={onOpen}
        >
          Deposit
        </Button>

        <DepositModal open={isOpen} onClose={onClose} setOpen={setIsOpen} />
      </div>

      <div className="h-px w-full bg-borderColor mt-10"></div>

      <Link
        href={ROUTES.REFERRALS}
        className="p-3.5 flex justify-between items-center bg-active dark:bg-dark-400 mt-30 mx-30"
      >
        <TextSmall>Referral Earned</TextSmall>
        <div className="flex items-center gap-2.5">
          <TextSmall className="text-grey dark:text-dark-700">
            ${data?.referral_balance ?? 0}
          </TextSmall>
          <ChevronRight />
        </div>
      </Link>

      <Link
        href={""}
        className="p-3.5 flex justify-between items-center bg-active dark:bg-dark-400 mt-4 mx-30"
      >
        <TextSmall>Auto renewal</TextSmall>
        <Link href={ROUTES.AUTO_RENEWALS} className="flex items-center gap-2.5">
          <TextSmall className="text-grey dark:text-dark-700">
            Configure
          </TextSmall>
          <ChevronRight />
        </Link>
      </Link>
    </div>
  );
};

export default WalletBalanceCart;
