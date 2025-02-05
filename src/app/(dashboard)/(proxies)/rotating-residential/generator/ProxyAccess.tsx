"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import TabMenu from "@/components/TabMenu";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import {
  generatedPremiumResidential,
  getPremiumResidentialCountries,
} from "@/services/Api";
import { Country, State, City } from "@/services/ApiModels";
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
  protocol: string;
  rotation: string;
  country?: string;
  state?: string;
  city?: string;
};

export default function ProxyAccess({ className }: { className?: string }) {
  const router = useRouter();
  const searchparams = useSearchParams();

  const protocol = searchparams.get("protocol") ?? protocolOptions[0].value;
  const rotation = searchparams.get("rotation") ?? rotationOptions[0].value;
  const country = searchparams.get("country") ?? null;
  const state = searchparams.get("state") ?? null;
  const city = searchparams.get("city") ?? null;

  const handleChange = (values: Nullable<Partial<GeneratorSearchParams>>) => {
    const query = new URLSearchParams();

    query.set("protocol", values.protocol ?? protocol);
    query.set("rotation", values.rotation ?? rotation);

    if (values.country) query.set("country", values.country);
    else if (values.country !== null && country) query.set("country", country);

    if (values.state) query.set("state", values.state);
    else if (values.state !== null && state) query.set("state", state);

    if (values.city) query.set("city", values.city);
    else if (values.city !== null && city) query.set("city", city);

    router.replace(`?${query.toString()}`);
  };

  const handleReset = () => {
    handleChange({
      city: null,
      country: null,
      state: null,
      protocol: protocolOptions[0].value,
      rotation: rotationOptions[0].value
    });

    setProxy({
      hostname: "",
      username: "",
      port: "",
      password: "",
      curl: "",
    });
  }

  //---------------------------------------------------------------------------------------------------------------

  const {
    data: proxies,
    loading,
    fetch,
  } = useFetch(generatedPremiumResidential, false, {
    toastOnError: true,
  });

  const handleGenerate = () => {
    fetch({
      port: protocol,
      format: "host:port:user:pass",
      count: 1,
      rotation,
      country: country ?? "",
      state: state ?? "",
      city: city ?? "",
    })
      .then((res) => {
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
    curl: "",
  });

  useEffect(() => {
    const url = "";
    if (proxies?.length) {
      const targetProxy = proxies[0].split(":");
      if (targetProxy.length === 4) {
        const [hostname, port, username, password] = targetProxy;
        setProxy({
          hostname,
          username,
          port,
          password,
          curl: `var handler = new HttpClientHandler { Proxy = new WebProxy("http://${hostname}:${port}", false, null, new NetworkCredential("${username}", "${password}")) };\nvar client = new HttpClient(handler);\nvar result = await client.GetStringAsync("${url}");\nConsole.WriteLine(result);`,
        });
      }
    }
  }, [loading]);

  //-------------------------------------------------------------------------------------------------

  const [countryOptions, setCountryOptions] = useState<
    Option<string, Country>[]
  >([]);
  const [stateOptions, setStateOptions] = useState<Option<string, State>[]>([]);
  const [cityOptions, setCityOptions] = useState<Option<string, City>[]>([]);

  const { fetch: countriesFetch, loading: countriesLoading } = useFetch(
    getPremiumResidentialCountries,
    false,
    { toastOnError: true }
  );

  const handleCountriesFetch = () => {
    if (countryOptions.length === 0)
      if (!countriesLoading) {
        countriesFetch().then((data) => {
          setCountryOptions(() =>
            data.map((country: Country) => ({
              label: country.name,
              value: country.code,
              extra: country,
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
    option?: Option<string | null, Country>;
  }) => {
    if (value) {
      handleChange({ country: value, state: null, city: null });
      setStateOptions(() => []);
      setCityOptions(() => []);

      const states = option?.extra?.states;
      if (states) {
        setStateOptions(
          states.map((state) => ({
            label: state.name,
            value: state.code,
            extra: state,
          }))
        );
      }
    }
  };

  const handleStateChange = ({
    value,
    option,
  }: {
    value: string | null;
    option?: Option<string | null, State>;
  }) => {
    if (value) {
      handleChange({ state: value, city: null });
      setCityOptions(() => []);
      const cities = option?.extra?.cities;
      if (cities) {
        setCityOptions(
          cities.map((city) => ({
            label: city.name,
            value: city.code,
            extra: city,
          }))
        );
      }
    }
  };

  const handleCityChange = ({
    value,
  }: {
    value: string | null;
    option?: Option<string | null, City>;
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
            label="State"
            placeholder="Select proxy State"
            value={state}
            onChange={handleStateChange}
            options={stateOptions}
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Autocomplete
            fullWidth
            label="City"
            placeholder="Select proxy City"
            value={city}
            onChange={handleCityChange}
            options={cityOptions}
          />

          {/* Input placeholder */}
          <div className="w-full" />
          {/* Input placeholder */}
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
          <Button onClick={handleReset} variant="tertiary">Reset Options</Button>
        </div>
      </div>
    </div>
  );
}
