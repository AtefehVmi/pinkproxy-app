"use client";
import React from "react";
import Wallet from "public/icons/wallet-3-fill.svg";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProfile } from "@/services/user";
import Loader from "@/components/Loader";

const UserBalance = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  return (
    <div className="flex items-center">
      <Wallet className="text-white" />
      <p className="leading-4 text-base text-white font-medium ml-1.5 md:ml-2.5">
        {isLoading ? <Loader /> : `$${data?.balance}`}
      </p>
    </div>
  );
};

export default UserBalance;
