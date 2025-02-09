"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import TabMenu from "@/components/TabMenu";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import InputNumber from "@/components/InputNumber";
import Button from "@/components/Button";
import { toast } from "react-toastify";
import {
  generateBudgetResidential,
  getBudgetResidentialCountries,
} from "@/services/residential";
import { BudgetResidentialCountry } from "@/services/residential/models";
import cn from "@/utils/cn";

const protocolOptions: Option<string>[] = [
  {
    label: "HTTP / HTTPS",
    value: "http|https",
  },
  {
    label: "SOCKS5",
    value: "socks5",
  },
];

const rotationOptions: Option<string>[] = [
  {
    label: "Rotating IP",
    value: "random",
  },
  {
    label: "Sticky IP",
    value: "sticky",
  },
];

export type GeneratorSearchParams = {
  protocol: string;
  rotation: string;
  country?: string;
  city?: string;
  lifetime?: string;
};

export default function ProxyAccess({ className }: { className?: string }) {
  const router = useRouter();
  const searchparams = useSearchParams();

  const protocol = searchparams.get("protocol") ?? protocolOptions[0].value;
  const rotation = searchparams.get("rotation") ?? rotationOptions[0].value;
  const country = searchparams.get("country") ?? null;
  const city = searchparams.get("city") ?? null;
  const lifetime = searchparams.has("lifetime")
    ? parseInt(searchparams.get("lifetime") ?? "1")
    : 1;

  const handleChange = (values: Nullable<Partial<GeneratorSearchParams>>) => {
    const query = new URLSearchParams();

    query.set("protocol", values.protocol ?? protocol);
    query.set("rotation", values.rotation ?? rotation);
    query.set("lifetime", values.lifetime ?? `${lifetime}`);

    if (values.country) query.set("country", values.country);
    else if (values.country !== null && country) query.set("country", country);

    if (values.city) query.set("city", values.city);
    else if (values.city !== null && city) query.set("city", city);

    router.replace(`?${query.toString()}`);
  };

  const handleReset = () => {
    handleChange({
      city: null,
      country: null,
      lifetime: "1",
      protocol: protocolOptions[0].value,
      rotation: rotationOptions[0].value,
    });

    setProxy({
      hostname: "",
      username: "",
      port: "",
      password: "",
    });
  };

  //---------------------------------------------------------------------------------------------------------------

  const {
    data: proxies,
    loading,
    fetch,
  } = useFetch(generateBudgetResidential, false, {
    toastOnError: true,
  });

  const handleGenerate = () => {
    fetch({
      port: protocol,
      format: "host:port:user:pass",
      count: 1,
      rotation,
      country: country ?? "",
      city: city ?? "",
      ...(rotation === "sticky" ? { lifetime } : {}),
    }).then((res) => {
      if (res.error) {
        toast.error(res.message);
      }
    });
  };

  //------------------------------------------------------------------------------------------------

  const [proxy, setProxy] = useState({
    hostname: "",
    username: "",
    port: "",
    password: "",
  });

  useEffect(() => {
    if (proxies?.length) {
      const targetProxy = proxies[0].split(":");
      if (targetProxy.length === 4) {
        const [hostname, port, username, password] = targetProxy;
        setProxy({
          hostname,
          username,
          port,
          password,
        });
      }
    }
  }, [loading]);

  //-------------------------------------------------------------------------------------------------

  const [countryOptions, setCountryOptions] = useState<
    Option<string, BudgetResidentialCountry["cities"]>[]
  >([]);

  const [cityOptions, setCityOptions] = useState<Option<string>[]>([]);

  const { fetch: countriesFetch, loading: countriesLoading } = useFetch(
    getBudgetResidentialCountries,
    false,
    { toastOnError: true }
  );

  const handleCountriesFetch = () => {
    if (countryOptions.length === 0)
      if (!countriesLoading) {
        countriesFetch().then((data) => {
          setCountryOptions(() =>
            data.map((country) => ({
              label: country.name,
              value: country.code,
              extra: country.cities,
            }))
          );
        });
      }
  };

  const handleCountryChange = ({
    value,
    option,
  }: {
    value: string | null;
    option?: Option<string | null, BudgetResidentialCountry["cities"]>;
  }) => {
    if (value) {
      handleChange({ country: value, city: null });
      setCityOptions(() => []);

      const cities = option?.extra;
      if (cities) {
        setCityOptions(
          cities.options.map((city) => ({
            label: city.name,
            value: city.code,
          }))
        );
      }
    }
  };

  const handleCityChange = ({
    value,
  }: {
    value: string | null;
    option?: Option<string | null>;
  }) => {
    if (value) {
      handleChange({ city: value });
    }
  };

  return (
    <div className={cn("bg-white p-5", className)}>
      <p className="font-medium text-lg">Proxy access</p>
      <div className="mt-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Autocomplete
            loading={countriesLoading}
            fullWidth
            label="Country"
            placeholder="Select proxy country"
            value={country}
            options={countryOptions}
            onChange={handleCountryChange}
            onFocus={handleCountriesFetch}
          />

          <Autocomplete
            fullWidth
            label="City"
            placeholder="Select proxy City"
            value={city}
            onChange={handleCityChange}
            options={cityOptions}
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <TabMenu
            fullWidth
            label="Protocol"
            variant="fill"
            colorVariant="primary"
            value={protocol}
            options={protocolOptions}
            onChange={({ value }) => handleChange({ protocol: value })}
          />
          <TabMenu
            fullWidth
            label="Rotation"
            variant="fill"
            colorVariant="primary"
            value={rotation}
            options={rotationOptions}
            onChange={({ value }) => handleChange({ rotation: value })}
          />
        </div>

        {rotation === rotationOptions[1].value && (
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <InputNumber
              fullWidth
              label="Lifetime (Minutes)"
              placeholder="1 to 1440"
              value={lifetime}
              onChange={({ value }) => {
                if (value) {
                  if (value < 1440) handleChange({ lifetime: `${value}` });
                  else handleChange({ lifetime: "1440" });
                } else handleChange({ lifetime: `${1}` });
              }}
            />

            {/* Input placeholder */}
            <div className="w-full" />
            {/* Input placeholder */}
          </div>
        )}

        {/* Divider */}
        <div className="w-full bg-borderColor h-[1px]" />
        {/* Divider */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <InputText
            readOnly
            fullWidth
            label="Proxy hostname"
            placeholder="Hostname"
            defaultValue={proxy.hostname}
          />

          <InputText
            readOnly
            fullWidth
            label="Username"
            placeholder="Username"
            defaultValue={proxy.username}
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <InputText
            readOnly
            fullWidth
            label="Proxy port"
            placeholder="Proxy port"
            defaultValue={proxy.port}
          />
          <InputText
            readOnly
            fullWidth
            label="Password"
            placeholder="Password"
            defaultValue={proxy.password}
          />
        </div>

        <div className="flex justify-start items-center gap-3">
          <Button loading={loading} onClick={handleGenerate} variant="tertiary">
            Generate Proxies
          </Button>
          <Button onClick={handleReset} variant="tertiary">
            Reset Options
          </Button>
        </div>
      </div>
    </div>
  );
}
