import { instance } from "../Api";
import { ApiKey } from "./models";

export async function resetApiKey(): Promise<ApiKey> {
  return await instance.post("/accounts/reseller/token/reset", {});
}
