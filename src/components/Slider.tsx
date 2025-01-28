"use client";

import { useState } from "react";
import { Range } from "react-range";

const Slider = () => {
  const [gigRange, setGigRange] = useState([1]);

  function onChangeGig(values: number[]) {
    setGigRange(values);
  }
  return (
    <div className="w-full h-auto">
      <Range
        onChange={onChangeGig}
        values={gigRange}
        min={1}
        max={100}
        renderTrack={({ props, children }) => {
          const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
          return (
            <div
              {...props}
              className="relative h-[4px] w-full rounded-[20px]"
              style={props.style}
            >
              <div
                className="absolute h-full bg-primary rounded-[20px]"
                style={{ width: `${percentage}%` }}
              />
              <div
                className="absolute h-full bg-primary/10 right-0 rounded-[20px]"
                style={{ width: `${100 - percentage}%` }}
              />
              {children}
            </div>
          );
        }}
        renderThumb={({ props }) => (
          <div
            {...props}
            key={props.key}
            className="relative w-4 h-4 rounded-full bg-primary outline-none"
          ></div>
        )}
      />
    </div>
  );
};
export default Slider;
