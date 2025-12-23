/**
 * Utility functions for formatting dates and times
 */

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/**
 * Get the ordinal suffix for a day (st, nd, rd, th)
 */
export const getDaySuffix = (day: number): string => {
  if (day >= 11 && day <= 13) return 'TH';
  
  switch (day % 10) {
    case 1: return 'ST';
    case 2: return 'ND';
    case 3: return 'RD';
    default: return 'TH';
  }
};

/**
 * Format a Unix timestamp to a readable date/time string
 * @param timestamp - Unix timestamp in seconds
 * @returns Formatted string like "AUG 6TH 14:00"
 */
export const formatMatchDateTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const month = MONTHS[date.getMonth()];
  const day = date.getDate();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  
  return `${month} ${day}${getDaySuffix(day)} ${hours}:${minutes}`;
};

/**
 * Parse minute from live status string
 * @param liveStatus - String like "32'", "45+2", "60+", "HT", "FT"
 * @returns Parsed minute number or 0 if not a minute
 */
export const parseMatchMinute = (liveStatus: string): number => {
  const match = liveStatus.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

/**
 * Calculate match progress as a percentage
 * @param minute - Current minute of the match
 * @param totalMinutes - Total match duration (default 90)
 * @returns Progress from 0 to 1
 */
export const calculateMatchProgress = (minute: number, totalMinutes: number = 90): number => {
  return Math.min(minute / totalMinutes, 1);
};

