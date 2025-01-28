"use client";

import React from "react";

const ProgressBar = ({ progress }: { progress: number }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="w-full h-[6px] bg-primary/10 relative">
        <div
          className="absolute h-full bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
