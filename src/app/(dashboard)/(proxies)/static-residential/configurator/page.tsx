"use client";

import Link from "next/link";
import { z } from "zod";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProxiesData } from "@/contexts/proxiesData";
import Autocomplete from "@/components/Autocomplete";
import InputNumber from "@/components/InputNumber";
import TabMenu from "@/components/TabMenu";
import Text from "@/components/Text";
import Rotating from "public/products/static_resi.svg";
import CheckboxIcon from "public/icons/checkbox-circle-fill.svg";
import Button from "@/components/Button";
import ChevronIcon from "public/icons/chevron-right.svg";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { estimatePrice } from "@/services/purchase";
import Loader from "@/components/Loader";
import HorizontalScroll from "@/components/HorizontalScroll";
import cn from "@/utils/cn";

const features = [
  "99% Uptime",
  "Premium ISP Providers",
  "Not Shared",
  "SOCKS5/HTTPS Supported",
  "Lightning-Fast Performance",
  "24/7 Expert Support",
  "Precise Geo-Targeting",
  "Unlimited Bandwith",
];

const schema = z.object({
  location: z.number({ required_error: "required!" }),
  quantity: z.number(),
  planId: z.string({ required_error: "required!" }),
});

type SchemaType = z.infer<typeof schema>;

const Configurator = () => {
  const router = useRouter();
  const searchparams = useSearchParams();

  //--------------------------------------------------------------------------------------------

  const proxiesData = useProxiesData();

  const {
    setValue,
    handleSubmit,
    watch,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<SchemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      quantity: 1,
      planId:
        searchparams.get("planId") ??
        proxiesData.staticResidential.plans?.[0]?.value,
    },
  });

  const values = watch();

  const { data, isLoading } = useQuery({
    queryKey: [
      ...QUERY_KEYS.ESTIMATE(
        ProductIdEnum.STATIC_RESIDENTIAL,
        1,
        getValues("planId")
      ),
      getValues("location"),
      getValues("quantity"),
      getValues("planId"),
    ],
    queryFn: () =>
      estimatePrice({
        product: { id: ProductIdEnum.STATIC_RESIDENTIAL },
        plan: {
          id: getValues("planId"),
          quantity: getValues("quantity"),
          location: getValues("location"),
        },
      }),
  });

  //-------------------------------------------------------------------------------------------------

  const onSubmit: SubmitHandler<SchemaType> = (data) => {
    const query = new URLSearchParams(searchparams.toString());

    query.set("planId", `${data.planId}`);
    query.set("location", `${data.location}`);
    query.set("quantity", `${data.quantity}`);
    query.set("productId", `${ProductIdEnum.STATIC_RESIDENTIAL}`);

    router.push(`${ROUTES.CART}?${query.toString()}`);
  };

  return (
    <div className="flex items-start justify-center">
      <Link
        href={ROUTES.STATIC_RESIDENTIAL_PLANS}
        className={cn(
          "border-[1px] border-borderColor dark:border-dark-300",
          "hidden md:inline-block rotate-180 hover:bg-grey/5 p-[10px]rounded-[4px] mr-5 bg-white dark:bg-dark-300"
        )}
      >
        <ChevronIcon />
      </Link>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-[90vw] md:max-w-[620px] flex flex-col gap-10 "
      >
        <div className="bg-white dark:bg-dark-300 p-8">
          <div className="mb-7 flex gap-[14px] items-center">
            <div className="w-fit">
              <Rotating width={"46"} height={"46"} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-lg leading-[18px]">
                Static Residential
              </h3>
              <p className="text-sm leading-[14px] text-grey">
                Engineered for seamless performance across diverse use cases
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Autocomplete
              fullWidth
              allocateSpaceForDescription
              error={!!errors.location}
              description={errors.location?.message}
              label="Country"
              value={values.location ?? null}
              options={proxiesData.staticResidential.countries}
              onChange={({ value }) => {
                setValue("location", value);
                trigger("location");
              }}
            />

            <InputNumber
              fullWidth
              error={!!errors.quantity}
              description={errors.quantity?.message}
              allocateSpaceForDescription
              label="Quantity"
              placeholder="Quantity"
              value={values.quantity ?? null}
              onChange={({ value }) => {
                if (value) setValue("quantity", value);
                else setValue("quantity", 1);
                trigger("quantity");
              }}
            />
          </div>
          <HorizontalScroll>
            <TabMenu
              label="Select period"
              fullWidth
              colorVariant="tertiary"
              variant="fill"
              value={values.planId}
              onChange={({ value }) => {
                setValue("planId", value);
                trigger("planId");
              }}
              options={proxiesData.staticResidential.plans}
            />
          </HorizontalScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-dark-300 p-[30px] flex flex-col gap-[36px]">
            <div className="flex flex-col gap-5">
              <h4 className="text-lg leading-[18px] font-medium">
                Plan Details
              </h4>
              <div className="flex gap-1.5 items-end">
                {isLoading ? (
                  <Loader />
                ) : (
                  <p className="text-[28px] leading-7 font-medium">
                    ${data?.final?.toFixed(2) ?? 0}
                  </p>
                )}
                <p className="text-lg leading-[18px] font-medium text-grey">
                  {" "}
                  Total Price
                </p>
              </div>
              <p className="text-lg leading-[18px] font-medium text-grey">
                {isLoading ? (
                  <Loader />
                ) : data?.enough ? (
                  "You have enough balance"
                ) : (
                  `You need $${data?.need ?? 0} more.`
                )}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <Text>
                Static Residential helps avoid detection from websites and
                allows your activities to appear natural.
              </Text>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-300 p-5 gap-[14px] flex flex-col">
            {features.map((item, index) => (
              <div className="flex items-center gap-2" key={index}>
                <CheckboxIcon />
                <p className="text-sm leading-[14px] font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Button type="submit" variant="primary" className="w-full">
          Continue
        </Button>
      </form>
    </div>
  );
};
export default Configurator;
