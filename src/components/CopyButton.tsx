"use client";
import React, { useState } from "react";
import CopyIcon from "public/generator/copy.svg";
import TickIcon from "public/icons/tick.svg";

const CopyButton = ({ value }: { value: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 5000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <button onClick={handleCopy} className="inline-block float-left align-top">
      {copied ? <TickIcon /> : <CopyIcon />}
    </button>
  );
};

export default CopyButton;
