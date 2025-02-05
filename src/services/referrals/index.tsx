import { instance } from "../Api";
import { ReferralInfo } from "./models";

export async function getReferralInfo(): Promise<ReferralInfo> {
  return await instance.post("/referrals/get", {});
}

export async function generateLink(): Promise<ReferralInfo> {
  return await instance.post("/referrals/create", {});
}
