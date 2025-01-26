import Button from "@/components/Button";
import Text from "@/components/Text";
import Custom from "public/icons/custom.svg";

const CustomPlan = () => {
  return (
    <div className="bg-white flex flex-col p-6 gap-10">
      <div className="flex items-center gap-5">
        <Custom className="min-w-[60px] min-h-[60px]" />
        <div className="flex flex-col gap-[10px]">
          <h4 className="text-xl leading-5 font-medium">Custom Plan</h4>
          <Text>
            Your business, your rules. Get a tailored plan and unlock limitless
            growth.
          </Text>
        </div>
      </div>

      <Button variant="tertiary">Open configurator</Button>
    </div>
  );
};
export default CustomPlan;
