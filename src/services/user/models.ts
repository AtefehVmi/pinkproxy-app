export type User = {
  id: number;
  role: number;
  email: string;
  firstName?: string;
  lastName?: string;
  registered: string;
  balance: number;
  referral_balance?: number;
  tfa: boolean;
  tfaType: string;

  token?: string;
  discount?: number;
  provider?: string;

  residential?: {
    username: string;
    password: string;
  };

  premium_residential?: {
    username: string;
    password: string;
  };

  budget_residential?: {
    username: string;
    password: string;
  };

  orders?: {
    count: number;
    amount: number;
  };
};

export type Transaction = {
  account: any;
  amount: any;
  code: string;
  created: string;
  gateway: string;
  id: number;
  order: any;
  status: 0 | 1 | 2;
  uuid: string;
};

export type ProxyPlan = {
  id: string;
  location: number;
  quantity: number;
  port?: "HTTP" | "SOCKS5";
  productType: string;
};

export type Product = {
  id: number;
  amount?: number;
  name: string;
  info?: any;
  plan: ProxyPlan;
  proxies?: string;
  port?: "http|https" | "socks5";
  location?: any;
};

export type Order = {
  id: number;
  status: 0 | 1 | 2;
  product: Product;
  price: number;
  created: string;
  expire: string;
  note?: string;
  isAutorenewEnabled: boolean;
};

export type OrdersAggregate = {
  date: string;
  [key: string]: any;
};

export type Notification = {
  id: number;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  created: string;
};
