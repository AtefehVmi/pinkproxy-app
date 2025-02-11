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

export type Announcement = {
  begin: string;
  end: string;
  description: {
    en: string;
    ru: string;
  };
  id: number;
  image: string;
  title: {
    en: string;
    ru: string;
  };
};

export type ProxyData = {
  default_autorenewal: boolean;
  hide: number;
  id: number;
  locations: Array<{
    id: number;
    name: string;
    alpha3: string;
  }>;
  name: string;
  plans: Array<{
    id: string;
    hide: number;
    min_quantity: number;
    name: string;
    price: {
      for: string;
      final: string;
    };
  }>;
};
