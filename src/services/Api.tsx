import axios from "axios";
import { clientStorage } from "@/utils/clientStorage";
import { isServer } from "@/utils/isServer";
import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { toast } from "react-toastify";
import { UserProfile } from "./ApiModels";


export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
  withCredentials: true,
});

instance.interceptors.request.use(
  async function (config) {
    if (isServer()) {
      if (process.env.NODE_ENV === "development") {
        config.headers.Authorization = `Token ${process.env.TOKEN}`;
      }
      // see: https://github.com/vercel/next.js/issues/49757
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      if (process.env.NODE_ENV === "development") {
        const token = clientStorage.getToken();
        if (token) {
          config.headers.Authorization = `Token ${token}`;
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
    if (
      response.config.url === "/users/register/" ||
      response.config.url === "/users/login/"
    ) {
      if (response.status === 200 || response.status === 201) {
        const {
          data: { email, email_verified },
        } = response;
        if (!email_verified) {
          sessionStorage.setItem("email", email);
          location.replace("/activation");
        }
      }
    }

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

export async function sendActivation(email: string): Promise<any> {
  const { data } = await instance.post("/users/send-activation/", { email });
  return data;
}

export async function activateEmail(access: string, token: string): Promise<any> {
  const { data } = await instance.post("/users/profile/activate/", {
    access,
    token,
  });

  return data;
}

export async function getProfile(): Promise<UserProfile> {
  const resp = await instance.get("/users/profile/");
  return resp.data;
}

export async function login(email: string, password: string, captcha: string): Promise<any> {
  const { data } = await instance.post(`/users/login/`, {
    email: email,
    password: password,
    captcha: captcha,
  });
  return data;
}

export async function forgotPassword(email: string, captcha: string): Promise<any> {
  const { data } = await instance.post(`/users/forgot-password/`, {
    email: email,
    token: captcha,
  });
  return data;
}

export async function resetPassword(password: string, token: string, captcha: string): Promise<any> {
  const { data } = await instance.post(`/users/recover-password/`, {
    password,
    token,
    captcha,
  });
  return data;
}

export async function logout(): Promise<any> {
  const { data } = await instance.post("/users/logout/");
  return data;
}

export async function registerUser(params: any): Promise<any> {
  const { data } = await instance.post(`/users/register/`, {
    email: params?.email,
    password: params?.password,
    captcha: params?.captcha,
    referrer: params?.referrer,
  });
  return data;
}

export async function updateProfile(payload: any): Promise<any> {
  const resp = await instance.patch("/users/profile/", payload);
  return resp;
}