import Description from "@/modules/Plans/Description";
import Features from "@/modules/Plans/Features";
import Pricing from "@/modules/Plans/Pricing";

const RotatingResidential = () => {
  return (
    <div className="flex flex-col gap-20 p-[30px]">
      <div className="grid grid-cols-2 gap-5">
        <Description />
        <Features />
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
    </div>
  );
};
export default RotatingResidential;
