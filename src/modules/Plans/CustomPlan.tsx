import Link from "next/link";
import Text from "@/components/Text";
import Custom from "public/icons/custom.svg";
import { UrlObject } from "url";
import cn from "@/utils/cn";

type PropsType = {
  url: string | UrlObject;
};

const CustomPlan = (props: PropsType) => {
  return (
    <div className="bg-white dark:bg-dark-300 flex flex-col p-6 gap-10">
      <div className="flex items-center gap-5">
        <Custom className="min-w-[60px] min-h-[60px]" />
        <div className="flex flex-col gap-2.5">
          <h4 className="text-xl leading-5 font-medium">Custom Plan</h4>
          <Text>
            If none of the above plans meet your needs, you can use our Custom
            Plan Configurator to select a personalized amount of GB.
          </Text>
        </div>
      </div>

      <Link
        href={props.url}
        className={cn(
          "bg-tertiary dark:bg-dark-600 hover:opacity-80",
          "rounded-md px-5 text-base text-center font-semibold py-2.5 text-black dark:text-dark-800"
        )}
      >
        Custom Plan
      </Link>
    </div>
  );
};
export default CustomPlan;
