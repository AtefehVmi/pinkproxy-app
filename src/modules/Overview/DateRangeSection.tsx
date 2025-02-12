import { useState } from "react";

const DateRangeSection = ({
  onDateRangeChange,
}: {
  onDateRangeChange: (start: string, end: string) => void;
}) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleStartDateChange = (value: string) => {
    setStartDate(value);
    onDateRangeChange(value, endDate);
  };

  const handleEndDateChange = (value: string) => {
    setEndDate(value);
    onDateRangeChange(startDate, value);
  };

  return (
    <div className="flex gap-2 w-full">
      <input
        type="date"
        placeholder="From"
        value={startDate}
        onChange={(e) => handleStartDateChange(e.target.value)}
        className="border p-2 rounded w-1/2 dark:bg-dark-300 dark:border-dark-400"
      />
      <input
        type="date"
        placeholder="To"
        value={endDate}
        onChange={(e) => handleEndDateChange(e.target.value)}
        className="border p-2 rounded w-1/2"
      />
    </div>
  );
};

export default DateRangeSection;
