import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import Pricing from "@/modules/Plans/Pricing";
import RotatingIcon from "public/icons/rotating-big.svg";
import { getRotatingResidentialPackages } from "@/services/Api";

export default async function RotatingResidential() {
  const packages = await getRotatingResidentialPackages();
  console.log(packages)
  return (
    <div className="flex flex-col gap-20">
      <div className="grid grid-cols-2 gap-5">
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
      <Pricing
        products={[
          {
            name: "Plan 1GB",
            desc: "Reliable for low-volume, limited data tasks.",
            price: 2.79,
            tag: "Most Popular",
            unit: "GB",
          },
          {
            name: "Plan 8GB",
            desc: "Reliable access for low-mid volume, limited data tasks",
            price: 2.79,
            tag: "Save 14%",
            unit: "GB",
          },
          {
            name: "Plan 25GB",
            desc: "Efficient scaling for moderate, mid-sized data operations",
            price: 2.65,
            tag: "Save 14%",
            unit: "GB",
          },
          {
            name: "Plan 100GB",
            desc: "Robust solution for intensive, high-volume data scaling",
            price: 2.37,
            tag: "Save 14%",
            unit: "GB",
          },
        ]}
      />

      <div className="grid grid-cols-2 gap-5">
        <EnterprisePlan />
        <CustomPlan />
      </div>
    </div>
  );
};