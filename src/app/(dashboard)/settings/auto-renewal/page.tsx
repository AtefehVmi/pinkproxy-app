import Card from "@/components/Card";
import Text from "@/components/Text";
import TotalOrders from "@/modules/AutoRenewal/TotalOrders";

const AutoRenewal = () => {
  return (
    <div className="grid grid-cols-2 lg:max-w-880 mx-auto gap-5">
      <TotalOrders />
      <Card className="flex flex-col gap-2">
        <p className="text-lg font-medium">About Auto Renewal</p>
        <Text>
          Auto renewal helps you keep an IP for a prolonged duration by
          extending the proxy on time.
        </Text>
      </Card>
    </div>
  );
};
export default AutoRenewal;
