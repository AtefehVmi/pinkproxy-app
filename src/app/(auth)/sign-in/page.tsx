"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import InputCheckbox from "@/components/InputCheckbox";
import { ROUTES } from "@/constants/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useFetch from "@/hooks/useFetch";
import { login, loginWithGoogle } from "@/services/Api";
import GoogleIcon from "public/icons/google.svg";
// import { Turnstile } from "@marsidev/react-turnstile";
// import { useTheme } from "next-themes";
// import { toast } from "react-toastify";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().nonempty("Password is Required!"),
  // challenge: z.string().nonempty("Captcha is required"),
  remember: z.boolean().default(false),
  code: z.string().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const [isTotpRequired, setIsTotpRequired] = useState(false);
  const {
    watch,
    handleSubmit,
    register,
    getValues,
    // setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { fetch: loginFetch, loading } = useFetch(login, false, {
    toastOnError: true,
  });

  const router = useRouter();
  // const { theme } = useTheme();

  const loginGoogle = () => {
    loginWithGoogle().then((res) => {
      window.location.href = res.url;
    });
  };

  // const updateCaptcha = (token: string) => {
  //   setValue("challenge", token, { shouldValidate: true });
  // };

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    // if (!values.challenge) {
    //   return toast.error("Captcha was not solved, please refresh the page.");
    // }
    try {
      const params = {} as { code?: string };
      if (isTotpRequired) {
        params.code = getValues("code");
      }
      await loginFetch(data, params).then((resp) => {
        if (resp.next_step === "verify_otp") {
          return setIsTotpRequired(true);
        }
        if (resp.next_stepp == "mail_otp") {
          return router.push(ROUTES.ACTIVATION);
        }
      });
      router.replace(ROUTES.DASHBOARD);
    } catch (error: any) {
      if (error?.data?.next_step === "verify_otp") {
        return setIsTotpRequired(true);
      }
      console.log("Login failed", error);
    }
  };

  const values = watch();

  return (
    <div className="w-full">
      <p className="mb-8 text-2xl font-semibold">Login</p>
      <Button className="w-full" onClick={loginGoogle}>
        <GoogleIcon className="h-4 w-4 all-descendant:fill-white text-white dark:text-black" />
        Login with Google
      </Button>
      <div className="flex w-full items-center justify-center gap-4 mt-5">
        <div className="h-[1px] w-full border-t-2 border-solid border-black/5 dark:border-white/[0.15]" />
        <span>OR</span>
        <div className="h-[1px] w-full border-t-2 border-solid border-black/5 dark:border-white/[0.15]" />
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-6"
      >
        <div>
          <InputText
            error={!!errors.email?.message}
            description={errors.email?.message}
            allocateSpaceForDescription
            fullWidth
            label="Email"
            placeholder="Enter your email address"
            value={values.email}
            {...register("email")}
          />
          <InputText
            allocateSpaceForDescription
            error={!!errors.password?.message}
            description={errors.password?.message}
            fullWidth
            label="Password"
            placeholder="Enter your password"
            type="password"
            value={values.password}
            {...register("password")}
          />
          {isTotpRequired && (
            <InputText
              allocateSpaceForDescription
              error={!!errors.code?.message}
              description={errors.code?.message}
              fullWidth
              label="Authenticator Code"
              placeholder="Enter Authenticator Code"
              type="text"
              value={values.code}
              {...register("code")}
            />
          )}
        </div>

        <div className="w-full flex justify-between items-center">
          <InputCheckbox label="Remember me" />
          <Link
            href={ROUTES.FORGOT_PASSWORD}
            className="text-sm font-medium text-grey dark:text-dark-700"
          >
            Forgot password?
          </Link>
        </div>

        <div className="w-full bg-borderColor h-[1px]" />

        <div className="flex justify-center w-full">
          {/* <Turnstile
            siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY!}
            options={{
              theme: (theme ?? "dark") as "light" | "dark",
            }}
            onSuccess={updateCaptcha}
          /> */}
        </div>
        <div className="flex flex-col gap-2">
          <Button
            type="submit"
            variant="primary"
            className="w-full !py-3.5"
            loading={loading}
          >
            Login
          </Button>
          <Link
            href="/sign-up"
            className="text-deepPurple dark:text-dark-800 rounded-md flex justify-center items-center py-2.5 font-semibold text-base border border-solid border-[#DEDEDE]"
          >
            Create account
          </Link>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
