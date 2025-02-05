import { instance } from "./Api";

export async function getProfile() {
  return await instance.get("/accounts/me");
}
