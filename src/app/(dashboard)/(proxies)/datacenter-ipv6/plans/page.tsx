import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import Pricing from "@/modules/Plans/Pricing";
import DatacenterIcon from "public/icons/datacenter (2).svg";

const DatacenterIPV6 = () => {
  return (
    <div className="flex flex-col gap-20">
      <div className="grid grid-cols-2 gap-5">
        <Description
          Icon={DatacenterIcon}
          title={"Datacenter IPv6 pricing"}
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
            name: "Plan 1 Month",
            desc: "Reliable for low-volume, limited data tasks.",
            price: 5.0,
            tag: "Most Popular",
            unit: "PCS",
          },
          {
            name: "Plan 2 Month",
            desc: "Reliable access for low-mid volume, limited data tasks",
            price: 10.0,
            tag: "Save 14%",
            unit: "PCS",
          },
          {
            name: "Plan 3 Month",
            desc: "Efficient scaling for moderate, mid-sized data operations",
            price: 15.0,
            tag: "Save 14%",
            unit: "PCS",
          },
          {
            name: "Plan 6 Month",
            desc: "Reliable access for low-mid volume, limited data tasks",
            price: 30,
            tag: "Save 14%",
            unit: "PCS",
          },
          {
            name: "Plan 9 Month",
            desc: "Reliable access for low-mid volume, limited data tasks",
            price: 45,
            tag: "Save 14%",
            unit: "PCS",
          },
          {
            name: "Plan 12 Month",
            desc: "Efficient scaling for moderate, mid-sized data operations",
            price: 60,
            tag: "Save 14%",
            unit: "PCS",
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
export default DatacenterIPV6;
