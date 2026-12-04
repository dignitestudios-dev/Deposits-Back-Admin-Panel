// All the helper functions should must be there.
// The functions that you're using multiple times must be there.
// e.g. formatDateToMMDDYYYY, formatEpochToMMDDYYYY, etc.
import moment from "moment";

export const dateFormate = (date) => {
    if (!date) {
      return "--"; 
    }
  
    const formatted = moment(date);
    return formatted.isValid() ? formatted.format("YYYY-MM-DD") : "Invalid Date";
  };
    


// "past_due" -> "Past due", "active" -> "Active". Empty values render as "--".
export const formatStatus = (status) => {
  if (!status) return "--";
  const text = String(status).replace(/[_-]+/g, " ").trim().toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Wording used for the dashboard filter ("7d", "30d", "1y", "all").
const PERIOD_TEXT = {
  "7d": "last 7 days",
  "30d": "last 30 days",
  "1y": "last year",
  all: "all time",
};

export const getPeriodText = (filter) =>
  PERIOD_TEXT[String(filter).toLowerCase()] || PERIOD_TEXT["7d"];

// Year ranges ("2022 - 2023" ... current year) so new years appear automatically.
export const getYearRanges = (firstYear = 2022) => {
  const currentYear = new Date().getFullYear();
  const ranges = [];
  for (let year = firstYear; year <= currentYear; year++) {
    ranges.push({
      label: `${year} - ${year + 1}`,
      value: `${year}-${year + 1}`,
      year,
    });
  }
  return ranges;
};

// Plain calendar years, newest first.
export const getYears = (firstYear = 2022) => {
  const years = [];
  for (let year = new Date().getFullYear(); year >= firstYear; year--) {
    years.push(year);
  }
  return years;
};

// Empty value for a { startDate, endDate } date range filter.
export const NO_DATE_RANGE = { startDate: "", endDate: "" };
