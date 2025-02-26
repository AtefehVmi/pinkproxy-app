import Button from "@/components/Button";
import Card from "@/components/Card";
import React from "react";

const TotalOrders = () => {
  return (
    <Card className="flex">
      <div className="grow">
        <p className="text-lg font-medium">Auto Renewal</p>
        <p>0 Orders</p>
      </div>
      <div>
        <Button>Disable All</Button>
      </div>
    </Card>
  );
};

export default TotalOrders;
