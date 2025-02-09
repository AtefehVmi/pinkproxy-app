import TextSmall from "@/components/TextSmall";
import React from "react";

interface StatusSectionProps {
  selectedStatus: string | null;
  onStatusChange: (status: string | null) => void;
}

const StatusSection: React.FC<StatusSectionProps> = ({
  selectedStatus,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col gap-4">
      {["active", "inactive", "all"].map((status) => (
        <div
          key={status}
          className="flex items-center cursor-pointer"
          onClick={() => onStatusChange(status)}
        >
          <input
            type="checkbox"
            checked={selectedStatus === status}
            onChange={() => onStatusChange(status)}
            className="mr-3 w-5 h-5 rounded-full border-2 border-pink-500 accent-pink-500"
          />
          <TextSmall className="capitalize">{status}</TextSmall>
        </div>
      ))}
    </div>
  );
};

export default StatusSection;
