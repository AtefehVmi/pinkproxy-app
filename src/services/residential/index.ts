import { instance } from "../Api";
import { ResidentialDetails } from "./models";

export async function getResidentialDetails(): Promise<ResidentialDetails> {
  return await instance.post("/accounts/residential", {});
}

export async function getBudgetResidentialPackages(): Promise<
  {
    amount: number;
    price: number;
  }[]
> {
  return await instance.get(`/products/budget/packages`);
}
