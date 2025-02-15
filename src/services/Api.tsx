import axios from "axios";
import { isServer } from "@/utils/isServer";
import { Announcement, Country, ProxyData } from "./ApiModels";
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
    return response.data;
  },
  function (error) {
    error.appError = createAppErrorMessage(error);

    return Promise.reject(error);
  }
);

// Auth -----------------------------------------------------------------------------------------

export async function login(
  payload: {
    email: string;
    password: string;
    challenge: string | null;
    remember: boolean;
  },
  params: { code?: string }
): Promise<any> {
  return await instance.post(`/auth/login`, payload, { params: params });
}

export async function loginWithGoogle(): Promise<any> {
  return await instance.get(`/auth/google`);
}

export async function forgotPassword(payload: {
  email: string;
  challenge: string | null;
}): Promise<any> {
  return await instance.post(`/auth/recovery/send`, payload);
}

export async function resetPassword(payload: {
  password: string;
  code: string;
  challenge: string | null;
}): Promise<any> {
  return await instance.post(`/auth/recovery/set`, payload);
}

export async function logout(): Promise<any> {
  return await instance.post("/auth/logout");
}

export async function getAnnouncements(): Promise<Announcement[]> {
  return await instance.get("/announcements/all");
}

export async function registerUser(payload: {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  challenge: string | null;
  referral: string | null;
}): Promise<any> {
  return await instance.post(`/auth/register`, payload);
}

//-----------------------------------------------------------------------------------------

export async function getPremiumResidentialCountries(): Promise<Country[]> {
  return await instance.get(`/products/premium-resi/countries`);
}

export async function generatedPremiumResidential(payload: {
  port: string;
  rotation: string;
  format: string;
  location: string;
  count: number;
}): Promise<any> {
  return await instance.post(`/products/premium-resi/generate`, payload);
}

export async function getRotatingResidentialPackages(): Promise<
  {
    amount: number;
    price: number;
    discount: number;
  }[]
> {
  return await instance.get(`/products/residential/packages`);
}

export async function getProxiesData(): Promise<ProxyData[]> {
  return await instance.get(`/products/servers/available`);
}

export async function changeProxyType(id: number, type: string): Promise<any> {
  return await instance.post(`/payments/order/${id}/change-type`, {
    type,
  });
}
