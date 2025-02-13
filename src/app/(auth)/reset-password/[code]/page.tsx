"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import { ROUTES } from "@/constants/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useFetch from "@/hooks/useFetch";
import { resetPassword } from "@/services/Api";
// import { Turnstile } from "@marsidev/react-turnstile";

const registerSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6),
    challenge: z.string().nonempty("Challenge is required"),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  const params = useParams() as { code: string };

  const {
    watch,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const { fetch: resetPasswordFetch } = useFetch(resetPassword, false, {
    toastOnError: true,
  });

  const router = useRouter();

  // const updateCaptcha = (token: string) => {
  //   setValue("captcha", token, { shouldValidate: true });
  // };

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    try {
      await resetPasswordFetch({ data, code: params.code });
      router.replace(ROUTES.SIGN_IN);
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();

  return (
    <div className="w-full">
      <h1 className="mb-3 text-2xl font-semibold">Password recovery</h1>
      <p className="mb-8 font-medium text-sm text-grey dark:text-dark-700">
        Recover your password if you&apos;ve forgotten it
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div>
          <InputText
            allocateSpaceForDescription
            error={!!errors.password?.message}
            description={errors.password?.message}
            fullWidth
            label="Password"
            placeholder="Enter your password"
            type="password"
            name="password"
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
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={({ target: { value } }) => {
              setValue("confirmPassword", value);
              trigger("confirmPassword");
            }}
          />
        </div>

        {/* <div className="flex justify-center w-full">
          <Turnstile
            siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY!}
            options={{
              theme: "light",
            }}
            onSuccess={updateCaptcha}
          />
        </div> */}
        <Button type="submit" variant="primary" className="w-full !py-3.5">
          Confirm
        </Button>
      </form>
    </div>
  );
};

export default RegisterPage;
