import { instance } from "../Api";
import {
  Notification,
  Order,
  OrdersAggregate,
  Transaction,
  User,
} from "./models";

export async function getProfile(): Promise<User> {
  return await instance.get("/accounts/me");
}

export async function logOut(): Promise<any> {
  return await instance.post("/auth/logout", {});
}

export async function getNotifications(): Promise<Array<Notification>> {
  return await instance.get("/notifications");
}

export async function readAllNotifications(): Promise<{ success: boolean }> {
  return await instance.patch("/notifications/mark-read", { all: true });
}

export async function getTransactions(
  count: string | number,
  current: string | number
): Promise<Array<Transaction>> {
  return await instance.get("/payments/all", {
    params: { count: count ?? 10, current: current ?? 0 },
  });
}

export async function getTransactionsChart(): Promise<Array<OrdersAggregate>> {
  return await instance.get("/accounts/deposits/aggregate");
}

export async function getOrders(
  active: boolean = true,
  count: string | number = 10,
  current: string | number = 0,
  product?: number
): Promise<Array<Order>> {
  return await instance.get("/accounts/orders", {
    params: { active, count: count ?? 10, current: current ?? 0, product },
  });
}

export async function getOrdersChart(): Promise<Array<OrdersAggregate>> {
  return await instance.get("/accounts/orders/aggregate");
}

export async function enableAppTFA(code?: string): Promise<any> {
  return await instance.post(
    `/accounts/tfa/totp/enable${code ? `/${code}` : ""}`
  );
}

export async function enableEmailTFA(): Promise<any> {
  return await instance.post("/accounts/tfa/mail/enable");
}

export async function disableEmailTFA(): Promise<any> {
  return await instance.post("/accounts/tfa/mail/disable");
}

export async function getNameChange(): Promise<{ required: boolean }> {
  return await instance.get("/accounts/name-change");
}

export async function editProfile(payload: {
  firstName?: string;
  lastName?: string;
  email?: string;
  tfa?: boolean;
  currentPassword?: string;
  password?: string;
  id?: string | number;
}): Promise<any> {
  return await instance.post("/accounts/edit", payload);
}
