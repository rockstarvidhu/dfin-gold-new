export const getFormattedDateAndTime = () => {
  const date = new Date();

  // Get day of the week (e.g., "MONDAY")
  const daysOfWeek = [
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ];
  const dayOfWeek = daysOfWeek[date.getDay()];

  // Get full date (e.g., "20 Feb 2025")
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" }); // Abbreviated month (e.g., "Feb")
  const year = date.getFullYear();
  const fullDate = `${day} ${month} ${year}`;

  // Get the time (e.g., "10.08AM")
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let period = "AM";

  // Convert 24-hour format to 12-hour format
  if (hours >= 12) {
    period = "PM";
    if (hours > 12) {
      hours -= 12;
    }
  } else if (hours === 0) {
    hours = 12; // Midnight case
  }

  // Add leading zero to minutes if necessary
  let minutesString = minutes < 10 ? `0${minutes}` : minutes;

  const formattedTime = `${hours}.${minutesString}${period}`;

  return { dayOfWeek, fullDate, formattedTime };
};
