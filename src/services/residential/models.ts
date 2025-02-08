export type ResidentialDetails = {
  premium?: {
    unused_gb_sum: number;
    used_gb_sum?: number;
  };
  budget?: {
    availableTraffic: number;
    usedTraffic?: number;
  };
};

export type BudgetResidentialCity = {
  prefix: string;
  options: {
    code: string;
    name: string;
  }[];
};

export type BudgetResidentialCountry = {
  code: string;
  name: string;
  cities: BudgetResidentialCity;
};
