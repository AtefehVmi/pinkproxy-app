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

const WalletBalanceCart = () => {
  const { onOpen, isOpen, onClose, setIsOpen } = useDisclosure();

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  return (
    <div className="bg-white py-[30px]">
      <h3 className="text-lg leading-[18px] font-medium pl-[30px]">
        Wallet balance
      </h3>
      <div className="flex items-center justify-between mt-[14px] px-[30px]">
        <div className="flex items-center gap-[10px]">
          <Wallet className="text-primary" />
          <p className="leading-7 text-[28px] font-medium">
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

      <div className="h-[1px] w-full bg-borderColor mt-10"></div>

      <Link
        href={""}
        className="p-[14px] flex justify-between items-center bg-active mt-[30px] mx-[30px]"
      >
        <TextSmall>Referral Earned</TextSmall>
        <div className="flex items-center gap-[10px]">
          <TextSmall className="text-grey">240 $</TextSmall>
          <ChevronRight />
        </div>
      </Link>

      <Link
        href={""}
        className="p-[14px] flex justify-between items-center bg-active mt-4 mx-[30px]"
      >
        <TextSmall>Auto renewal</TextSmall>
        <div className="flex items-center gap-[10px]">
          <TextSmall className="text-grey">24 $ / Month</TextSmall>
          <ChevronRight />
        </div>
      </Link>
    </div>
  );
};

export default WalletBalanceCart;
