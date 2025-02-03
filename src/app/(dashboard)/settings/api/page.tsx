"use client";

import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import { useState } from "react";
import CopyIcon from "public/generator/copy.svg";
import Button from "@/components/Button";

const Api = () => {
  const [values, setValues] = useState({
    apiKey: "exampleapikey",
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };
  return (
    <div className="bg-white max-w-880 mx-auto">
      <div className="p-[30px] w-full flex flex-col">
        <h2 className="text-lg leading-[18px] font-medium">API settings</h2>

        <div className="flex justify-between items-center mt-[30px]">
          <div className="flex flex-col gap-2">
            <TextSmall>Account username</TextSmall>
            <Text>DigiProxy delivers versatile proxy solutions</Text>
          </div>
          <InputText
            className="w-[20rem]"
            name="apiKey"
            value={values.apiKey}
            onChange={handleInputChange}
            endAdornment={<CopyIcon />}
          />
        </div>

        <div className="my-[30px] h-[1px] bg-borderColor"></div>

        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <TextSmall>API Documentation</TextSmall>
            <Text>
              Scrape any data with real residential proxies to avoid getting
              blocked.
            </Text>
          </div>
          <Button variant="tertiary">Learn more</Button>
        </div>
      </div>
    </div>
  );
};
export default Api;
