import { ROUTES } from "@/constants/routes";
import Link from "next/link";
import MailOpenIcon from "public/auth/mail-open.svg";

const ActivationPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="bg-active dark:bg-dark-400 p-6">
        <div className="flex justify-start items-center gap-2">
          <MailOpenIcon />
          <h1 className="font-semibold text-xl">
            Additional Confirmation Required
          </h1>
        </div>
        <p className="mt-5 text-sm font-normal  dark:text-dark-700">
          An email has been sent to you to complete the process, please check
          your email and follow the link.
        </p>
      </div>
      <Link
        href={ROUTES.SIGN_IN}
        className="py-3 flex justify-center items-center text-base font-semibold bg-deepRed dark:bg-dark-100 hover:opacity-95 rounded-md text-white"
      >
        Login
      </Link>
    </div>
  );
};

export default ActivationPage;
