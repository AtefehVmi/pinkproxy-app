'use client'

import { ProductIdEnum } from '@/constants/enums';
import { getProxiesData } from '@/services/Api';
import { ProxyData } from '@/services/ApiModels';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export const PORT_OPTIONS = [
  {
    label: "HTTP | HTTPS",
    value: "HTTPS",
  },
  {
    label: "SOCKS5",
    value: "SOCKS5",
  },
];


type ProxiesData = {
  staticResidential: {
    countries: Option<number>[];
    plans: Option<string>[];
  },
  datacenter: {
    countries: Option<number>[];
    plans: Option<string>[];
  },
  ipv6: {
    countries: Option<number>[];
    plans: Option<string>[];
  }
};

const proxiesDataContext = createContext<ProxiesData | undefined>(undefined);

type ProxiesDataProps = {
  children: ReactNode;
}

export const ProxiesDataProvider: React.FC<ProxiesDataProps> = ({ children }) => {
  const [proxiesData, setProxiesData] = useState<ProxyData[]>([]);

  useEffect(() => {
    getProxiesData().then(data => {
      setProxiesData(() => data);
    })
  }, []);

  const staticResidentialData = proxiesData.find(proxy => proxy.id === ProductIdEnum.STATIC_RESIDENTIAL);

  const staticResidential = {
    countries: staticResidentialData?.locations.map(location => ({ label: location.name, value: location.id })) ?? [],
    plans: staticResidentialData?.plans.map(plan => ({ label: plan.name, value: plan.id })) ?? []
  }

  //--------------------------------------------------------------------------------------------------------------

  const datacenterData = proxiesData.find(proxy => proxy.id === ProductIdEnum.DATACENTER);

  const datacenter = {
    countries: datacenterData?.locations.map(location => ({ label: location.name, value: location.id })) ?? [],
    plans: datacenterData?.plans.map(plan => ({ label: plan.name, value: plan.id })) ?? []
  }

  //--------------------------------------------------------------------------------------------------------------


  const ipv6Data = proxiesData.find(proxy => proxy.id === ProductIdEnum.IPV6_DATACENTER);

  const ipv6 = {
    countries: ipv6Data?.locations.map(location => ({ label: location.name, value: location.id })) ?? [],
    plans: ipv6Data?.plans.map(plan => ({ label: plan.name, value: plan.id })) ?? []
  }


  return (
    <proxiesDataContext.Provider value={{ staticResidential, datacenter, ipv6 }}>
      {children}
    </proxiesDataContext.Provider>
  );
};


export const useProxiesData = (): ProxiesData => {
  const context = useContext(proxiesDataContext);
  if (!context) {
    throw new Error('useProxiesData must be used within a ProxiesDataProvider');
  }
  return context;
};
