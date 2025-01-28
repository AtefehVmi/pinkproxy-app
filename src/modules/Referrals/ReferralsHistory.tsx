import TextSmall from "@/components/TextSmall";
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
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="flex flex-col gap-5 px-5 pt-6 pb-[14px] bg-white">
        <h3 className="text-lg leading-[18px] font-medium">Referral list</h3>

        <div className="flex justify-between">
          <div className="flex items-center gap-[80px]">
            <p className="text-sm leading-[14px] font-medium text-grey">ID</p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Username
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">Date</p>
          </div>
          <div className="flex items-center gap-[42px]">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Percent
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Percent
            </p>
            <p className="text-sm leading-[14px] font-medium text-grey">
              Amount
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[14px]">
        {referrals.map((item, index) => (
          <div key={index} className="bg-white p-5 flex justify-between">
            <div className="flex items-center gap-10">
              <TextSmall>{item.id}</TextSmall>
              <div className="flex items-center gap-[14px]">
                <item.profile />
                <TextSmall>{item.username}</TextSmall>
              </div>
              <TextSmall className="text-grey">{item.date}</TextSmall>
            </div>

            <div className="flex items-center gap-[50px]">
              <TextSmall>{item.percentAmount}$</TextSmall>
              <TextSmall className="text-primary">{item.percent}%</TextSmall>
              <TextSmall>{item.amount}$</TextSmall>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferralsHistory;
