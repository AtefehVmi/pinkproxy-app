export default function dateDifference(date: string) {
  if (!date) {
    return "-";
  }
  const startDate = Date.now();
  const endDate = new Date(date);

  const diffInMs = endDate.getTime() - startDate;

  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    const diffInHours = Math.round(diffInMs / (1000 * 60 * 60));
    return `${diffInHours} hour${diffInHours !== 1 ? "s" : ""}`;
  }

  if (isNaN(diffInDays)) {
    return "-";
  }

  return `${diffInDays} day${diffInDays !== 1 ? "s" : ""}`;
}
