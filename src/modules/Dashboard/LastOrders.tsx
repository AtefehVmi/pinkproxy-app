"use client";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import StatusText from "@/constants/status";
import { getOrders } from "@/services/user";
import getDuration from "@/utils/getDuration";
import { useQuery } from "@tanstack/react-query";

const LastOrders = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => getOrders(),
    select: (data) => data.toReversed(),
  });

  return (
    <div className="flex flex-col gap-3.5 w-fit sm:w-full">
      <div className="flex flex-col gap-5 px-5 py-6 bg-white">
        <h3 className="text-lg leading-none font-medium">Latest orders</h3>
        <div className="grid grid-cols-12 text-sm leading-none font-medium text-grey">
          <p className="col-span-3">Proxy</p>
          <p className="col-span-3">Date</p>
          <p className="col-span-3">Duration</p>
          <p className="col-span-2">Amount</p>
          <p className="col-span-1">Status</p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {data?.slice(0, 3).map((item, index) => (
          <div key={index} className="bg-white p-5 grid grid-cols-12">
            <TextSmall className="col-span-3">{item.product.name}</TextSmall>

            <TextSmall className="text-grey col-span-3">
              {new Date(+item.created).toLocaleString()}
            </TextSmall>
            <TextSmall className="text-primary col-span-3">
              {getDuration(item.created, item.expire)}
            </TextSmall>
            <TextSmall className="col-span-2">
              {item.product.amount ?? item.product.plan.quantity}
            </TextSmall>
            <TextSmall className="text-primary">
              {StatusText[item.status]}
            </TextSmall>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LastOrders;
