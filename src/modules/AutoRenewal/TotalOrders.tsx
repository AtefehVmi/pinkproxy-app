"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Loader from "@/components/Loader";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { disableAll } from "@/services/autoRenewal";
import { getOrders } from "@/services/user";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

const TotalOrders = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.ORDERS_RENEWAL,
    queryFn: () => getOrders(true, 50, 0),
  });

  const activeRenew = data?.reduce((acc, curr) => {
    if (curr.isAutorenewEnabled) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const { fetch: disableAllFetch, loading } = useFetch(disableAll, false, {
    toastOnError: true,
  });

  const handleDisableAll = () => {
    disableAllFetch().then(() => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.ORDERS_RENEWAL,
      });
    });
  };

  return (
    <Card className="flex">
      <div className="grow">
        <p className="text-lg font-medium">Auto Renewal</p>
        <p>{isLoading ? <Loader /> : activeRenew} Active Orders</p>
      </div>
      <div>
        <Button onClick={handleDisableAll} loading={loading}>
          Disable All
        </Button>
      </div>
    </Card>
  );
};

export default TotalOrders;
