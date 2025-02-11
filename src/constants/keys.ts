export const QUERY_KEYS = {
  PROFILE: ["profile"],
  ESTIMATE: (id: number, amount: number, plan?: string | null) => [
    "estimate",
    id,
    plan,
    amount,
  ],
  RESIDENTIAL_DETAILS: ["residential_details"],
  RESIDENTIAL_USAGE: ["residential_usage"],
  ORDERS_CHARTS: ["orders", "orders_charts"],
  ORDERS: ["orders"],
  TRANSACTIONS: ["transactions"],
  TRANSACTIONS_CHARTS: ["transactions", "transactions_charts"],
  REFERRAL_INFO: ["referral_info"],
  REFERRAL_EARNED_HISTORY: ["referral_history"],
  NOTIFICATIONS: ["notifications"],
  NOTIFICATIONS_SETTINGS: ["notifications_settings"],
};
