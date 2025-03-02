"use client";
import React, { useEffect, useState } from "react";

import Modal from "@/components/Modal";
import useFetch from "@/hooks/useFetch";
import useDisclosure from "@/hooks/useDisclosure";
import Button from "@/components/Button";
import { editProfile, getNameChange, getProfile } from "@/services/user";
import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/constants/keys";
import InputText from "@/components/InputText";
import Text from "@/components/Text";
import { toast } from "react-toastify";

const NameModal = () => {
  const { isOpen, setIsOpen, onClose } = useDisclosure();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROFILE,
    queryFn: getProfile,
  });

  const { fetch: editProfileFetch, loading } = useFetch(editProfile, false, {
    toastOnError: true,
  });

  const { data: shouldChange } = useFetch(getNameChange, true, {
    toastOnError: true,
  });

  useEffect(() => {
    if (!data) return;
    if (shouldChange?.required || !!!data.firstName || !!!data.lastName) {
      setFirstName(data.firstName || "");
      setLastName(data.lastName || "");
      setIsOpen(true);
    }
  }, [data, shouldChange, isLoading]);

  const handleSave = () => {
    if (firstName === "" || lastName === "") {
      return toast.error("Your name can't be empty!");
    }
    editProfileFetch({ firstName, lastName }).then(() => {
      setIsOpen(false);
    });
  };

  if (!data || isLoading) {
    return null;
  }

  const getText = () => {
    if (shouldChange?.required) {
      return (
        <>
          Your name contains invalid or inappropriate words. Please input a
          valid first name & last name.
        </>
      );
    }
    return (
      <>
        Existing customers need to fill out their profile with a First Name and
        Last Name for our payment processor invoices, please input the preferred
        name on the invoice.
      </>
    );
  };

  return (
    <Modal open={isOpen} onOpenChange={() => {}}>
      <Modal.Content className="p-5 lg:p-0">
        <div className="flex flex-col w-full md:w-[410px] bg-white dark:bg-dark-300 p-6 shadow-modalShadow">
          <div className="flex justify-between items-center">
            <h3 className="dark:text-dark-800 text-lg leading-[18px] font-medium">
              Policy Update
            </h3>
          </div>
          <div className="mt-5">
            <Text>{getText()}</Text>
          </div>

          <div className="mt-[30px] flex flex-col gap-2">
            <InputText
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <InputText
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[14px] mt-5">
            <Button
              className="!py-3 !px-[18px]"
              variant="primary"
              loading={loading}
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
        </div>
      </Modal.Content>
    </Modal>
  );
};

export default NameModal;
