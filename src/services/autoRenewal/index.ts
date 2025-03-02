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

export async function getAutoTopup(type: string): Promise<any> {
  return await instance.get(`/payments/autorenewal/residential`, {
    params: { type },
  });
}

export async function enableAutoRenewal(id: number): Promise<any> {
  return await instance.post(`/payments/autorenewal/enable/${id}`);
}

export async function disableAutoRenewal(id: number): Promise<any> {
  return await instance.post(`/payments/autorenewal/disable/${id}`, {});
}

export async function disableAll(): Promise<any> {
  return await instance.post(`/payments/autorenewal/disable/all`, {});
}
