"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { JSX, useEffect, useState } from "react";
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
} from "@/services/purchase";
import { ProductIdEnum } from "@/constants/enums";
import { toast } from "react-toastify";
import { ROUTES } from "@/constants/routes";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import cn from "@/utils/cn";

const paymentOptions: Option<string>[] = [
  {
    label: "Balance",
    value: "balance",
    icon: <BalanceIcon />,
  },
  {
    label: "Credit Card",
    value: "credit",
    icon: <BalanceIcon />,
  },
  {
    label: "Crypto",
    value: "crypto",
    icon: <CryptoIcon />,
  },
];

const productInfo: Record<ProductIdEnum, JSX.Element> = {
  [ProductIdEnum.RESIDENTIAL]: (
    <>
      DigiProxy’s rotating residential proxies offer real ISP-assigned IPs,
      helping you avoid bans, CAPTCHAs, and geo-blocks while staying completely
      anonymous. Designed for large-scale scraping, they deliver fast, reliable
      connections to extract data efficiently.
    </>
  ),
  [ProductIdEnum.ROTATING_RESIDENTIAL]: (
    <>
      DigiProxy’s rotating residential proxies offer real ISP-assigned IPs,
      helping you avoid bans, CAPTCHAs, and geo-blocks while staying completely
      anonymous. Designed for large-scale scraping, they deliver fast, reliable
      connections to extract data efficiently.
    </>
  ),
  [ProductIdEnum.BUDGET_RESIDENTIAL]: (
    <>
      DigiProxy’s budget residential proxies make it easy to bypass geo-blocks,
      whether you’re viewing local news, checking regional search results, or
      scraping international data. You can handle large-scale tasks or browse
      multiple sites without hitting data limits. Enjoy smooth, unrestricted
      access to content worldwide.
    </>
  ),
  [ProductIdEnum.DATACENTER]: (
    <>
      Our Datacenter IPv4 Proxies provide affordable proxy services, making them
      an excellent choice for businesses looking to reduce costs while still
      accessing the speed and performance of high-quality proxies. With low
      latency and consistent uptime, these proxies ensure a smooth experience
      even for high-volume tasks.
    </>
  ),
  [ProductIdEnum.IPV6_DATACENTER]: (
    <>
      Our proxies are specifically optimized for high-volume data scraping, web
      crawling, and automation. By using a large pool of IPv6 addresses,
      DigiProxy minimizes the likelihood of IP bans, ensuring that your bulk
      tasks proceed smoothly and efficiently. This makes them a perfect choice
      for those needing IPv6 proxies for bulk tasks, such as collecting massive
      datasets from a variety of online sources.
    </>
  ),

  [ProductIdEnum.STATIC_RESIDENTIAL]: (
    <>
      With static residential proxies, you get the same IP address throughout
      your session, which is essential for tasks like account management, ad
      fraud detection, and location-based research. This consistency helps avoid
      detection from websites and allows your activities to appear natural.
    </>
  ),
  [ProductIdEnum.LTE_MOBILE]: (
    <>
      Many digital services and platforms restrict content to mobile IP
      addresses. DigiProxy’s LTE proxies enable you to access mobile-only
      content and services seamlessly, providing full access to mobile apps,
      websites, and services.
    </>
  ),
};

const productFeatures: Record<ProductIdEnum, string[]> = {
  [ProductIdEnum.RESIDENTIAL]: [
    "85M+ Residential Proxies",
    "SOCKS5/HTTPS",
    "Automatic Rotation",
    "Precise Geo-Targeting",
    "Zero IP Blocks",
    "120 Days Expiry",
    "24/7 Expert Support",
    "Sticky/Rotating Option",
  ],
  [ProductIdEnum.ROTATING_RESIDENTIAL]: [
    "85M+ Residential Proxies",
    "SOCKS5/HTTPS",
    "Automatic Rotation",
    "Precise Geo-Targeting",
    "Zero IP Blocks",
    "120 Days Expiry",
    "24/7 Expert Support",
    "Sticky/Rotating Option",
  ],
  [ProductIdEnum.BUDGET_RESIDENTIAL]: [
    "15M+ Residential Proxies",
    "City-level targeting",
    "Automatic Rotation",
    "Zero IP Blocks",
    "No Expiry Date",
    "24/7 Expert Support",
    "Sticky/Rotating Option",
    "Lightning-Fast Performance",
  ],
  [ProductIdEnum.DATACENTER]: [
    "20M+ Datacenter Proxies",
    "City-level targeting",
    "SOCKS5 Supported",
    "Zero IP Blocks",
    "Dedicated",
    "Up to 1GBps",
    "Unlimited Bandwith",
    "Dedicated",
  ],
  [ProductIdEnum.IPV6_DATACENTER]: [
    "20M+ Datacenter Proxies",
    "99% Uptime",
    "SOCKS5/HTTPS Supported",
    "24/7 Expert Support",
    "Up to 1Gbps",
    "Unlimited Bandwith",
    "Dedicated",
    "Lightning-Fast Performance",
  ],

  [ProductIdEnum.STATIC_RESIDENTIAL]: [
    "99% Uptime",
    "Premium ISP Providers",
    "Not Shared",
    "SOCKS5/HTTPS Supported",
    "Lightning-Fast Performance",
    "24/7 Expert Support",
    "Precise Geo-Targeting",
    "Unlimited Bandwith",
  ],
  [ProductIdEnum.LTE_MOBILE]: [
    "200K+ Available Proxies",
    "Static",
    "Fastest Speed",
    "Unlimited Bandwith",
    "Lightning-Fast Performance",
    "SOCKS5/HTTPS Supported",
    "99% Uptime",
    "Dedicated",
  ],
};

const Cart = () => {
  const router = useRouter();
  const [promocode, setPromocode] = useState("");
  const [debouncedPromoCode] = useDebounce(promocode, 500);

  const [paymentMethod, setPaymentMethod] = useState(paymentOptions[0].value);
  const queryClient = useQueryClient();

  //------------------------------------------------------------------------------

  const searchparams = useSearchParams();
  let productId: ProductIdEnum = -1;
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
        if (paymentMethod === "crypto" || paymentMethod === "credit") {
          return router.push(res.url);
        }
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROFILE });
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TRANSACTIONS });
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.RESIDENTIAL_DETAILS,
        });
        router.replace(ROUTES.DASHBOARD);
      }
    });
  };

  //-------------------------------------------------------------------------------

  const discount = (estimatePrice?.final ?? 0) - (estimatePrice?.original ?? 0);

  let productName = "";

  switch (productId) {
    case ProductIdEnum.ROTATING_RESIDENTIAL:
      productName = "Premium Residential";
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
        className={cn(
          "border-borderColor dark:border-dark-500 bg-white dark:bg-dark-300",
          "hidden md:inline-block rotate-180 h-fit w-fit hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5"
        )}
      >
        <Chevron />
      </Button>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-3 lg:col-span-2">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-10 p-6 bg-white dark:bg-dark-300">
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
              <div className="bg-white dark:bg-dark-300 p-[30px] flex flex-col gap-[36px]">
                <div className="flex flex-col gap-5">
                  <h4 className="text-lg leading-[18px] font-medium">
                    {productName}
                  </h4>
                </div>
                <div className="flex flex-col gap-5">
                  <Text>
                    {productInfo[productId] ?? (
                      <p>
                        DigiProxy’s rotating residential proxies offer real
                        ISP-assigned IPs, helping you avoid bans, CAPTCHAs, and
                        geo-blocks while staying completely anonymous. Designed
                        for large-scale scraping, they deliver fast, reliable
                        connections to extract data efficiently.
                      </p>
                    )}
                  </Text>
                </div>
              </div>

              <ul className="bg-white dark:bg-dark-300 p-5 gap-[14px] flex flex-col">
                {productFeatures[productId].map((item, index) => (
                  <li className="flex items-center gap-2" key={index}>
                    <CheckboxIcon className="flex-shrink-0" />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-span-3 lg:col-span-1 bg-white dark:bg-dark-300 p-6 flex gap-6 flex-col justify-between">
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
