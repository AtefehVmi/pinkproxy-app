"use client";

import React from "react";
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
// import { Turnstile } from "@marsidev/react-turnstile";

const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6),
  captcha: z.string().nonempty("Captcha is required"),
}).refine((val) => val.password === val.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  const {
    watch,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const {
    fetch: registerFetch,
  } = useFetch(registerUser, false, {
    toastOnError: true,
  });

  const router = useRouter();

  // const updateCaptcha = (token: string) => {
  //   setValue("captcha", token, { shouldValidate: true });
  // };

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    try {
      await registerFetch(data);
      localStorage.setItem("email", data.email);
      toast.success(
        "Account created successfully. Please check your email to activate your account."
      );
      router.replace(ROUTES.DASHBOARD);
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
              trigger("email")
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
            value={values.password}
            onChange={({ target: { value } }) => {
              setValue("password", value);
              trigger("password")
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
              trigger("confirmPassword")
            }}
          />
        </div>

        {/* <div className="flex justify-center w-full">
          <Turnstile
            siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY!}
            options={{
              theme: "light",
            }}
            onSuccess={updateCaptcha}
          />
        </div> */}
        <div className="flex flex-col gap-2">
          <Button variant="secondary" className="w-full !py-3.5">Continue</Button>
          <Button variant="outlined" className="w-full !py-3.5">Have an account? Sign in</Button>
        </div>
      </form>

    </div>
  );
};

export default RegisterPage;
