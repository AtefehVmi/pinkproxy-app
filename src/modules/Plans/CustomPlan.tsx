import Link from "next/link";
import Text from "@/components/Text";
import Custom from "public/icons/custom.svg";
import { UrlObject } from "url";

type PropsType = {
  url: string | UrlObject;
}

const CustomPlan = (props: PropsType) => {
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

      <Link
        href={props.url}
        className="rounded-[6px] px-5 text-base text-center font-semibold bg-tertiary py-2.5 text-black hover:bg-tertiary/80" >
        Open configurator
      </Link>
    </div>
  );
};
export default CustomPlan;
