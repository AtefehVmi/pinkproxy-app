"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { getProfile } from "@/services/user";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const languageOptions = [{ label: "English (EN)", value: "ENG" }];

const currencyOptions = [{ label: "USD ($)", value: "USD" }];

const timeFormatOptions = [{ label: "Local Format", value: "24H" }];

const General = () => {
  const [selectedlanguage, setSelectedlanguage] = useState<string | null>(
    languageOptions[0].value
  );

  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    currencyOptions[0].value
  );

  const [selectedTimeForamt, setSelectedTimeForamt] = useState<string | null>(
    timeFormatOptions[0].value
  );

  const { data: user } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: () => getProfile(),
  });

  return (
    <div className="bg-white dark:bg-dark-300 lg:max-w-880 mx-auto">
      <div className="flex flex-col p-5 lg:p-[30px] w-full">
        <h2 className="text-lg leading-[18px] font-medium">General settings</h2>

        <div className="flex flex-col mt-[30px] gap-[30px]">
          <div className="flex flex-col gap-1.5 lg:gap-0 md:flex-row items-start lg:items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Email</TextSmall>
            </div>
            <InputText
              readOnly
              disabled
              fullWidth
              value={user?.email}
              placeholder="Email"
              className="placeholder:text-black lg:w-[20rem]"
            />
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-0 md:flex-row items-start lg:items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Full Name</TextSmall>
            </div>
            <InputText
              readOnly
              disabled
              fullWidth
              value={`${user?.firstName} ${user?.lastName}`}
              placeholder="Full Name"
              className="placeholder:text-black lg:w-[20rem]"
            />
          </div>
        </div>

        <div className="h-[1px] bg-borderColor my-10"></div>

        <div className="flex flex-col gap-[30px]">
          <div className="flex flex-col gap-1.5 lg:gap-0 md:flex-row items-start lg:items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Language</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <Autocomplete
              fullWidth
              options={languageOptions}
              value={selectedlanguage}
              className="lg:w-[20rem]"
              onChange={({ value }) => setSelectedlanguage(value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-0 md:flex-row items-start lg:items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Currency</TextSmall>
              <Text>We will use this as your currency for payments</Text>
            </div>
            <Autocomplete
              fullWidth
              options={currencyOptions}
              value={selectedCurrency}
              className="lg:w-[20rem]"
              onChange={({ value }) => setSelectedCurrency(value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-0 md:flex-row items-start lg:items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Time format</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <Autocomplete
              fullWidth
              options={timeFormatOptions}
              value={selectedTimeForamt}
              className="lg:w-[20rem]"
              onChange={({ value }) => setSelectedTimeForamt(value)}
            />
          </div>
        </div>

        <div className="mt-[50px] flex flex-col lg:flex-row gap-[10px] lg:w-1/3">
          <Button className="lg:w-1/2">Save</Button>
          <Button variant="tertiary" className="lg:w-1/2">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};
export default General;
