export type ReferralInfo = {
  id: number;
  link: string;
  registrations: number;
  balance: number;
  percentage: number;
  purchases: {
    count: number;
    first: number;
    amount: number;
  };
  created: string;
};

export type ReferralEarn = {
  email: string;
  total: number;
  count: string;
  register: string;
};
