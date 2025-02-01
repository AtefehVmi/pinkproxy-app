export type City = {
  name: string;
  code: string;
};

export type State = {
  name: string;
  code: string;
  cities: City[];
};

export type Country = {
  name: string;
  code: string;
  states: State[];
};

export type RotatingResidentialPackage = {
  amount: number;
  price: number;
}