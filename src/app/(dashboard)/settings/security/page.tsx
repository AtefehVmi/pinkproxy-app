"use client";

import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import cn from "@/utils/cn";
import { useState } from "react";
import PencilIcon from "public/icons/pencil-fill.svg";

const Security = () => {
  const [values, setValues] = useState({
    password: "mockPassword123",
  });

  const [isenabled, setIsenabled] = useState(false);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white max-w-[880px] mx-auto flex items-start justify-center">
      <div className="flex flex-col p-[30px] w-full">
        <h2 className="text-lg leading-[18px] font-medium">
          Security settings
        </h2>

        <div className="flex justify-between mt-[30px]">
          <div className="flex flex-col gap-2">
            <TextSmall>Password</TextSmall>
            <Text>DigiProxy delivers versatile proxy solutions</Text>
          </div>
          <InputText
            type="password"
            className="w-[20rem]"
            name="password"
            value={values.password}
            onChange={handleInputChange}
            endAdornment={<PencilIcon />}
          />
        </div>

        <div className="h-[1px] bg-borderColor my-10"></div>

        <div className="flex flex-col gap-[30px]">
          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>2FA App confirmation</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <Button variant="tertiary">Connect</Button>
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Email confirmation</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>

            <div className="flex gap-[10px] bg-active rounded-md p-2">
              <button
                onClick={() => setIsenabled(true)}
                className={cn(
                  "py-3 text-base leading-4 font-semibold px-[18px] rounded-md",
                  isenabled
                    ? "bg-white border border-borderColor text-black"
                    : "text-grey"
                )}
              >
                Enable
              </button>
              <button
                onClick={() => setIsenabled(false)}
                className={cn(
                  "py-3 text-base leading-4 font-semibold px-[18px] rounded-md",
                  !isenabled
                    ? "bg-white border border-borderColor text-black"
                    : "text-grey"
                )}
              >
                Disable
              </button>
            </div>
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
export default Security;
