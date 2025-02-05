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
  productType: string;
};

export type Product = {
  id: number;
  amount?: number;
  name: string;
  info?: any;
  plan: ProxyPlan;
  proxies?: string;
  location?: any;
};

export type Order = {
  id: number;
  status: 0 | 1 | 2;
  product: Product;
  price: number;
  created: string;
  expire: string;
  isAutorenewEnabled: boolean;
};
