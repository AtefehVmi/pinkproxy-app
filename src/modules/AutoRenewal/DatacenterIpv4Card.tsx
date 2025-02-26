import Button from "@/components/Button";
import Card from "@/components/Card";
import Text from "@/components/Text";
import cn from "@/utils/cn";
import DatacenterIcon from "public/products/datacenter.svg";
import AddIcon from "public/icons/add-circle-line.svg";
import OrdersWithRenewalIpv4 from "./OrdersWithRenewalIpv4";

const DatacenterIpv4Card = ({ className }: { className?: string }) => {
  return (
    <Card className={cn(className)}>
      <div className="flex flex-col md:flex-row items-start justify-between">
        <div className="flex items-center gap-3.5 mb-3 md:mb-0">
          <DatacenterIcon width={46} height={46} />
          <div>
            <p className="text-lg leading-none font-medium">Datacenter IPv4</p>
            <p className="mt-2 text-sm leading-none text-grey dark:text-dark-700">
              Active IPS: 20
            </p>
          </div>
        </div>
        <Button variant="tertiary">Disable all</Button>
      </div>

      <div className="h-px w-full bg-borderColor dark:bg-dark-500 mt-7"></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-7">
        <div className="mb-3 md:mb-0">
          <p className="text-lg leading-none font-medium">
            Create auto renewal
          </p>
          <Text className="mt-2.5">
            Connect instantly to a vast array of proxy providers
          </Text>
        </div>
        <Button variant="tertiary" Icon={AddIcon}>
          Add new
        </Button>
      </div>

      <OrdersWithRenewalIpv4 className="mt-10" />
    </Card>
  );
};
export default DatacenterIpv4Card;
