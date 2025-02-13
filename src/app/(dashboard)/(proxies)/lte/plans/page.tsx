"use client";

import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSearchParams, useRouter } from "next/navigation";
import { PORT_OPTIONS } from "@/contexts/proxiesData";
import useFetch from "@/hooks/useFetch";
import Autocomplete from "@/components/Autocomplete";
import TabMenu from "@/components/TabMenu";
import Text from "@/components/Text";
import Rotating from "public/icons/rotating-bg.svg";
import CheckboxIcon from "public/icons/checkbox-circle-fill.svg";
import Button from "@/components/Button";
import ChevronIcon from "public/icons/chevron-right.svg";
import Loader from "@/components/Loader";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import { QUERY_KEYS } from "@/constants/keys";
import { estimatePrice } from "@/services/purchase";
import { useQuery } from "@tanstack/react-query";
import {
  getLTEProxyCountries,
  getLTEProxyOptionsByCountry,
} from "@/services/lte";

const features = [
  "200K+ Available Proxies",
  "Static",
  "Fastest Speed",
  "Unlimited Bandwith",
  "Lightning-Fast Performance",
  "SOCKS5/HTTPS Supported",
  "99% Uptime",
  "Dedicated",
];

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

const schema = z.object({
  location: z.string({ required_error: "required!" }),
  city: z.string({ required_error: "required!" }),
  protocol: z.string({ required_error: "required!" }),
  planId: z.string({ required_error: "required!" }),
});

type SchemaType = z.infer<typeof schema>;

const Configurator = () => {
  const router = useRouter();
  const searchparams = useSearchParams();

  //--------------------------------------------------------------------------------------------

  const {
    setValue,
    handleSubmit,
    watch,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<SchemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      protocol: PORT_OPTIONS[0].value,
    },
  });

  const values = watch();

  const { data, isLoading } = useQuery({
    queryKey: [
      ...QUERY_KEYS.ESTIMATE(ProductIdEnum.LTE_MOBILE, 1, getValues("planId")),
      getValues("location"),
      getValues("protocol"),
      getValues("planId"),
    ],
    queryFn: () =>
      estimatePrice({
        product: { id: ProductIdEnum.LTE_MOBILE },
        plan: {
          id: getValues("planId"),
          port: getValues("protocol"),
        },
      }),
  });

  //--------------------------------------------------------------------------------------------

  const { data: locations, loading: locationsLoading } = useFetch(
    getLTEProxyCountries,
    true
  );

  let countryOptions: Option<string>[] = [];

  if (locations?.length) {
    countryOptions = locations.map((country) => ({
      label: regionNames.of(country) || "Unknown Country",
      value: country,
    }));
  }

  const {
    data: availableLTE,
    loading: availableLTELoading,
    fetch: fetchAvailableLTE,
  } = useFetch(getLTEProxyOptionsByCountry, false);

  let citiesOptions: Option<string>[] = [];
  let planOptions: Option<string>[] = [];

  if (availableLTE?.length) {
    citiesOptions = Array.from(
      new Set(availableLTE.map((item) => item.city))
    ).map((city) => ({
      label: city,
      value: city,
    }));

    if (values.city) {
      planOptions = availableLTE
        .filter(
          (option) =>
            option.city.toLowerCase() === values.city.toLowerCase() &&
            option.type.toLowerCase().includes(values.protocol.toLowerCase())
        )
        .map((option) => ({
          label: `IP: ${option?.ip} (${option?.type}) ISP: ${option.isp}`,
          value: `${option.id}`,
        }));
    }
  }

  //-------------------------------------------------------------------------------------------------

  const onSubmit: SubmitHandler<SchemaType> = (data) => {
    const query = new URLSearchParams(searchparams.toString());

    query.set("planId", `${data.planId}`);
    query.set("productId", `${ProductIdEnum.LTE_MOBILE}`);

    router.push(`${ROUTES.CART}?${query.toString()}`);
  };

  return (
    <div className="flex items-start justify-center">
      <Link
        href={ROUTES.LTE_MOBILE_OVERVIEW}
        className="hidden md:inline-block rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white dark:bg-dark-300"
      >
        <ChevronIcon />
      </Link>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-[90vw] md:max-w-[620px] flex flex-col gap-10"
      >
        <div className="bg-white dark:bg-dark-300 p-5 lg:p-8">
          <div className="mb-7 flex gap-[14px] items-center">
            <div className="w-fit">
              <Rotating />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-lg leading-[18px]">LTE Mobile</h3>
              <p className="text-sm leading-[14px] text-grey">
                Engineered for seamless performance across diverse use cases
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Autocomplete
              loading={locationsLoading}
              allocateSpaceForDescription
              error={!!errors.location}
              description={errors.location?.message}
              fullWidth
              label="Country"
              placeholder="Select proxy country"
              value={values.location}
              options={countryOptions}
              onChange={({ value }) => {
                setValue("location", value);
                trigger("location");
                fetchAvailableLTE(value);
              }}
            />

            <Autocomplete
              error={!!errors.city?.message}
              description={errors.city?.message}
              allocateSpaceForDescription
              fullWidth
              options={citiesOptions}
              loading={availableLTELoading}
              value={values.city}
              label="City"
              placeholder="Select proxy city"
              onChange={({ value }) => {
                if (value) {
                  setValue("city", value);
                  trigger("city");
                }
              }}
            />
          </div>

          <Autocomplete
            error={!!errors.planId?.message}
            description={errors.planId?.message}
            allocateSpaceForDescription
            fullWidth
            options={planOptions}
            value={values.planId}
            label="Plan"
            placeholder="Select proxy plan"
            onChange={({ value }) => {
              if (value) {
                setValue("planId", value);
                trigger("planId");
              }
            }}
          />

          <TabMenu
            label="Select port"
            fullWidth
            colorVariant="tertiary"
            variant="fill"
            value={values.protocol}
            onChange={({ value }) => {
              setValue("protocol", value);
              trigger("protocol");
            }}
            options={PORT_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-dark-300 p-[30px] flex flex-col gap-9">
            <div className="flex flex-col gap-5">
              <h4 className="text-lg leading-none font-medium">Plan Details</h4>
              <div className="flex items-end">
                {isLoading ? (
                  <Loader />
                ) : (
                  <p className="text-[28px] leading-7 font-medium">
                    ${data?.final?.toFixed(2) ?? 0}
                  </p>
                )}
                <p className="text-lg leading-none font-medium text-grey">
                  /IP
                </p>
              </div>
              <p className="text-lg leading-none font-medium text-grey">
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
                Reliable access for low-mid volume, limited data tasks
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
