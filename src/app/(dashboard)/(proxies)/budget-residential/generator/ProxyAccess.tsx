"use client";

import { useEffect, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import TabMenu from "@/components/TabMenu";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import InputNumber from "@/components/InputNumber";
import Button from "@/components/Button";
import { getBudgetResidentialCountries } from "@/services/residential";
import { BudgetResidentialCountry } from "@/services/residential/models";
import cn from "@/utils/cn";
import { toast } from "react-toastify";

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
  protocol?: string;
  rotation?: string;
  country?: string;
  city?: string;
  count?: string;
  format?: string;
  lifetime?: string;
};

export default function ProxyAccess({
  proxies,
  error,
  className,
}: {
  proxies: any[];
  error?: string;
  className?: string;
}) {
  const [settings, setSettings] = useState<{
    protocol: string;
    rotation: string;
    country: string | null;
    city: string | null;
    lifetime: string;
  }>({
    protocol: protocolOptions[0].value,
    rotation: rotationOptions[0].value,
    country: null,
    city: null,
    lifetime: "1",
  });
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (newParams: Partial<typeof settings>) => {
    setSettings((prev) => ({ ...prev, ...newParams }));
  };

  //------------------------------------------------------------------------------------------------

  const [proxy, setProxy] = useState({
    hostname: "",
    username: "",
    port: "",
    password: "",
  });

  useEffect(() => {
    setIsLoading(false);
    if (typeof error === "string") {
      toast.error(error);
    }
  }, [error]);

  useEffect(() => {
    setIsLoading(false);

    if (!proxies || proxies.length === 0) {
      return;
    }
    toast.success("Proxies Generated.");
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
  }, [proxies]);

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

  const handleGenerate = () => {
    const query = new URLSearchParams(searchParams);
    Object.entries(settings).forEach(([key, value]) => {
      if (value) query.set(key, value.toString());
    });

    setIsLoading(true);
    router.replace(`?${query.toString()}`, { scroll: false });
  };

  const handleReset = () => {
    const query = new URLSearchParams();
    setSettings({
      protocol: protocolOptions[0].value,
      rotation: rotationOptions[0].value,
      country: null,
      city: null,
      lifetime: "1",
    });
    setProxy({ hostname: "", username: "", port: "", password: "" });
    router.replace(`?${query.toString()}`);
  };

  return (
    <div className={cn("bg-white dark:bg-dark-300 p-5", className)}>
      <p className="font-medium text-lg">Proxy Settings</p>
      <div className="mt-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Autocomplete
            loading={countriesLoading}
            fullWidth
            label="Country"
            placeholder="Select proxy country"
            value={settings.country}
            options={countryOptions}
            onChange={handleCountryChange}
            onFocus={handleCountriesFetch}
          />

          <Autocomplete
            fullWidth
            label="City"
            placeholder="Select proxy City"
            value={settings.city}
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
            value={settings.protocol}
            options={protocolOptions}
            onChange={({ value }) => handleChange({ protocol: value })}
          />
          <TabMenu
            fullWidth
            label="Rotation"
            variant="fill"
            colorVariant="primary"
            value={settings.rotation}
            options={rotationOptions}
            onChange={({ value }) => handleChange({ rotation: value })}
          />
        </div>

        {settings.rotation === rotationOptions[1].value && (
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <InputNumber
              fullWidth
              label="Lifetime (Minutes)"
              placeholder="1 to 1440"
              value={+settings.lifetime}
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
          <Button
            loading={isLoading}
            onClick={handleGenerate}
            variant="tertiary"
          >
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
