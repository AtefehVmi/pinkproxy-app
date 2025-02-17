"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import { ROUTES } from "@/constants/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import useFetch from "@/hooks/useFetch";
import { registerUser } from "@/services/Api";
import Cookies from "js-cookie";
import { Turnstile } from "@marsidev/react-turnstile";
import { useTheme } from "next-themes";

const registerSchema = z
  .object({
    firstName: z.string().nonempty(),
    lastName: z.string().nonempty(),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6),
    challenge: z.string().nonempty("Captcha is required"),
    referral: z.string().nullable().optional(),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  const [checked, setChecked] = useState(false);
  const {
    watch,
    handleSubmit,
    trigger,
    setValue,
    register,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    const referrer = Cookies.get("referrer");
    if (referrer) {
      setValue("referral", referrer);
    }
  }, []);

  const { fetch: registerFetch } = useFetch(registerUser, false, {
    toastOnError: true,
  });

  const router = useRouter();
  const { theme } = useTheme();

  const updateCaptcha = (token: string) => {
    setValue("challenge", token, { shouldValidate: true });
  };

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    if (!checked) {
      return toast.error(
        "You must agree with terms of service and privacy policy."
      );
    }
    if (!values.challenge) {
      return toast.error("Captcha was not solved, please refresh the page.");
    }
    try {
      await registerFetch(data);
      localStorage.setItem("email", data.email);
      toast.success(
        "Account created successfully. Please check your email to activate your account."
      );
      router.replace(ROUTES.ACTIVATION);
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();

  return (
    <div className="w-full">
      <p className="mb-8 text-2xl font-semibold">Create account</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-6"
      >
        <div>
          <div className="flex gap-4 justify-center items-center">
            <InputText
              error={!!errors.firstName?.message}
              description={errors.firstName?.message}
              allocateSpaceForDescription
              fullWidth
              label="First Name*"
              {...register("firstName")}
              placeholder="First name"
              value={values.firstName}
              onChange={({ target: { value } }) => {
                setValue("firstName", value);
                trigger("firstName");
              }}
            />

            <InputText
              error={!!errors.lastName?.message}
              description={errors.lastName?.message}
              allocateSpaceForDescription
              fullWidth
              label="Last Name*"
              {...register("lastName")}
              placeholder="Last name"
              value={values.lastName}
              onChange={({ target: { value } }) => {
                setValue("lastName", value);
                trigger("lastName");
              }}
            />
          </div>

          <InputText
            error={!!errors.email?.message}
            description={errors.email?.message}
            allocateSpaceForDescription
            fullWidth
            label="Email"
            placeholder="Enter your email address"
            value={values.email}
            {...register("email")}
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
            {...register("password")}
            value={values.password}
            onChange={({ target: { value } }) => {
              setValue("password", value);
              trigger("password");
            }}
          />
          <InputText
            allocateSpaceForDescription
            error={!!errors.confirmPassword?.message}
            description={errors.confirmPassword?.message}
            fullWidth
            label="Confirm Password"
            placeholder="Confirm your password"
            type="password"
            {...register("confirmPassword")}
            value={values.confirmPassword}
            onChange={({ target: { value } }) => {
              setValue("confirmPassword", value);
              trigger("confirmPassword");
            }}
          />

          <div className="flex items-center">
            <input
              id="terms"
              type="checkbox"
              className="accent-primary"
              checked={checked}
              onChange={() => setChecked(!checked)}
            />
            <label
              htmlFor="terms"
              className="text-grey dark:text-dark-700 text-sm font-medium ml-2"
            >
              By pressing continue I agree to{" "}
              <Link href={"https://digiproxy.cc/terms-of-service"}>
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href={"https://digiproxy.cc/privacy-polict"}>
                Privacy Policy
              </Link>
            </label>
          </div>
        </div>

        <div className="flex justify-center w-full">
          <Turnstile
            siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY!}
            options={{
              theme: (theme ?? "dark") as "light" | "dark",
            }}
            onSuccess={updateCaptcha}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Button
            loading={!values.challenge}
            type="submit"
            variant="primary"
            className="w-full !py-3.5"
          >
            Continue
          </Button>
          <Link
            href="/sign-in"
            className="text-deepPurple dark:text-dark-800 rounded-md flex justify-center items-center py-2.5 font-semibold text-base border border-solid border-[#DEDEDE]"
          >
            Have an account? Sign in
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
