import Link from "next/link";
import Text from "@/components/Text";
import Enterprise from "public/icons/enterprise (2).svg";
import { ROUTES } from "@/constants/routes";
import cn from "@/utils/cn";

const EnterprisePlan = () => {
  return (
    <div className="bg-white dark:bg-dark-300 flex flex-col p-6 gap-10">
      <div className="flex items-center gap-5">
        <Enterprise className="min-w-[60px] min-h-[60px]" />
        <div className="flex flex-col gap-[10px]">
          <h4 className="text-xl dark:text-dark-800 leading-5 font-medium">
            Enterprise Plan
          </h4>
          <Text>
            If you are interested in reselling Digiproxy Proxies, please reach
            out to us for information regarding reseller pricing. We anticipate
            the opportunity to collaborate with you.
          </Text>
        </div>
      </div>

      <Link
        href={ROUTES.TELEGRAM}
        target="_blank"
        className={cn(
          "bg-tertiary dark:bg-dark-600 hover:opacity-80",
          "rounded-md px-5 text-base text-center font-semibold py-2.5 text-black dark:text-dark-800"
        )}
      >
        Contact Support
      </Link>
    </div>
  );
};
export default EnterprisePlan;
