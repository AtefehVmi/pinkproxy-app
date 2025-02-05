import TextSmall from "@/components/TextSmall";

const ordersHistory = [
  {
    proxy: "Rotating Residential",
    date: "22:20 10.08.24",
    period: "1 Month",
    amount: 12.4,
    status: "active",
  },
  {
    proxy: "Rotating Residential",
    date: "22:20 10.08.24",
    period: "1 Month",
    amount: 12.4,
    status: "active",
  },
  {
    proxy: "Rotating Residential",
    date: "22:20 10.08.24",
    period: "1 Month",
    amount: 12.4,
    status: "active",
  },
];

const LastOrders = () => {
  return (
    <div className="flex flex-col gap-[14px] w-fit sm:w-full">
      <div className="flex flex-col gap-5 px-5 py-6 bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Last orders</h3>

        <div className="flex justify-between">
          <div className="flex items-center gap-[157px]">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Proxy
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">Date</p>
          </div>
          <div className="flex items-center gap-[65px]">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Period
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Status
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[14px]">
        {ordersHistory.map((item, index) => (
          <div key={index} className="bg-white p-5 flex justify-between">
            <TextSmall>{item.proxy}</TextSmall>

            <TextSmall className="text-grey">{item.date}</TextSmall>
            <TextSmall className="text-primary">{item.period}</TextSmall>
            <TextSmall>{item.amount}GB</TextSmall>
            <TextSmall className="text-primary">{item.status}</TextSmall>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LastOrders;
