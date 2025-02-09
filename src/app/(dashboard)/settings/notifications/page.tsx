"use client";

import Button from "@/components/Button";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import ToggleBox from "@/components/ToggleBox";
import { QUERY_KEYS } from "@/constants/keys";
import {
  getNotificationsSettings,
  patchNotifications,
} from "@/services/notifications";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const Notifications = () => {
  const [emailSettings] = useState({
    updates: false,
    promotions: false,
    support: false,
    payments: false,
  });

  const [dashboardsettings, setDashboardSettings] = useState({
    updates: false,
    promotions: false,
    support: false,
    payments: false,
  });

  const queryClient = useQueryClient();
  const { data: settings } = useQuery({
    queryKey: QUERY_KEYS.NOTIFICATIONS_SETTINGS,
    queryFn: () => getNotificationsSettings(),
  });

  useEffect(() => {
    if (settings) {
      setDashboardSettings({
        updates: settings.updates ?? false,
        promotions: settings.promotions ?? false,
        support: settings.support ?? false,
        payments: settings.payments ?? false,
      });
    }
  }, [settings]);

  const handleToggleDashboard = async (key: keyof typeof dashboardsettings) => {
    const newValue = !dashboardsettings[key];
    setDashboardSettings((prev) => ({ ...prev, [key]: newValue }));

    try {
      await patchNotifications({ [key]: newValue });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.NOTIFICATIONS_SETTINGS,
      });
    } catch (err) {
      console.log("Error updating settings:", err);
      setDashboardSettings((prev) => ({ ...prev, [key]: !newValue }));
    }
  };

  return (
    <div className="bg-white max-w-880 mx-auto">
      <div className="flex flex-col w-full p-[30px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg leading-[18px] font-medium">
            Notifications settings
          </h2>

          <div className="flex items-center gap-10">
            <p className="text-sm leading-[14px] text-grey">Dashboard</p>
            <p className="text-sm leading-[14px] text-grey">Email</p>
          </div>
        </div>

        <div className="flex flex-col gap-[30px] mt-[30px]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Updates</TextSmall>
              <Text>
                Receive general updates notifications that are important
              </Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox
                checked={dashboardsettings.updates}
                onChange={() => handleToggleDashboard("updates")}
              />
              <ToggleBox checked={emailSettings.updates} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Promotions</TextSmall>
              <Text>
                Promotional offers such as free trials, promo codes and
                discounts
              </Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox
                onChange={() => handleToggleDashboard("promotions")}
                checked={dashboardsettings.promotions}
              />
              <ToggleBox checked={emailSettings.promotions} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Support</TextSmall>
              <Text>
                Support channel to receive updates when your tickets are
                answered
              </Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox
                checked={dashboardsettings.support}
                onChange={() => handleToggleDashboard("support")}
              />
              <ToggleBox checked={emailSettings.support} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Payments</TextSmall>
              <Text>
                Updated regarding payments such as low balance, auto-renewal
                failure and etc
              </Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox
                onChange={() => handleToggleDashboard("payments")}
                checked={dashboardsettings.payments}
              />
              <ToggleBox checked={emailSettings.payments} />
            </div>
          </div>
        </div>

        <div className="mt-10 flex gap-[10px] w-1/3">
          <Button className="w-1/2">Save</Button>
          <Button variant="tertiary" className="w-1/2">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
