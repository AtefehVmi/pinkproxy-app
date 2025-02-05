export type ResidentialDetails = {
  premium?: {
    availableTraffic: number;
    usedTraffic?: number;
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