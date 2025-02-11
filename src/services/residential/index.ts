import { instance } from "../Api";
import { BudgetResidentialCountry, ResidentialDetails } from "./models";

export async function getResidentialDetails(): Promise<ResidentialDetails> {
  return await instance.post("/accounts/residential", {});
}

export async function getResidentialUsage(
  type?: "premium" | "budget"
): Promise<any> {
  return await instance.post(
    "/accounts/residential/usage",
    {},
    { params: { type } }
  );
}

export async function getBudgetResidentialPackages(): Promise<
  {
    amount: number;
    price: number;
    discount: number;
  }[]
> {
  return await instance.get(`/products/budget/packages`);
}

export async function getBudgetResidentialCountries(): Promise<
  BudgetResidentialCountry[]
> {
  return await instance.get("/products/budget-resi/countries");
}

export async function generateBudgetResidential(payload: {
  port: string;
  rotation: string;
  format: string | null;
  location: string;
  count: number;
  lifetime: number;
}): Promise<any> {
  return await instance.post("/products/budget-resi/generate", payload);
}
