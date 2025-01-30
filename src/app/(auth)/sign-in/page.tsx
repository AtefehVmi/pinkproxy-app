"use client";

import React from "react";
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
import { login } from "@/services/Api";
// import { Turnstile } from "@marsidev/react-turnstile";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  // challenge: z.string().nonempty("Captcha is required"),
  remember: z.boolean(),
  code: z.string(),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const {
    watch,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { fetch: loginFetch } = useFetch(login, false, {
    toastOnError: true,
  });

  const router = useRouter();

  // const updateCaptcha = (token: string) => {
  //   setValue("challenge", token, { shouldValidate: true });
  // };

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    try {
      await loginFetch(data);
      router.replace(ROUTES.DASHBOARD);
    } catch (error) {
      console.log("Login failed", error);
    }
  };

  const values = watch();

  return (
    <div className="w-full">
      <p className="mb-8 text-2xl font-semibold">Login account</p>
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
            name="email"
            placeholder="Enter your email address"
            value={values.email}
            onChange={({ target: { value } }) => {
              setValue("email", value);
              trigger("email");
            }}
          />
          <InputText
            allocateSpaceForDescription
            error={!!errors.password?.message}
            description={errors.password?.message}
            fullWidth
            label="Password"
            placeholder="Enter your password"
            type="password"
            name="password"
            value={values.email}
            onChange={({ target: { value } }) => {
              setValue("password", value);
              trigger("password");
            }}
          />
        </div>

        <div className="w-full flex justify-between items-center">
          <InputCheckbox label="Remember me" />
          <Link href="/" className="text-sm font-medium text-grey">
            Forgot password?
          </Link>
        </div>

        <div className="w-full bg-borderColor h-[1px]" />

        {/* <div className="flex justify-center w-full">
          <Turnstile
            siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY!}
            options={{
              theme: "light",
            }}
            onSuccess={updateCaptcha}
          />
        </div> */}
        <div className="flex flex-col gap-2">
          <Button type="submit" variant="primary" className="w-full !py-3.5">
            Login
          </Button>
          <Link
            href="/sign-up"
            className="text-deepPurple rounded-md flex justify-center items-center py-2.5 font-semibold text-base border border-solid border-[#DEDEDE]"
          >
            Create account
          </Link>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
