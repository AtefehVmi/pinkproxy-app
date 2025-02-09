"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useFetch from "@/hooks/useFetch";
import Button from "@/components/Button";
import Text from "@/components/Text";
import Loader from "@/components/Loader";
import InputText from "@/components/InputText";
import TabMenu from "@/components/TabMenu";
import TextSmall from "@/components/TextSmall";
import Settings from "public/icons/settings-4-fill.svg";
import BalanceIcon from "public/icons/wallet-3-fill.svg";
import CryptoIcon from "public/icons/crypto.svg";
import CheckboxIcon from "public/icons/checkbox-circle-fill.svg";
import Chevron from "public/icons/chevron-right.svg";
import { useDebounce } from "use-debounce";
import {
  estimatePrice as estimatePriceAPI,
  purchase as purchaseAPI,
} from "@/services/Api";
import { ProductIdEnum } from "@/constants/enums";
import { toast } from "react-toastify";
import { ROUTES } from "@/constants/routes";

const features = [
  "Precise Geo-Targeting",
  "Multi-Protocol Compatibility",
  "Dynamic Proxy Rotation",
  "Unlimited Scalability",
  "24/7 Expert Support",
  "Lightning-Fast Performance",
  "24/7 support",
];

const paymentOptions: Option<string>[] = [
  {
    label: "Balance",
    value: "balance",
    icon: <BalanceIcon />,
  },
  {
    label: "Crypto",
    value: "crypto",
    icon: <CryptoIcon />,
  },
];

const Cart = () => {
  const router = useRouter();
  const [promocode, setPromocode] = useState("");
  const [debouncedPromoCode] = useDebounce(promocode, 500);

  const [paymentMethod, setPaymentMethod] = useState(paymentOptions[0].value);

  //------------------------------------------------------------------------------

  const searchparams = useSearchParams();
  let productId: number = 0;
  if (searchparams.has("productId")) {
    productId = parseInt(searchparams.get("productId")!);
  }
  const productAmount =
    searchparams.has("productAmount") &&
    parseInt(searchparams.get("productAmount")!);

  const product = productId
    ? {
        id: productId,
        amount: productAmount || 1,
      }
    : undefined;

  const planId = searchparams.get("planId");
  const protocol = searchparams.get("protocol");
  const quantity =
    searchparams.has("quantity") && parseInt(searchparams.get("quantity")!);
  const location =
    searchparams.has("location") && parseInt(searchparams.get("location")!);

  const plan = planId
    ? {
        id: planId,
        quantity: quantity || 1,
        location: location || undefined,
        ...(protocol !== null && { port: protocol }),
      }
    : undefined;

  //-------------------------------------------------------------------------------

  const {
    data: estimatePrice,
    loading: estimateLoading,
    fetch: fetchEstimate,
  } = useFetch(estimatePriceAPI, false, { toastOnError: true });

  useEffect(() => {
    fetchEstimate({
      plan,
      product,
      promocode: debouncedPromoCode,
    });
  }, [debouncedPromoCode]);

  //-------------------------------------------------------------------------------

  const { loading: purchaseLoading, fetch: purchase } = useFetch(
    purchaseAPI,
    false,
    { toastOnError: true }
  );

  const handlePurchase = () => {
    purchase({
      plan,
      product,
      promocode: debouncedPromoCode,
      method: paymentMethod,
    }).then((res) => {
      if (res?.error) {
        toast.error(res.message);
      } else {
        toast.success(res.message);
        router.replace(ROUTES.DASHBOARD);
      }
    });
  };

  //-------------------------------------------------------------------------------

  const discount = (estimatePrice?.final ?? 0) - (estimatePrice?.original ?? 0);

  let productName = "";

  switch (productId) {
    case ProductIdEnum.ROTATING_RESIDENTIAL:
      productName = "Rotating Residential";
      break;
    case ProductIdEnum.BUDGET_RESIDENTIAL:
      productName = "Budget Residential";
      break;
    case ProductIdEnum.STATIC_RESIDENTIAL:
      productName = "Static Residential";
      break;
    case ProductIdEnum.DATACENTER:
      productName = "IPv4 Datacenter";
      break;
    case ProductIdEnum.IPV6_DATACENTER:
      productName = "IPv6 Datacenter";
      break;
    case ProductIdEnum.LTE_MOBILE:
      productName = "LTE Mobile";
      break;
    default:
      break;
  }

  return (
    <div className="flex justify-center items-stretch">
      <Button
        onClick={() => router.back()}
        className="hidden md:inline-block rotate-180 h-fit w-fit hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
      >
        <Chevron />
      </Button>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-3 lg:col-span-2">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-10 p-6 bg-white">
              <div className="flex flex-col gap-[10px]">
                <div className="flex gap-[10px] items-center">
                  <Settings />
                  <h3 className="text-xl leading-5 font-semibold">
                    Complete order
                  </h3>
                </div>

                <p className="text-sm font-medium text-grey">
                  Choose a convenient payment method and make the payment{" "}
                </p>
              </div>

              <TabMenu
                fullWidth
                colorVariant="primary"
                variant="fill"
                value={paymentMethod}
                onChange={({ value }) => setPaymentMethod(value)}
                options={paymentOptions}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white p-[30px] flex flex-col gap-[36px]">
                <div className="flex flex-col gap-5">
                  <h4 className="text-lg leading-[18px] font-medium">
                    {productName}
                  </h4>
                  <div className="flex items-end">
                    <p className="text-[28px] leading-7 font-medium">$2.79</p>
                    <p className="text-lg leading-[18px] font-medium text-grey">
                      /GB
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-5">
                  <Text>
                    Reliable access for low-mid volume, limited data tasks
                  </Text>
                </div>
              </div>

              <ul className="bg-white p-5 gap-[14px] flex flex-col">
                {features.map((item, index) => (
                  <li className="flex items-center gap-2" key={index}>
                    <CheckboxIcon className="flex-shrink-0" />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-span-3 lg:col-span-1 bg-white p-6 flex gap-6 flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-[30px]">
              <h4 className="text-lg font-semibold leading-[18px]">
                Order summary
              </h4>

              <div className="flex flex-col gap-5">
                <div className="flex gap-2 text-right items-center justify-between">
                  <TextSmall>Product</TextSmall>
                  <TextSmall className="text-grey">{productName}</TextSmall>
                </div>

                <div className="flex items-center justify-between">
                  <TextSmall>Amount</TextSmall>
                  <TextSmall className="text-grey">
                    {productAmount && `${productAmount} GB`}
                    {quantity ? quantity : <></>}
                  </TextSmall>
                </div>

                <div className="flex items-center justify-between">
                  <TextSmall>Price</TextSmall>
                  {estimateLoading ? (
                    <Loader />
                  ) : (
                    <TextSmall className="text-grey">
                      {estimatePrice?.final?.toFixed(2) ?? 0} $
                    </TextSmall>
                  )}
                </div>
              </div>
            </div>

            <div className="h-[1px] w-full bg-borderColor"></div>

            <div className="flex flex-col gap-5">
              <InputText
                fullWidth
                placeholder="Promocode"
                value={promocode}
                onChange={({ target: { value } }) => setPromocode(value)}
              />

              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <TextSmall>Discount</TextSmall>
                  {estimateLoading ? (
                    <Loader />
                  ) : (
                    <TextSmall className="text-grey">{`${discount?.toFixed(
                      2
                    )}$ (${
                      estimatePrice?.promocode?.discount?.value ?? 0
                    }%)`}</TextSmall>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex gap-2 items-end justify-between">
              <TextSmall className="text-grey">Final price</TextSmall>
              {estimateLoading ? (
                <Loader />
              ) : (
                <p className="text-[28px] leading-7 font-medium">{`$${
                  estimatePrice?.final?.toFixed(2) ?? 0
                }`}</p>
              )}
            </div>

            <Button
              loading={purchaseLoading}
              onClick={handlePurchase}
              className="py-4"
              variant="primary"
            >
              Purchase
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
