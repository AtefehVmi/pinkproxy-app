import { instance } from "../Api";

export async function enableAutoRenewal() {
  return await instance.post("/payments/autorenewal/enable/:id", {});
}

export async function disableAutoRenewal() {
  return await instance.post("/payments/autorenewal/disable/:id", {});
}
