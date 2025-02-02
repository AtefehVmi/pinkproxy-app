"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import { useState } from "react";

const languageOptions = [{ label: "English(ENG)", value: "ENG" }];

const currencyOptions = [{ label: "USD ($)", value: "USD" }];

const timeFormatOptions = [{ label: "24H (23:00)", value: "24H" }];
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
  return (
    <div className="bg-white flex items-center max-w-[880px] mx-auto justify-center">
      <div className="flex flex-col p-[30px] w-full">
        <h2 className="text-lg leading-[18px] font-medium">General settings</h2>

        <div className="flex flex-col mt-[30px] gap-[30px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Account username</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <InputText
              placeholder="Username"
              className="placeholder:text-black w-[20rem]"
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <TextSmall>Email</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <InputText
              placeholder="example@gmail.com"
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
              <Text>DigiProxy delivers versatile proxy solutions</Text>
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
