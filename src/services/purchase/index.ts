import { instance } from "../Api";
import { EstimateRequestPayload, EstimateResponseData, PurchaseRequestPayload } from "./models";

export async function purchase(payload: PurchaseRequestPayload): Promise<any> {
  return await instance.post(`/payments/purchase`, payload);
}

export async function estimatePrice(payload: EstimateRequestPayload): Promise<EstimateResponseData> {
  return await instance.post(`/products/price`, payload);
}