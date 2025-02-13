import Button from "@/components/Button";
import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import DatacenterIcon from "public/products/datacenter.svg";
import { getProxiesData } from "@/services/Api";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import cn from "@/utils/cn";

export default async function DatacenterIPV6() {
  const servers = await getProxiesData();

  let items = [
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Reliable for low-volume, limited data tasks.",
      price: "0",
      tag: "Started Plan",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Reliable access for low-mid volume, limited data tasks",
      price: "0",
      tag: "Started Plan",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: "0",
      popular: true,
      tag: "Most Popular",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Reliable access for low-mid volume, limited data tasks",
      price: "0",
      tag: "Save 14%",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Reliable access for low-mid volume, limited data tasks",
      price: "0",
      tag: "Save 14%",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: "0",
      tag: "Save 14%",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: "0",
      tag: "Save 14%",
      unit: "PCS",
    },
    {
      id: "",
      name: "Plan 0 Month",
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: "0",
      tag: "Save 14%",
      unit: "PCS",
    },
  ];

  if (servers?.length) {
    const data = servers?.find(
      (item) => item.id === ProductIdEnum.IPV6_DATACENTER
    );
    if (data?.plans) {
      items = items.map((item, i) => ({
        ...item,
        id: data.plans?.[i]?.id,
        name: `Plan ${data.plans?.[i]?.name ?? 0}`,
        price: data.plans?.[i]?.price.final ?? 0,
      }));
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <Description
          Icon={DatacenterIcon}
          title={"Datacenter IPv6 Pricing"}
          desc={
            "Our proxies are specifically optimized for high-volume data scraping, web crawling, and automation. By using a large pool of IPv6 addresses, DigiProxy minimizes the likelihood of IP bans, ensuring that your bulk tasks proceed smoothly and efficiently. This makes them a perfect choice for those needing IPv6 proxies for bulk tasks, such as collecting massive datasets from a variety of online sources."
          }
          href="https://digiproxy.cc/products/datacenter-ipv6-proxy"
        />
        <Features
          features={[
            "20M+ Datacenter Proxies",
            "99% Uptime",
            "SOCKS5/HTTPS Supported",
            "24/7 Expert Support",
            "Up to 1Gbps",
            "Unlimited Bandwith",
            "Dedicated",
            "Lightning-Fast Performance",
          ]}
        />
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items?.map((item, i) => (
          <li
            className="flex bg-white dark:bg-dark-300 flex-col gap-[30px] p-6 justify-between"
            key={`rotating-residential-plan-${i}`}
          >
            <div className="flex flex-col gap-5 items-start">
              <div
                className={cn(
                  `py-2 px-[10px] rounded-[6px] text-white text-sm leading-[14px] font-semibold`,
                  item.popular
                    ? "bg-black dark:bg-dark-800 dark:text-black"
                    : "bg-primary"
                )}
              >
                {item.tag}
              </div>

              <div className="flex flex-col gap-[10px]">
                <p className="text-xl leading-5 font-semibold">{item.name}</p>
                <p className="text-sm leading-[19.6px] text-grey whitespace-pre-line">
                  {item.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[30px]">
              <div className="flex items-end">
                <p className="text-black dark:text-white text-end text-[28px] leading-[28px] font-medium">
                  ${item.price}
                </p>
                <p className="font-semibold pl-1 text-end text-grey text-lg leading-[18px]">
                  /{item.unit}
                </p>
              </div>

              <Button
                href={{
                  pathname: ROUTES.IPV6_DATACENTER_CONFIGURATOR,
                  query: {
                    planId: item.id,
                  },
                }}
                variant="tertiary"
                className="w-full"
              >
                Buy now
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <EnterprisePlan />
        <CustomPlan
          url={{
            pathname: ROUTES.IPV6_DATACENTER_CONFIGURATOR,
            query: {
              planId: items[0].id,
            },
          }}
        />
      </div>
    </div>
  );
}
