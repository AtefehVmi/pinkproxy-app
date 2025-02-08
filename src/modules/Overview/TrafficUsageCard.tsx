import Button from "@/components/Button";
import TextSmall from "@/components/TextSmall";
import Link from "next/link";
import ChevronRightIcon from "public/icons/chevron-right.svg";

const TrafficUsageCard = () => {
  return (
    <div className="bg-white h-full p-6 flex flex-col justify-between">
      <div>
        <div className="flex gap-10">
          <div>
            <h3 className="text-lg leading-[18px] font-medium">
              Traffic usage
            </h3>
            <p className="text-[28px] leading-7 font-medium mt-[22px]">
              200.4 GB
            </p>
          </div>
          <div className="w-px bg-borderColor"></div>
          <div>
            <h3 className="text-lg leading-[18px] font-medium">Active IPS</h3>
            <p className="text-[28px] leading-7 font-medium mt-[22px]">20</p>
          </div>
        </div>

        <div className="bg-active p-3.5 mt-[30px] flex justify-between items-center">
          <TextSmall>Auto renewal</TextSmall>
          <div className="flex gap-[10px]">
            <TextSmall className="text-grey">24 $ / Month</TextSmall>
            <ChevronRightIcon />
          </div>
        </div>
      </div>
      <Link href={"./plans"} className="w-full">
        <Button variant="tertiary" className="w-full">
          Buy more
        </Button>
      </Link>
    </div>
  );
};
export default TrafficUsageCard;
