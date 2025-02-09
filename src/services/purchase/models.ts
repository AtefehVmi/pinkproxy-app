export type PurchaseRequestPayload = {
  plan?: {
    id: number | string;
    quantity?: number;
    location?: number | string;
    port?: string;
  };
  product?: {
    id: number | string;
    amount?: number;
  };
  promocode?: string;
  method: string;
};

export type EstimateRequestPayload = {
  plan?: {
    id: number | string;
    quantity?: number;
    location?: number;
    port?: string;
  };
  product?: {
    id: number | string;
    amount?: number;
  };
  promocode?: string;
}

export type EstimateResponseData = {
  final: number;
  original: number;
  enough: boolean;
  need: number;
  promocode?: {
    name: string;
    discount: {
      type: string;
      value: number;
    };
  };
}