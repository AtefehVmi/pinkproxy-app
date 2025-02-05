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
import cn from "@/utils/cn";
import { getBudgetResidentialPackages } from "@/services/residential";
import ResidentialPlans from "@/modules/Plans/ResidentialPlans";

export default async function BudgetResidential() {
  const packages = await getBudgetResidentialPackages();

  let items = [
    {
      amount: 0,
      amount: 0,
      desc: "Reliable for low-volume, limited data tasks.",
      price: 0,
      price: 0,
      tag: "Most Popular",
      unit: "GB",
      unit: "GB",
    },
    {
      amount: 0,
      amount: 0,
      desc: "Reliable access for low-mid volume, limited data tasks",
      price: 0,
      price: 0,
      tag: "Save 14%",
      unit: "GB",
      unit: "GB",
    },
    {
      amount: 0,
      amount: 0,
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: 0,
      price: 0,
      tag: "Save 14%",
      unit: "GB",
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Robust solution for intensive, high-volume data scaling",
      price: 0,
      amount: 0,
      desc: "Robust solution for intensive, high-volume data scaling",
      price: 0,
      tag: "Save 14%",
      unit: "GB",
      unit: "GB",
    },
  ];

  if (packages?.length) {
    items = items.map((item, i) => ({
      ...item,
      amount: packages?.[i]?.amount ?? 0,
      price: packages?.[i]?.price ?? 0,
    }));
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

      <ResidentialPlans
        plans={items}
        productID={ProductIdEnum.BUDGET_RESIDENTIAL}
      />

      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <EnterprisePlan />
        <CustomPlan url={ROUTES.BUDGET_RESIDENTIAL_CONFIGURATOR} />
      </div>
    </div>
  );
}
