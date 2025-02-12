import { instance } from "../Api";
import { NotificationSettings } from "./models";

export async function patchNotifications(
  settings: Partial<NotificationSettings>
): Promise<NotificationSettings> {
  const res = await instance.patch(`/notifications/settings`, settings);
  console.log(settings, res);
  return await instance.patch(`/notifications/settings`, settings);
}

export async function getNotificationsSettings(): Promise<NotificationSettings> {
  return await instance.get("/notifications/settings");
}
