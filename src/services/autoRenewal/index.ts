import { instance } from "../Api";

export async function enableAutoRenewal(id: number) {
  return await instance.post(`/payments/autorenewal/enable/${id}`);
}

export async function disableAutoRenewal(id: number) {
  return await instance.post(`/payments/autorenewal/disable/${id}`, {});
}
