import { instance } from "./Api";

export async function getProfile(): Promise<any> {
  return await instance.get("/accounts/me");
}
