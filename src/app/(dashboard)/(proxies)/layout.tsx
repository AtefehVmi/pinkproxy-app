import React, { Suspense } from "react";
import NavTabs from "@/components/NavTabs";
import Loader from "@/components/Loader";

const ProxiesLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <NavTabs />
      </Suspense>
      <div className="mt-7">{children}</div>
    </>
  );
};

export default ProxiesLayout;
