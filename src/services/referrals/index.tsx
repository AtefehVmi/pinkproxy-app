import { instance } from "../Api";
import { ReferralEarn, ReferralInfo } from "./models";

export async function getReferralInfo(): Promise<ReferralInfo> {
  return await instance.post("/referrals/get", {});
}

export async function generateLink(): Promise<ReferralInfo> {
  return await instance.post("/referrals/create", {});
}

export async function getReferralEarns(): Promise<Array<ReferralEarn>> {
  return await instance.get(`/referrals/registrations`);
}
