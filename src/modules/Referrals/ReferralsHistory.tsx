"use client";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { getReferralEarns } from "@/services/referrals";
import { useQuery } from "@tanstack/react-query";
import Profile from "public/icons/account-circle-fill.svg";
import FolderIcon from "public/icons/folder.svg";

const ReferralsHistory = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.REFERRAL_EARNED_HISTORY,
    queryFn: () => getReferralEarns(),
  });

  return (
    <div className="flex flex-col gap-3.5 lg:col-span-2 overflow-auto items-stretch">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 flex-grow bg-white dark:bg-dark-300 min-w-[640px]">
        <h3 className="text-lg leading-[18px] font-medium">Referral list</h3>
        <div className="grid grid-cols-12 items-center text-sm leading-none font-medium text-grey">
          <p className="col-span-4">Username</p>
          <p className="col-span-3 lg:col-span-6">Register Date</p>
          <p className="col-span-3 lg:col-span-1"># Of Purchase</p>
          <p className="col-span-2 lg:col-span-1">Earned</p>
        </div>
      </div>
      {!(data && data?.length) && (
        <div className="bg-white dark:bg-dark-300 py-20 flex flex-col gap-3 items-center justify-center">
          <div className="flex gap-2 items-center">
            <FolderIcon />
            <p className="dark:text-dark-800 font-medium">No data to display</p>
          </div>
          <p className="text-grey dark:text-dark-700">
            Looks like you dont have any earnings yet!
          </p>
        </div>
      )}
      <div className="min-w-[640px] lg:w-full flex flex-col gap-3.5">
        {data &&
          data?.map((item, index) => (
            <div
              className="grid grid-cols-12 min-w-[640px] bg-white dark:bg-dark-300 p-5"
              key={index}
            >
              <div className="flex items-center gap-3.5 col-span-4">
                <Profile />
                <TextSmall>{item.email}</TextSmall>
              </div>
              <TextSmall className="text-grey col-span-3 lg:col-span-6">
                {new Date(+item.register).toLocaleDateString()}
              </TextSmall>

              <TextSmall className="col-span-3 lg:col-span-1">
                {item.count}
              </TextSmall>
              <TextSmall className="col-span-2 lg:col-span-1">
                ${item.total.toFixed(3)}
              </TextSmall>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ReferralsHistory;
