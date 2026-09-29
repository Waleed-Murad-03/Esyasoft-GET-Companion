/**
 * External system links.
 * Internal URLs have NOT been provided — they are intentionally `null`.
 * Paste the real URL to activate a link; `null` renders as "Link to be configured".
 */
export const externalLinks = {
  zoho: 'https://people.zoho.com/esyasoftholding/zp',
  zohoAttendanceLeave: null,
  zohoHolidayCalendar: null,
  laptopPolicy: 'https://people.zoho.com/esyasoftholding/zp#files/orgfile-catId:848683000000272223',
}

/** Tools listed on the Resources page. */
export const tools = [
  { id: 'zoho', label: 'Zoho People', description: 'Employee profile and onboarding', href: externalLinks.zoho },
  { id: 'attendance', label: 'Attendance & Leave', description: 'Apply for and track leave in Zoho', href: externalLinks.zohoAttendanceLeave },
  { id: 'holidays', label: 'Holiday calendar', description: 'Official holiday list in Zoho', href: externalLinks.zohoHolidayCalendar },
]
