"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import { ROUTES } from "@/constants/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useFetch from "@/hooks/useFetch";
import { forgotPassword } from "@/services/Api";
import { toast } from "react-toastify";
// import { Turnstile } from "@marsidev/react-turnstile";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
  // challenge: z.string().nonempty("Challenge is required"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordPage: React.FC = () => {
  const {
    watch,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const { fetch: forgotPasswordFetch } = useFetch(forgotPassword, false, {
    toastOnError: true,
  });

  const router = useRouter();

  // const updateCaptcha = (token: string) => {
  //   setValue("challenge", token, { shouldValidate: true });
  // };

  const onSubmit: SubmitHandler<ForgotPasswordFormData> = async (data) => {
    try {
      await forgotPasswordFetch(data).then(() => {
        toast.success("Instruction to reset your password has been sent.");
      });
    } catch (error) {
      console.log("Login failed", error);
    }
  };

  const values = watch();

  return (
    <div className="w-full">
      <h1 className="mb-3 text-2xl font-semibold">Password recovery</h1>
      <p className="mb-8 font-medium text-sm text-grey">
        Recover your password if you&apos;ve forgotten it
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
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
          Continue
        </Button>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
