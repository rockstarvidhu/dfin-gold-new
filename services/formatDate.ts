export function formatDateToCustomFormat(dateInput: string) {
  const date = new Date(dateInput);

  // Format the date as "YYYY/MM/DD - HH:MM:SS"
  const formattedDate = `${date.getUTCFullYear() - 1}/` +  // Subtract 1 year to get 2024
    `${String(date.getUTCMonth() + 1).padStart(2, "0")}/` + // Month (1-based)
    `${String(date.getUTCDate()).padStart(2, "0")} - ` +    // Day
    `${String(date.getUTCHours()).padStart(2, "0")}:` +     // Hours
    `${String(date.getUTCMinutes()).padStart(2, "0")}:` +   // Minutes
    `${String(date.getUTCSeconds()).padStart(2, "0")}`;     // Seconds

  return formattedDate;
}
