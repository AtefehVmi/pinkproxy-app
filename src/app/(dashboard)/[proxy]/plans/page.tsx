"use client";

import CustomPlan from "@/modules/Plans/CustomPlan";
import Description from "@/modules/Plans/Description";
import EnterprisePlan from "@/modules/Plans/EnterprisePlan";
import Features from "@/modules/Plans/Features";
import Pricing from "@/modules/Plans/Pricing";
import { usePathname } from "next/navigation";
import RotatingIcon from "public/icons/rotating-big.svg";

const dataObj = {
  "rotating-residential": {
    description: {
      icon: RotatingIcon,
      title: "Rotating Residential pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
  "budget-residential": {
    description: {
      icon: RotatingIcon,
      title: "Budget Residential pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
  "static-residential": {
    description: {
      icon: RotatingIcon,
      title: "Static Residential pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
  "datacenter-ipv4": {
    description: {
      icon: RotatingIcon,
      title: "Datacenter IPV4 pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
  "datacenter-ipv6": {
    description: {
      icon: RotatingIcon,
      title: "Datacenter IPV6 pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
  lte: {
    description: {
      icon: RotatingIcon,
      title: "24h LTE pricing",
      desc: "DigiProxy’s rotating residential proxies are engineered for seamless performance across diverse use cases. Whether scaling web scraping projects, managing social media campaigns, or unlocking geo-restricted content, our proxies deliver unmatched precision and reliability.",
    },
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
    pricing: {
      allProducts: [
        {
          name: "Plan 1GB",
          desc: "Reliable for low-volume, limited data tasks.",
          price: 2.79,
          tag: "Most Popular",
          unit: "GB",
        },
        {
          name: "Plan 8GB",
          desc: "Reliable access for low-mid volume, limited data tasks",
          price: 2.79,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 25GB",
          desc: "Efficient scaling for moderate, mid-sized data operations",
          price: 2.65,
          tag: "Save 14%",
          unit: "GB",
        },
        {
          name: "Plan 100GB",
          desc: "Robust solution for intensive, high-volume data scaling",
          price: 2.37,
          tag: "Save 14%",
          unit: "GB",
        },
      ],
    },
  },
};

const RotatingResidential = () => {
  const pathname = usePathname();
  const category = pathname.split("/")[1];

  if ("rotating-residential" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["rotating-residential"].description.icon}
            title={dataObj["rotating-residential"].description.title}
            desc={dataObj["rotating-residential"].description.desc}
          />
          <Features
            features={dataObj["rotating-residential"].allFeatures.features}
          />
        </div>
        <Pricing
          products={dataObj["rotating-residential"].pricing.allProducts}
        />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
  else if ("budget-residential" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["budget-residential"].description.icon}
            title={dataObj["budget-residential"].description.title}
            desc={dataObj["budget-residential"].description.desc}
          />
          <Features
            features={dataObj["budget-residential"].allFeatures.features}
          />
        </div>
        <Pricing products={dataObj["budget-residential"].pricing.allProducts} />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
  else if ("static-residential" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["static-residential"].description.icon}
            title={dataObj["static-residential"].description.title}
            desc={dataObj["static-residential"].description.desc}
          />
          <Features
            features={dataObj["static-residential"].allFeatures.features}
          />
        </div>
        <Pricing products={dataObj["static-residential"].pricing.allProducts} />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
  else if ("datacenter-ipv4" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["datacenter-ipv4"].description.icon}
            title={dataObj["datacenter-ipv4"].description.title}
            desc={dataObj["datacenter-ipv4"].description.desc}
          />
          <Features
            features={dataObj["datacenter-ipv4"].allFeatures.features}
          />
        </div>
        <Pricing products={dataObj["datacenter-ipv4"].pricing.allProducts} />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
  else if ("datacenter-ipv6" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["datacenter-ipv6"].description.icon}
            title={dataObj["datacenter-ipv6"].description.title}
            desc={dataObj["datacenter-ipv6"].description.desc}
          />
          <Features
            features={dataObj["datacenter-ipv6"].allFeatures.features}
          />
        </div>
        <Pricing products={dataObj["datacenter-ipv6"].pricing.allProducts} />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
  else if ("lte" === category)
    return (
      <div className="flex flex-col gap-20">
        <div className="grid grid-cols-2 gap-5">
          <Description
            Icon={dataObj["lte"].description.icon}
            title={dataObj["lte"].description.title}
            desc={dataObj["lte"].description.desc}
          />
          <Features features={dataObj["lte"].allFeatures.features} />
        </div>
        <Pricing products={dataObj["lte"].pricing.allProducts} />

        <div className="grid grid-cols-2 gap-5">
          <EnterprisePlan />
          <CustomPlan />
        </div>
      </div>
    );
};
export default RotatingResidential;
