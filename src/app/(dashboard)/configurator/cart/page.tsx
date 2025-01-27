import Button from "@/components/Button";
import Settings from "public/icons/settings-4-fill.svg";
import Balance from "public/icons/wallet-3-fill.svg";
import Crypto from "public/icons/crypto.svg";
import Text from "@/components/Text";
import Checkbox from "public/icons/checkbox-circle-fill.svg";
import TextSmall from "@/components/TextSmall";
import Link from "next/link";
import Chevron from "public/icons/chevron-right.svg";

const features = [
  "Precise Geo-Targeting",
  "Multi-Protocol Compatibility",
  "Dynamic Proxy Rotation",
  "Unlimited Scalability",
  "24/7 Expert Support",
  "Lightning-Fast Performance",
  "24/7 support",
];

const Cart = () => {
  return (
    <div className="flex">
      <Link
        href={"/rotating-residential/overview/buy-more"}
        className="rotate-180 h-fit w-fit hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
      >
        <Chevron />
      </Link>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-10 p-6 bg-white">
              <div className="flex flex-col gap-[10px]">
                <div className="flex gap-[10px] items-center">
                  <Settings />
                  <h3 className="text-xl leading-5 font-semibold">
                    Complete order
                  </h3>
                </div>

                <p className="text-sm leading-[14px] font-medium text-grey">
                  Choose a convenient payment method and make the payment{" "}
                </p>
              </div>

              <div className="flex gap-[10px] min-w-full">
                <Button
                  className="!px-[18px] !py-[14px] w-1/2"
                  variant="secondary"
                  Icon={Balance}
                >
                  Balance
                </Button>
                <Button
                  className="!px-[18px] !py-[14px] w-1/2"
                  variant="ghost"
                  Icon={Crypto}
                >
                  Crypto
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white p-[30px] flex flex-col gap-[36px]">
                <div className="flex flex-col gap-5">
                  <h4 className="text-lg leading-[18px] font-medium">
                    Rotating Residential
                  </h4>
                  <div className="flex items-end">
                    <p className="text-[28px] leading-7 font-medium">$2.79</p>
                    <p className="text-lg leading-[18px] font-medium text-grey">
                      /GB
                    </p>
                  </div>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    $200.20 per 50 GB
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <Text>
                    Reliable access for low-mid volume, limited data tasks
                  </Text>

                  <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey text-center">
                    Save: 20% ($10)
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 gap-[14px] flex flex-col">
                {features.map((item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="bg-white min-h-full p-6 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[30px]">
                <h4 className="text-lg font-semibold leading-[18px]">
                  Order summary
                </h4>

                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <TextSmall>Product</TextSmall>
                    <TextSmall className="text-grey">
                      Rotating Residential
                    </TextSmall>
                  </div>

                  <div className="flex items-center justify-between">
                    <TextSmall>Amount</TextSmall>
                    <TextSmall className="text-grey">50 GB</TextSmall>
                  </div>

                  <div className="flex items-center justify-between">
                    <TextSmall>Price</TextSmall>
                    <TextSmall className="text-grey">20 $</TextSmall>
                  </div>
                </div>
              </div>

              <div className="h-[1px] w-full bg-borderColor"></div>

              <div className="flex flex-col gap-5">
                <input
                  type="text"
                  placeholder="Promocode"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4"
                />

                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <TextSmall>Discount</TextSmall>
                    <TextSmall className="text-grey">-5$ (20%)</TextSmall>
                  </div>

                  <div className="flex items-center justify-between">
                    <TextSmall>Amount</TextSmall>
                    <TextSmall className="text-grey">10$ (3%)</TextSmall>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex items-end justify-between">
                <TextSmall className="text-grey">Final price</TextSmall>
                <p className="text-[28px] leading-7 font-medium">$200.79</p>
              </div>

              <Button variant="secondary">Purchase</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;
