import { instance } from "../Api";
import { Order, Transaction } from "./models";

export async function getProfile(): Promise<any> {
  return await instance.get("/accounts/me");
}

export async function getTransactions(): Promise<Array<Transaction>> {
  return await instance.get("/payments/all");
}

export async function getOrders(): Promise<Array<Order>> {
  return await instance.get("/accounts/orders");
}
