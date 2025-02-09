import { instance } from "../Api";
import { LTEProxyOption } from "./models";

export async function getLTEProxyCountries(): Promise<string[]> {
  return await instance.get(`/products/lte/available`);
}

export async function getLTEProxyOptionsByCountry(
  country: string
): Promise<LTEProxyOption[]> {
  return await instance.get(`/products/lte/available?country=${country}`);
}
