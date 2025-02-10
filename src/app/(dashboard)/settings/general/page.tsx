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
    <div className="bg-white max-w-880 mx-auto">
      <div className="flex flex-col p-[30px] w-full">
        <h2 className="text-lg leading-[18px] font-medium">General settings</h2>

        <div className="flex flex-col mt-[30px] gap-[30px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Email</TextSmall>
            </div>
            <InputText
              readOnly
              disabled
              value={user?.email}
              placeholder="Email"
              className="placeholder:text-black w-[20rem]"
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Full Name</TextSmall>
            </div>
            <InputText
              readOnly
              disabled
              value={`${user?.firstName} ${user?.lastName}`}
              placeholder="Full Name"
              className="placeholder:text-black w-[20rem]"
            />
          </div>
        </div>

        <div className="h-[1px] bg-borderColor my-10"></div>

        <div className="flex flex-col gap-[30px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Language</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <Autocomplete
              options={languageOptions}
              value={selectedlanguage}
              className="w-[20rem]"
              onChange={({ value }) => setSelectedlanguage(value)}
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Currency</TextSmall>
              <Text>We will use this as your currency for payments</Text>
            </div>
            <Autocomplete
              options={currencyOptions}
              value={selectedCurrency}
              className="w-[20rem]"
              onChange={({ value }) => setSelectedCurrency(value)}
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Time format</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <Autocomplete
              options={timeFormatOptions}
              value={selectedTimeForamt}
              className="w-[20rem]"
              onChange={({ value }) => setSelectedTimeForamt(value)}
            />
          </div>
        </div>

        <div className="mt-[50px] flex gap-[10px] w-1/3">
          <Button className="w-1/2">Save</Button>
          <Button variant="tertiary" className="w-1/2">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};
export default General;
