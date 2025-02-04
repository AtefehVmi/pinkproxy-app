import Button from "@/components/Button";
import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import RotatingIcon from "public/icons/rotating-big.svg";
import { getRotatingResidentialPackages } from "@/services/Api";
import { ROUTES } from "@/constants/routes";
import cn from "@/utils/cn";
import { ProductIdEnum } from "@/constants/enums";

export default async function RotatingResidential() {
  const packages = await getRotatingResidentialPackages();

  let items = [
    {
      amount: 0,
      desc: "Reliable for low-volume, limited data tasks.",
      price: 0,
      tag: "Most Popular",
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Reliable access for low-mid volume, limited data tasks",
      price: 0,
      tag: "Save 14%",
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: 0,
      tag: "Save 14%",
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Robust solution for intensive, high-volume data scaling",
      price: 0,
      tag: "Save 14%",
      unit: "GB",
    },
  ];


  if (packages?.length) {
    items = items.map((item, i) => ({
      ...item,
      amount: packages?.[i]?.amount ?? 0,
      price: packages?.[i]?.price ?? 0,
    }))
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


      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                  {`Plan ${item.amount}GB`}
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

              <Button
                href={{
                  pathname: ROUTES.CART,
                  query: {
                    productAmount: item.amount,
                    productId: ProductIdEnum.ROTATING_RESIDENTIAL
                  }
                }}
                variant="tertiary"
                className="w-full">
                Buy now
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <EnterprisePlan />
        <CustomPlan url={ROUTES.ROTATING_RESIDENTIAL_CONFIGURATOR} />
      </div>
    </div>
  );
};