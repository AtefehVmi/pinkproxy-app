import Link from "next/link";
import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import RotatingIcon from "public/icons/rotating-big.svg";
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
      desc: "Efficient scaling for moderate, mid-sized data operations",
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
    const data = servers?.find(item => item.id === ProductIdEnum.STATIC_RESIDENTIAL);
    if (data?.plans) {
      items = items.map((item, i) => ({
        ...item,
        id: data.plans?.[i]?.id,
        name: `Plan ${data.plans?.[i]?.name ?? 0}`,
        price: data.plans?.[i]?.price.final ?? 0,
      }))
    }
  }

  return (
    <div className="flex flex-col gap-20">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <Description
          Icon={RotatingIcon}
          title={"Rotating Residential pricing"}
          desc={
            "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability."
          }
        />
        <Features
          features={[
            "Precise Geo-Targeting",
            "Multi-Protocol Compatibility",
            "Dynamic Proxy Rotation",
            "Unlimited Scalability",
            "24/7 Expert Support",
            "Lightning-Fast Performance",
            "24/7 support",
          ]}
        />
      </div>


      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items?.map((item, i) => (
          <li
            className="flex bg-white flex-col gap-[30px] p-6 justify-between"
            key={`rotating-residential-plan-${i}`}
          >
            <div className="flex flex-col gap-5 items-start">
              <div
                className={cn(
                  `py-2 px-[10px] rounded-[6px] text-white text-sm leading-[14px] font-semibold`,
                  i === 0 ? "bg-black" : "bg-primary"
                )}
              >
                {item.tag}
              </div>

              <div className="flex flex-col gap-[10px]">
                <p className="text-xl leading-5 font-semibold">
                  {item.name}
                </p>
                <p className="text-sm leading-[19.6px] text-grey whitespace-pre-line">
                  {item.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[30px]">
              <div className="flex items-end">
                <p className="text-black text-end text-[28px] leading-[28px] font-medium">
                  ${item.price}
                </p>
                <p className="font-semibold pl-1 text-end text-grey text-lg leading-[18px]">
                  /{item.unit}
                </p>
              </div>

              <Link
                href={{
                  pathname: ROUTES.STATIC_RESIDENTIAL_CONFIGURATOR,
                  query: {
                    productId: ProductIdEnum.STATIC_RESIDENTIAL,
                    planId: item.id,
                    quantity: 1
                  }
                }}
                className="rounded-[6px] px-5 text-base text-center font-semibold bg-tertiary py-2.5 text-black hover:bg-tertiary/80" >
                Buy now
              </Link>


            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <EnterprisePlan />
        <CustomPlan />
      </div>
    </div>
  );
};