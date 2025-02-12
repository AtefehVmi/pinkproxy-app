import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import RotatingIcon from "public/icons/rotating-big.svg";
import { getRotatingResidentialPackages } from "@/services/Api";
import { ROUTES } from "@/constants/routes";
import { ProductIdEnum } from "@/constants/enums";
import ResidentialPlans from "@/modules/Plans/ResidentialPlans";

export default async function RotatingResidential() {
  const packages = await getRotatingResidentialPackages();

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
      popular: true,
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
          title={"Premium Residential pricing"}
          desc={
            "DigiProxy’s rotating residential proxies offer real ISP-assigned IPs, helping you avoid bans, CAPTCHAs, and geo-blocks while staying completely anonymous. Designed for large-scale scraping, they deliver fast, reliable connections to extract data efficiently."
          }
          href="https://digiproxy.cc/products/rotating-residential-proxy"
        />
        <Features
          features={[
            "85M+ Residential Proxies",
            "SOCKS5/HTTPS",
            "Automatic Rotation",
            "Precise Geo-Targeting",
            "Zero IP Blocks",
            "120 Days Expiry",
            "24/7 Expert Support",
            "Sticky/Rotating Option",
          ]}
        />
      </div>

      <ResidentialPlans
        plans={items}
        productID={ProductIdEnum.ROTATING_RESIDENTIAL}
      />

      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <EnterprisePlan />
        <CustomPlan url={ROUTES.ROTATING_RESIDENTIAL_CONFIGURATOR} />
      </div>
    </div>
  );
}
