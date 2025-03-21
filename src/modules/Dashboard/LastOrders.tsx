"use client";
import TextSmall from "@/components/TextSmall";
import { ProductIdEnum } from "@/constants/enums";
import { QUERY_KEYS } from "@/constants/keys";
import StatusText from "@/constants/status";
import { getOrders } from "@/services/user";
import FolderIcon from "public/icons/folder.svg";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

const productRoutes: Record<ProductIdEnum, string> = {
  [ProductIdEnum.RESIDENTIAL]: "/rotating-residential/overview",
  [ProductIdEnum.BUDGET_RESIDENTIAL]: "/budget-residential/overview",
  [ProductIdEnum.ROTATING_RESIDENTIAL]: "/rotating-residential/overview",
  [ProductIdEnum.DATACENTER]: "/datacenter-ipv4/overview",
  [ProductIdEnum.IPV6_DATACENTER]: "/datacenter-ipv6/overview",
  [ProductIdEnum.STATIC_RESIDENTIAL]: "/static-residential/overview",
  [ProductIdEnum.LTE_MOBILE]: "/lte/overview",
};

const LastOrders = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => getOrders(),
    select: (data) => data.toReversed(),
  });

  return (
    <div className="flex flex-col gap-3.5 overflow-auto items-stretch">
      <div className="flex flex-col gap-5 px-5 py-6 bg-white dark:bg-dark-300 min-w-[650px]">
        <h3 className="text-lg leading-none font-medium">Latest orders</h3>
        <div className="py-2 lg:py-0 grid grid-cols-12 text-sm leading-none font-medium text-grey dark:text-dark-700 gap-1.5">
          <p className="col-span-3">Proxy</p>
          <p className="col-span-3">Date</p>
          <p className="col-span-2 lg:col-span-3">Expire</p>
          <p className="col-span-2 lg:col-span-1">Amount</p>
          <p className="col-span-2 lg:col-span-2">Status</p>
        </div>
      </div>
      {!(data && data?.length) && (
        <div className="bg-white dark:bg-dark-300 py-20 flex flex-col gap-3 items-center justify-center">
          <div className="flex gap-2 items-center">
            <FolderIcon />
            <p className="dark:text-dark-800 font-medium">No data to display</p>
          </div>
          <p className="text-grey dark:text-dark-700">
            Looks like you dont have any orders yet!
          </p>
        </div>
      )}
      <div className="flex flex-col gap-3.5 min-w-[650px]">
        {data?.slice(0, 3).map((item, index) => (
          <Link
            href={productRoutes[item.product.id as ProductIdEnum] ?? "#"}
            key={index}
            className="bg-white dark:bg-dark-300 cursor-poin  ter p-5 lg:text-base flex flex-col"
          >
            <div key={index} className="grid grid-cols-12 gap-1.5">
              <TextSmall className="col-span-3" responsive>
                {item.product.name}
              </TextSmall>

              <TextSmall className="text-grey col-span-3" responsive>
                {new Date(+item.created).toDateString()}
              </TextSmall>
              <TextSmall
                className="text-primary col-span-2 lg:col-span-3"
                responsive
              >
                {item.status === 0
                  ? "Pending..."
                  : new Date(+item.expire).toDateString()}
              </TextSmall>
              <TextSmall className="col-span-2 lg:col-span-1" responsive>
                {item?.product?.amount ?? item.product?.plan?.quantity ?? 0}
              </TextSmall>
              <TextSmall
                className="text-primary col-span-2 lg:col-span-2"
                responsive
              >
                {StatusText[item.status]}
              </TextSmall>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LastOrders;
