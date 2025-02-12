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
import { toast } from "react-toastify";

const Notifications = () => {
  const [dashboardSettings, setDashboardSettings] = useState({
    updates: false,
    promotions: false,
    support: false,
    payments: false,
  });

  const [loading, setLoading] = useState(false);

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

  const handleToggleDashboard = (key: keyof typeof dashboardSettings) => {
    setDashboardSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    if (settings) {
      setDashboardSettings({
        updates: settings.updates ?? false,
        promotions: settings.promotions ?? false,
        support: settings.support ?? false,
        payments: settings.payments ?? false,
      });
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await patchNotifications(dashboardSettings);
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.NOTIFICATIONS_SETTINGS,
      });
      toast.success("Changes saved successfully");
    } catch (err) {
      console.log(err);
      toast.error("Error updating settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-dark-300 lg:max-w-880 mx-auto">
      <div className="flex flex-col w-full p-5 lg:p-[30px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg leading-[18px] font-medium">
            Notifications settings
          </h2>

          <p className="text-sm leading-[14px] text-grey">Dashboard</p>
        </div>

        <div className="flex flex-col gap-[30px] mt-[30px]">
          <div className="flex items-center gap-5 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Updates</TextSmall>
              <Text>
                Receive general updates notifications that are important
              </Text>
            </div>
            <ToggleBox
              checked={dashboardSettings.updates}
              onChange={() => handleToggleDashboard("updates")}
            />
          </div>

          <div className="flex items-center gap-5 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Promotions</TextSmall>
              <Text>
                Promotional offers such as free trials, promo codes and
                discounts
              </Text>
            </div>
            <ToggleBox
              onChange={() => handleToggleDashboard("promotions")}
              checked={dashboardSettings.promotions}
            />
          </div>

          <div className="flex items-center gap-5 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Support</TextSmall>
              <Text>
                Support channel to receive updates when your tickets are
                answered
              </Text>
            </div>
            <ToggleBox
              checked={dashboardSettings.support}
              onChange={() => handleToggleDashboard("support")}
            />
          </div>

          <div className="flex items-center gap-5 lg:gap-0 justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>Payments</TextSmall>
              <Text>
                Updated regarding payments such as low balance, auto-renewal
                failure and etc
              </Text>
            </div>
            <ToggleBox
              onChange={() => handleToggleDashboard("payments")}
              checked={dashboardSettings.payments}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row gap-[10px] w-full lg:w-1/3">
          <Button
            onClick={handleSave}
            disabled={loading}
            className="w-full lg:w-1/2"
          >
            {loading ? "Saving..." : "Save"}
          </Button>
          <Button
            onClick={handleReset}
            variant="tertiary"
            className="w-full lg:w-1/2"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
