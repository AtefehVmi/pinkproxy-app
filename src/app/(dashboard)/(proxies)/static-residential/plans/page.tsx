import Button from "@/components/Button";
import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import StaticResiIcon from "public/products/static_resi.svg";
import { getProxiesData } from "@/services/Api";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import cn from "@/utils/cn";

export default async function StaticResidential() {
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
      (item) => item.id === ProductIdEnum.STATIC_RESIDENTIAL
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
          Icon={StaticResiIcon}
          title={"Static Residential pricing"}
          desc={
            "With static residential proxies, you get the same IP address throughout your session, which is essential for tasks like account management, ad fraud detection, and location-based research. This consistency helps avoid detection from websites and allows your activities to appear natural."
          }
          href="https://digiproxy.cc/products/static-residential-proxy"
        />
        <Features
          features={[
            "99% Uptime",
            "Premium ISP Providers",
            "Not Shared",
            "SOCKS5/HTTPS Supported",
            "Lightning-Fast Performance",
            "24/7 Expert Support",
            "Precise Geo-Targeting",
            "Unlimited Bandwith",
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
                <p className="text-black dark:text-dark-800 text-end text-[28px] leading-[28px] font-medium">
                  ${item.price}
                </p>
                <p className="font-semibold pl-1 text-end text-grey text-lg leading-[18px]">
                  /{item.unit}
                </p>
              </div>

              <Button
                href={{
                  pathname: ROUTES.STATIC_RESIDENTIAL_CONFIGURATOR,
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
            pathname: ROUTES.STATIC_RESIDENTIAL_CONFIGURATOR,
            query: {
              planId: items[0].id,
            },
          }}
        />
      </div>
    </div>
  );
}
