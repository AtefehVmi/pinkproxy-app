import TextSmall from "@/components/TextSmall";
import React from "react";

interface StatusSectionProps {
  selectedStatus: number | null;
  onStatusChange: (status: number | null) => void;
}

const StatusSection: React.FC<StatusSectionProps> = ({
  selectedStatus,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col gap-4">
      {[
        { label: "active", value: 1 },
        { label: "expired", value: 0 },
        { label: "all", value: null },
      ].map((status) => (
        <div
          key={status.label}
          className="flex items-center cursor-pointer"
          onClick={() => onStatusChange(status.value)}
        >
          <input
            type="checkbox"
            checked={selectedStatus === status.value}
            onChange={() => onStatusChange(status.value)}
            className="mr-3 w-5 h-5 rounded-full border-2 border-pink-500 accent-pink-500"
          />
          <TextSmall className="capitalize">{status.label}</TextSmall>
        </div>
      ))}
    </div>
  );
};

export default StatusSection;
