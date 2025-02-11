import { instance } from "../Api";
import {
  EstimateRequestPayload,
  EstimateResponseData,
  PurchaseRequestPayload,
} from "./models";

export async function purchase(payload: PurchaseRequestPayload): Promise<any> {
  return await instance.post(`/payments/purchase`, payload);
}

export async function estimatePrice(
  payload: EstimateRequestPayload
): Promise<EstimateResponseData> {
  return await instance.post(`/products/price`, payload);
}

export async function changeNote(id: number, note: string): Promise<any> {
  return await instance.post(`/payments/order/${id}/change-note`, { note });
}

export async function deposit(
  amount: number,
  gateway: "cryptomus" | "stripe"
): Promise<any> {
  return await instance.post(`/payments/deposit`, { amount, gateway });
}
