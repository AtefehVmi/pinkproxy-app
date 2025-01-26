import Checkbox from "public/icons/checkbox-circle-fill.svg";

const features = [
  "Precise Geo-Targeting",
  "Multi-Protocol Compatibility",
  "Dynamic Proxy Rotation",
  "Unlimited Scalability",
  "24/7 Expert Support",
  "Lightning-Fast Performance",
  "24/7 support",
];

const Features = () => {
  return (
    <div className="flex bg-white flex-col justify-between p-6 w-full">
      <h3 className="text-lg leading-[18px] font-semibold">
        All plans include
      </h3>

      <div className="grid grid-cols-2 gap-x-[30px] gap-y-4">
        {features.map((item, index) => (
          <div className="flex gap-2 items-center" key={index}>
            <Checkbox />
            <p className="text-sm leading-[14px] font-medium">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Features;
