import { instance } from "../Api";

export async function changeAutoTopup(payload: {
  payload: {
    enabled: boolean;
    type: "premium" | "budget";
    threshold: number;
    amount: number;
  };
}): Promise<any> {
  return await instance.post(`/payments/autorenewal/residential`, payload);
}

export async function enableAutoRenewal(id: number): Promise<any> {
  return await instance.post(`/payments/autorenewal/enable/${id}`);
}

export async function disableAutoRenewal(id: number): Promise<any> {
  return await instance.post(`/payments/autorenewal/disable/${id}`, {});
}
