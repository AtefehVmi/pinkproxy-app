"use client";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { getReferralEarns } from "@/services/referrals";
import { useQuery } from "@tanstack/react-query";
import Profile from "public/icons/account-circle-fill.svg";

const referrals = [
  {
    id: 42567,
    username: "Username",
    profile: Profile,
    date: "22:20 10.08.24",
    percentAmount: 22.6,
    percent: 2.5,
    amount: 162.3,
  },
  {
    id: 42567,
    username: "Username",
    profile: Profile,
    date: "22:20 10.08.24",
    percentAmount: 22.6,
    percent: 2.5,
    amount: 162.3,
  },
  {
    id: 42567,
    username: "Username",
    profile: Profile,
    date: "22:20 10.08.24",
    percentAmount: 22.6,
    percent: 2.5,
    amount: 162.3,
  },
];

const ReferralsHistory = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.REFERRAL_EARNED_HISTORY,
    queryFn: () => getReferralEarns(),
  });

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-3.5 bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Referral list</h3>

        <div className="grid grid-cols-12 text-sm leading-none font-medium text-grey">
          <p className="col-span-2">Username</p>
          <p className="col-span-8">Register Date</p>
          <p># Of Purchase</p>
          <p>Earned</p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {!(data && data?.length) && (
          <div className="flex items-center justify-center py-10 bg-white">
            No Earnings Yet!
          </div>
        )}
        {data?.map((item, index) => (
          <div key={index} className="bg-white p-5 grid grid-cols-12">
            <div className="flex items-center gap-3.5 col-span-2">
              <Profile />
              <TextSmall>{item.email}</TextSmall>
            </div>
            <TextSmall className="text-grey col-span-8">
              {new Date(+item.register).toLocaleDateString()}
            </TextSmall>

            <TextSmall>{item.count}</TextSmall>
            <TextSmall>${item.total.toFixed(3)}</TextSmall>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferralsHistory;
