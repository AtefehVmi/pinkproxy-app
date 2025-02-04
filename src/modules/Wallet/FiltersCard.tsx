import Button from "@/components/Button";
import TextSmall from "@/components/TextSmall";
import ChevronDown from "public/icons/chevron-down.svg";

const FiltersCard = () => {
  return (
    <div className="bg-white p-6 h-fit flex flex-col gap-[30px]">
      <div className="flex flex-col gap-5">
        <p className="text-lg leading-[18px] font-medium">Filters</p>
        <div className="flex flex-col">
          <div className="py-[14px] flex items-center justify-between">
            <TextSmall className="text-grey">Time period</TextSmall>
            <ChevronDown />
          </div>

          <div className="py-[14px] flex items-center justify-between">
            <TextSmall className="text-grey">Transaction type</TextSmall>
            <ChevronDown />
          </div>

          <div className="py-[14px] flex items-center justify-between">
            <TextSmall className="text-grey">Status</TextSmall>
            <ChevronDown />
          </div>
        </div>

        <div className="flex flex-col gap-[10px]">
          <Button variant="tertiary">Apply filters</Button>
          <Button variant="tertiary">Clear all</Button>
        </div>
      </div>
    </div>
  );
};
export default FiltersCard;
