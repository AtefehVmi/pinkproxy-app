"use client";

import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Modal from "@/components/Modal";
import useDisclosure from "@/hooks/useDisclosure";
import PencilIcon from "public/icons/pencil-fill.svg";
import CrossIcon from "public/icons/cross.svg";
import { changePassword } from "@/services/user";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    repeatPassword: z.string().min(6),
  })
  .refine((val) => val.newPassword === val.repeatPassword, {
    message: "Passwords must match",
    path: ["repeatPassword"],
  })
  .refine((val) => val.currentPassword !== val.newPassword, {
    message: "New password must be different from the current password",
    path: ["newPassword"],
  });

type SubmitChangePassword = z.infer<typeof changePasswordSchema>;

const EditPasswordField = () => {
  const { onOpen, onClose, setIsOpen, isOpen } = useDisclosure();

  const { fetch: changePasswordFetch } = useFetch(changePassword, false, {
    toastOnError: true,
  });

  const {
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors },
  } = useForm<SubmitChangePassword>({
    resolver: zodResolver(changePasswordSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit: SubmitHandler<SubmitChangePassword> = async (data) => {
    try {
      await changePasswordFetch({
        currentPassword: data.currentPassword,
        password: data.newPassword,
      });
      handleClose();
      toast.success("Password successfully changed");
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();

  return (
    <div className="relative w-full md:w-[20rem] h-6">
      <InputText
        readOnly
        type="password"
        defaultValue={"dummyvalue"}
        className="w-full md:w-[20rem]"
      />
      <div className="absolute top-1/2 right-0 pe-4">
        <Modal onOpenChange={setIsOpen} open={isOpen}>
          <Modal.Trigger>
            <div onClick={onOpen}>
              <PencilIcon />
            </div>
          </Modal.Trigger>
          <Modal.Content className="p-5">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col w-[320px] lg:w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow"
            >
              <div className="flex justify-between items-center">
                <h3 className="dark:text-dark-800 text-lg leading-[18px] font-medium">
                  Password change
                </h3>
                <button onClick={handleClose}>
                  <CrossIcon className="text-grey" />
                </button>
              </div>

              <InputText
                error={!!errors.currentPassword?.message}
                description={errors.currentPassword?.message}
                value={values.currentPassword ?? ""}
                onChange={({ target: { value } }) => {
                  setValue("currentPassword", value);
                  trigger("currentPassword");
                }}
                name="currentPassword"
                type="password"
                placeholder="Enter password"
                label="Current password"
                className="mt-30 w-full"
              />

              <InputText
                error={!!errors.newPassword?.message}
                description={errors.newPassword?.message}
                value={values.newPassword ?? ""}
                onChange={({ target: { value } }) => {
                  setValue("newPassword", value);
                  trigger("newPassword");
                }}
                name="newPassword"
                type="password"
                placeholder="Create password"
                label="New password"
                className="mt-30 w-full"
              />

              <InputText
                error={!!errors.repeatPassword?.message}
                description={errors.repeatPassword?.message}
                value={values.repeatPassword ?? ""}
                onChange={({ target: { value } }) => {
                  setValue("repeatPassword", value);
                  trigger("repeatPassword");
                }}
                type="password"
                name="repeatPassword"
                placeholder="Repeat password"
                label="Repeat password"
                className="mt-30 w-full"
              />

              <div className="flex gap-3.5 w-full mt-[50px]">
                <Button className="w-1/2" type="submit">
                  Continue
                </Button>
                <Button
                  type="button"
                  onClick={handleClose}
                  variant="tertiary"
                  className="w-1/2"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Modal.Content>
        </Modal>
      </div>
    </div>
  );
};
export default EditPasswordField;
