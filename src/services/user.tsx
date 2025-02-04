import { instance } from "./Api";

export async function getProfile() {
  const { data } = await instance.get("/accounts/me");
  return data;
}
