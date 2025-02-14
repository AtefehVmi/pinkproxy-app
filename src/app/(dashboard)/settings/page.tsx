import { ROUTES } from "@/constants/routes";
import { redirect } from "next/navigation";
import React from "react";

const Settings = () => {
  redirect(ROUTES.SETTINGS + "/general");
  return <div></div>;
};

export default Settings;
