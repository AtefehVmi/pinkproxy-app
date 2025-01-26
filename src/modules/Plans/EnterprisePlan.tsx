import Button from "@/components/Buuton";
import Text from "@/components/Text";
import Enterprise from "public/icons/enterprise (2).svg";

const EnterprisePlan = () => {
  return (
    <div className="bg-white flex flex-col p-6 gap-10">
      <div className="flex items-center gap-5">
        <Enterprise className="min-w-[60px] min-h-[60px]" />
        <div className="flex flex-col gap-[10px]">
          <h4 className="text-xl leading-5 font-medium">Enterprise Plan</h4>
          <Text>
            Your business, your rules. Get a tailored plan and unlock limitless
            growth.
          </Text>
        </div>
      </div>

      <Button variant="tertiary">Get custom solution</Button>
    </div>
  );
};
export default EnterprisePlan;
