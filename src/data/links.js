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
  hrManual: 'https://people.zoho.com/esyasoftholding/zp#files/orgfile-catId:848683000001985105',
  medical: 'https://people.zoho.com/esyasoftholding/zp#files/orgfile-catId:848683000004056489',
  zohoHowTo: 'https://people.zoho.com/esyasoftholding/zp#files/orgfile-catId:848683000004695294',
  learningDocs: 'https://people.zoho.com/esyasoftholding/zp#files/orgfile-catId:848683000004197751',
}

/** Policy documents on the Resources page (all hosted in Zoho People files). */
export const policyDocs = [
  { id: 'hr-manual', label: 'HR manual', description: 'Company policies and HR processes.', href: externalLinks.hrManual },
  { id: 'medical', label: 'Medical', description: 'Health cover and medical documents.', href: externalLinks.medical },
  { id: 'zoho-how-to', label: 'How to use Zoho', description: 'Guides to Zoho People.', href: externalLinks.zohoHowTo },
  { id: 'learning', label: 'Learning docs', description: 'Training and learning material.', href: externalLinks.learningDocs },
  { id: 'laptop', label: 'Laptop policy', description: 'Rules for using your company laptop.', href: externalLinks.laptopPolicy },
]

/** Tools listed on the Resources page. */
export const tools = [
  { id: 'zoho', label: 'Zoho People', description: 'Employee profile and onboarding', href: externalLinks.zoho },
  { id: 'attendance', label: 'Attendance & Leave', description: 'Apply for and track leave in Zoho', href: externalLinks.zohoAttendanceLeave },
  { id: 'holidays', label: 'Holiday calendar', description: 'Official holiday list in Zoho', href: externalLinks.zohoHolidayCalendar },
]
