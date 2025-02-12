"use client";
import React, { useEffect, useRef } from "react";
import NotificationIcon from "public/icons/notification-3-line.svg";
import NotificationFillIcon from "public/icons/notif-fill.svg";
import SettingsIcon from "public/icons/settings.svg";
import { format, isToday, isYesterday } from "date-fns";

import useDisclosure from "@/hooks/useDisclosure";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getNotifications, readAllNotifications } from "@/services/user";
import { Notification } from "@/services/user/models";
import Button from "@/components/Button";
import useFetch from "@/hooks/useFetch";

type GroupedNotifications = {
  Today: Notification[];
  Yesterday: Notification[];
  [key: string]: Notification[];
};
const formatTime = (dateString: string): string => {
  return format(new Date(dateString), "HH:mm");
};

const Notifications = () => {
  const { isOpen, onToggle } = useDisclosure();
  const { fetch: fetchReadAll } = useFetch(readAllNotifications, false, {
    toastOnError: true,
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: QUERY_KEYS.NOTIFICATIONS,
    queryFn: () => getNotifications(),
    select: (notifications) => {
      return notifications.reduce<GroupedNotifications>(
        (acc: GroupedNotifications, notification) => {
          const date = new Date(notification.created);
          let key = format(date, "MM/dd");
          if (isToday(date)) key = "Today";
          else if (isYesterday(date)) key = "Yesterday";
          acc[key] = acc[key] || [];
          acc[key].push(notification);
          return acc;
        },
        { Today: [], Yesterday: [] }
      );
    },
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onToggle();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onToggle]);

  const handleReadAll = () => {
    fetchReadAll().then(() => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.NOTIFICATIONS });
    });
    onToggle();
  };

  return (
    <div className="flex items-center" ref={dropdownRef}>
      <button onClick={onToggle}>
        <NotificationIcon />
      </button>
      {isOpen && (
        <div className="absolute bg-white dark:bg-dark-300 p-5 left-0 lg:left-auto right-20 top-[77px] lg:right-1/3 lg:top-[52.5px] z-10 min-w-[100vw] sm:min-w-[402px]">
          <div className="flex justify-between">
            <p className="font-medium">Notifications</p>
            <Link href={ROUTES.SETTINGS + "/notifications"}>
              <SettingsIcon />
            </Link>
          </div>
          <div className="flex flex-col mt-7 max-h-96 overflow-y-auto">
            {(!data || Object.keys(data).length === 0) && (
              <div className="pt-10 pb-8 w-full flex justify-center items-center text-grey text-sm">
                No New Notifications!
              </div>
            )}
            {Object.entries(data ?? {}).map(([key, notifs]) => {
              if (!notifs.length) return;
              return (
                <div className="flex flex-col gap-4" key={key}>
                  <p className="text-grey text-sm">{key}</p>
                  <div className="flex flex-col gap-7">
                    {notifs.map((notif) => (
                      <div className="w-full flex gap-5" key={notif.id}>
                        <div>
                          <NotificationFillIcon />
                        </div>
                        <div>
                          <div className="flex justify-between">
                            <div>
                              <span className="bg-primary w-2 h-2 rounded-full"></span>
                              <p className="font-medium">{notif.title}</p>
                            </div>
                            <p className="text-sm text-grey">
                              {formatTime(notif.created)}
                            </p>
                          </div>
                          <p className="pt-2 text-sm text-grey">
                            {notif.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <Button
              variant="tertiary"
              className="w-full"
              onClick={handleReadAll}
            >
              Mark All as Read
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
