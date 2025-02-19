"use client";

import Button from "@/components/Button";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import cn from "@/utils/cn";
import { useEffect, useState } from "react";
import UseMe from "@/services/hooks/UseMe";
import { disableEmailTFA, enableAppTFA, enableEmailTFA } from "@/services/user";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { QUERY_KEYS } from "@/constants/keys";
import EditPasswordField from "@/modules/Settings/EditPasswordFiled";
import useDisclosure from "@/hooks/useDisclosure";
import Enable2FaModal from "@/modules/Settings/Enable2FaModal";
import useFetch from "@/hooks/useFetch";

const Security = () => {
  const { user } = UseMe();
  const [mailTfa, setMailTfa] = useState(false);
  const [twoFactorURL, setTwoFactorURL] = useState();
  const { isOpen, onOpen, onToggle } = useDisclosure();

  const { fetch, loading } = useFetch(enableAppTFA, false);

  const queryClient = useQueryClient();

  useEffect(() => {
    if (user?.tfaType === "mail") {
      setMailTfa(true);
    }
  }, [user]);

  const handleConnect2FA = () => {
    fetch()
      .then((resp) => {
        setTwoFactorURL(resp.url);
        onOpen();
      })
      .catch(() => {});
  };

  const handleToggleTfa = (value: boolean) => {
    setMailTfa(value);
    if (value) {
      enableEmailTFA().then((resp) => {
        if (resp.error) {
          return toast.error(resp.message);
        }
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROFILE });
        toast.success(resp.message);
      });
    } else {
      disableEmailTFA().then((resp) => {
        if (resp.error) {
          return toast.error(resp.message);
        }
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROFILE });
        toast.success(resp.message);
      });
    }
  };

  return (
    <div className="bg-white dark:bg-dark-300 lg:max-w-880 mx-auto">
      <div className="flex flex-col p-5 lg:p-[30px] w-full">
        <h2 className="text-lg leading-[18px] font-medium">
          Security settings
        </h2>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between mt-[30px]">
          <div className="flex flex-col gap-2">
            <TextSmall>Password</TextSmall>
            <Text>Change your password</Text>
          </div>
          <EditPasswordField />
        </div>

        <div className="h-[1px] bg-borderColor my-10"></div>

        <div className="flex flex-col gap-[30px]">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>2FA App confirmation</TextSmall>
              <Text>With apps like google authenticator</Text>
            </div>
            <Button
              variant="tertiary"
              onClick={handleConnect2FA}
              loading={loading}
            >
              {user.tfa && user.tfaType !== "mail" ? "Connected" : "Connect"}
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Email confirmation</TextSmall>
              <Text>An Email will be sent to you each time you log in</Text>
            </div>

            <div className="flex gap-[10px] bg-active dark:bg-dark-400 rounded-md p-2">
              <button
                onClick={() => handleToggleTfa(true)}
                className={cn(
                  "py-3 text-base leading-4 font-semibold px-[18px] rounded-md w-1/2",
                  mailTfa
                    ? "bg-white border border-borderColor text-black"
                    : "text-grey"
                )}
              >
                Enabled
              </button>
              <button
                onClick={() => handleToggleTfa(false)}
                className={cn(
                  "py-3 text-base leading-4 font-semibold px-[18px] rounded-md w-1/2",
                  !mailTfa
                    ? "bg-white border border-borderColor text-black"
                    : "text-grey"
                )}
              >
                Disabled
              </button>
            </div>
          </div>
        </div>
        <Enable2FaModal
          open={isOpen}
          qrValue={twoFactorURL}
          onToggle={onToggle}
        />
        <div className="mt-[38px] flex flex-col lg:flex-row gap-[10px] w-full lg:w-1/3"></div>
      </div>
    </div>
  );
};
export default Security;
