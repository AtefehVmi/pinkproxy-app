import axios from "axios";
import { isServer } from "@/utils/isServer";
import { Country, LTEProxyOption, ProxyData } from "./ApiModels";
import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { toast } from "react-toastify";

export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
  withCredentials: true,
});

instance.interceptors.request.use(
  async function (config) {
    if (isServer()) {
      if (process.env.NODE_ENV === "development") {
        config.headers.Authorization = `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`;
      }
      // see: https://github.com/vercel/next.js/issues/49757
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      if (process.env.NODE_ENV === "development") {
        const token = process.env.NEXT_PUBLIC_TOKEN;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    if (response.status === 401) {
      localStorage.removeItem("token");
      location.replace("/login");
    }
    if (response.status === 500) {
      toast.error("Something unexpected happened");
    }
    return response;
  },
  function (error) {
    error.appError = createAppErrorMessage(error);

    return Promise.reject(error);
  }
);

// Auth -----------------------------------------------------------------------------------------

export async function login(payload: {
  email: string;
  password: string;
  challenge: string | null;
  remember: boolean;
}): Promise<any> {
  const { data } = await instance.post(`/auth/login`, payload);
  return data;
}

export async function forgotPassword(payload: {
  email: string;
  challenge: string | null;
}): Promise<any> {
  const { data } = await instance.post(`/auth/recovery/send`, payload);
  return data;
}

export async function resetPassword(payload: {
  password: string;
  code: string;
  challenge: string | null;
}): Promise<any> {
  const { data } = await instance.post(`/auth/recovery/set`, payload);
  return data;
}

export async function logout(): Promise<any> {
  const { data } = await instance.post("/auth/logout");
  return data;
}

export async function registerUser(payload: {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  challenge: string | null;
  referral: string | null;
}): Promise<any> {
  const { data } = await instance.post(`/auth/register`, payload);
  return data;
}

//-----------------------------------------------------------------------------------------

export async function getPremiumResidentialCountries(): Promise<Country[]> {
  const { data } = await instance.get(`/products/premium-resi/countries`);
  return data;
}

export async function generatedPremiumResidential(payload: {
  port: string;
  rotation: string;
  format: string;
  location: string;
  count: number;
}): Promise<any> {
  const { data } = await instance.post(
    `/products/premium-resi/generate`,
    payload
  );
  return data;
}

export async function getRotatingResidentialPackages(): Promise<
  {
    amount: number;
    price: number;
  }[]
> {
  const { data } = await instance.get(`/products/residential/packages`);
  return data;
}

export async function getProxiesData(): Promise<ProxyData[]> {
  const { data } = await instance.get(`/products/servers/available`);
  return data;
}

export async function purchase(payload: {
  plan?: {
    id: number | string;
    quantity?: number;
    location?: number | string;
    port?: string;
  };
  product?: {
    id: number | string;
    amount?: number;
  };
  promocode?: string;
}): Promise<any> {
  const { data } = await instance.post(`/payments/purchase`, payload);
  return data;
}

export async function estimatePrice(payload: {
  plan?: {
    id: number | string;
    quantity?: number;
    location?: number;
    port?: string;
  };
  product?: {
    id: number | string;
    amount?: number;
  };
  promocode?: string;
}): Promise<{
  final: number;
  original: number;
  enough: boolean;
  need: number;
  promocode?: {
    name: string;
    discount: {
      type: string;
      value: number;
    };
  };
}> {
  const { data } = await instance.post(`/products/price`, payload);
  return data;
}


export async function getLTEProxyCountries(): Promise<string[]> {
  const { data } = await instance.get(`/products/lte/available`);
  return data;
};

export async function getLTEProxyOptionsByCountry(country: string): Promise<LTEProxyOption[]> {
  const { data } = await instance.get(`/products/lte/available?country=${country}`);
  return data;
};