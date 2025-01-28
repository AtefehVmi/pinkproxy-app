import Text from "@/components/Text";
import Rotating from "public/icons/rotating-bg.svg";
import Checkbox from "public/icons/checkbox-circle-fill.svg";
import Button from "@/components/Button";
import Chevron from "public/icons/chevron-right.svg";
import Link from "next/link";
import Slider from "@/components/Slider";

const features = [
  "Precise Geo-Targeting",
  "Multi-Protocol Compatibility",
  "Dynamic Proxy Rotation",
  "Unlimited Scalability",
  "24/7 Expert Support",
  "Lightning-Fast Performance",
  "24/7 support",
];

const BuyMore = () => {
  return (
    <div className="flex items-start justify-center">
      <Link
        href={""}
        className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
      >
        <Chevron />
      </Link>
      <div className="flex flex-col gap-10 max-w-[620px]">
        <div className="bg-white min-w-[620px] p-[30px]">
          <div className="flex gap-[14px] items-center">
            <Rotating />
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-lg leading-[18px]">24h LTE</h3>
              <p className="text-sm leading-[14px] text-grey">
                Creating new order
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-grow flex-col gap-2">
            <p className="text-sm leading-[14px] font-medium text-grey">
              When to add
            </p>

            <div className="relative">
              <input
                type="text"
                placeholder="Enter value"
                className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
              />
              <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                GB
              </span>
            </div>

            <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
              <Slider />

              <div className="flex w-full items-center justify-between">
                <p className="text-sm leading-[14px] font-medium text-primary">
                  1 GB
                </p>

                <p className="text-sm leading-[14px] font-medium text-primary">
                  100 GB
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-[620px] grid grid-cols-2 gap-5">
          <div className="bg-white p-[30px] flex flex-col gap-[36px]">
            <div className="flex flex-col gap-5">
              <h4 className="text-lg leading-[18px] font-medium">
                Custom plan details
              </h4>
              <div className="flex items-end">
                <p className="text-[28px] leading-7 font-medium">$2.79</p>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  /GB
                </p>
              </div>
              <p className="text-lg leading-[18px] font-medium text-grey">
                $200.20 per 50 GB
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <Text>
                Reliable access for low-mid volume, limited data tasks
              </Text>

              <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                Save: 20% ($10)
              </div>
            </div>
          </div>

          <div className="bg-white p-5 gap-[14px] flex flex-col">
            {features.map((item, index) => (
              <div className="flex items-center gap-2" key={index}>
                <Checkbox />
                <p className="text-sm leading-[14px] font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Link href={"/configurator/cart"} className="w-full">
          <Button variant="secondary" className="min-w-full">
            Continue
          </Button>
        </Link>
      </div>
    </div>
  );
};
export default BuyMore;
