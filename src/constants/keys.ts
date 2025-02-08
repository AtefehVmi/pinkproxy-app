export const QUERY_KEYS = {
  PROFILE: ["profile"],
  ESTIMATE: (id: number, amount: number, plan?: string | null) => [
    "estimate",
    id,
    plan,
    amount,
  ],
  RESIDENTIAL_DETAILS: ["residential_details"],
  ORDERS: ["orders"],
  TRANSACTIONS: ["transactions"],
  REFERRAL_INFO: ["referral_info"],
  REFERRAL_EARNED_HISTORY: ["referral_history"],
  NOTIFICATIONS: ["notifications"],
};
