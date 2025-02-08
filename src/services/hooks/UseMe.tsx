"use client";
import { QUERY_KEYS } from "@/constants/keys";
import { useQuery } from "@tanstack/react-query";
import React, { useMemo } from "react";
import { getProfile } from "../user";
import Loader from "@/components/Loader";
import { User } from "../user/models";

const UseMe = (useProxy = true) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  const user: User = useMemo(() => {
    if (useProxy) {
      return new Proxy(data ?? {}, {
        get: (target: any, name: string) => {
          if (isLoading) return <Loader />;
          return target[name];
        },
      });
    }
    return data;
  }, [data, isLoading, useProxy]); // to prevent unncessary re-renders

  return { user, isLoading };
};

export default UseMe;
