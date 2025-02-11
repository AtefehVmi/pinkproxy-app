"use client";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import StatusText from "@/constants/status";
import { getOrders } from "@/services/user";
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
        <div className="w-full overflow-x-auto sm:overflow-visible">
          <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey min-w-[600px]">
            <p className="col-span-3">Proxy</p>
            <p className="col-span-3">Date</p>
            <p className="col-span-3">Expire</p>
            <p className="col-span-2">Amount</p>
            <p className="col-span-1">Status</p>
          </div>
        </div>
      </div>
      <div className="w-full overflow-x-auto sm:overflow-visible">
        <div className="flex flex-col gap-3.5">
          {data?.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className="bg-white p-5 lg:text-base flex flex-col"
            >
              <div key={index} className="grid grid-cols-12 min-w-[600px]">
                <TextSmall className="col-span-3">
                  {item.product.name}
                </TextSmall>

                <TextSmall className="text-grey col-span-3">
                  {new Date(+item.created).toDateString()}
                </TextSmall>
                <TextSmall className="text-primary col-span-3">
                  {item.status === 0
                    ? "Pending..."
                    : new Date(+item.expire).toDateString()}
                </TextSmall>
                <TextSmall className="col-span-2">
                  {item.product.amount ?? item.product.plan.quantity}
                </TextSmall>
                <TextSmall className="text-primary">
                  {StatusText[item.status]}
                </TextSmall>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LastOrders;
