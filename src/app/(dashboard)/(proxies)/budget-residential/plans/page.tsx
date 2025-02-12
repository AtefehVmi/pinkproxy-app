import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import RotatingIcon from "public/icons/rotating-big.svg";
import { ROUTES } from "@/constants/routes";
import { ProductIdEnum } from "@/constants/enums";
import { getBudgetResidentialPackages } from "@/services/residential";
import ResidentialPlans from "@/modules/Plans/ResidentialPlans";

export default async function BudgetResidential() {
  const packages = await getBudgetResidentialPackages();

  let items = [
    {
      amount: 0,
      desc: "Reliable for low-volume, limited data tasks.",
      price: 0,

      discount: 0,
      unit: "GB",
    },
    {
      amount: 0,

      desc: "Reliable access for low-mid volume, limited data tasks",
      price: 0,
      popluar: true,
      discount: 0,
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Efficient scaling for moderate, mid-sized data operations",
      price: 0,
      discount: 0,
      unit: "GB",
    },
    {
      amount: 0,
      desc: "Robust solution for intensive, high-volume data scaling",
      price: 0,
      discount: 0,
      unit: "GB",
    },
  ];

  if (packages?.length) {
    items = items.map((item, i) => ({
      ...item,
      amount: packages?.[i]?.amount ?? 0,
      price: packages?.[i]?.price ?? 0,
      discount: packages?.[i]?.discount ?? 0,
    }));
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <Description
          Icon={RotatingIcon}
          title={"Budget Residential pricing"}
          desc={
            "DigiProxy’s budget residential proxies make it easy to bypass geo-blocks, whether you’re viewing local news, checking regional search results, or scraping international data. You can handle large-scale tasks or browse multiple sites without hitting data limits. Enjoy smooth, unrestricted access to content worldwide."
          }
          href="https://digiproxy.cc/products/budget-residential-proxy"
        />
        <Features
          features={[
            "15M+ Residential Proxies",
            "City-level targeting",
            "Automatic Rotation",
            "Zero IP Blocks",
            "No Expiry Date",
            "24/7 Expert Support",
            "Sticky/Rotating Option",
            "Lightning-Fast Performance",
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
