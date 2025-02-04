"use client";

import React from "react";

interface ProgressBarProps {
  progress: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className }) => {
  return (
    <div className={`${className}`}>
      <div className="w-full max-w-md mx-auto">
        <div className="w-full h-[6px] bg-primary/10 relative">
          <div
            className="absolute h-full bg-primary"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
