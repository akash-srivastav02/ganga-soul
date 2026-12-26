export const OPERATOR_NAME = 'Genoviq Social Vision Trust'
export const OPERATOR_ADDRESS = 'Mint House, Nadesar, Varanasi'
export const ENQUIRY_PHONE_DISPLAY = '+91 91205 95762'
export const ENQUIRY_PHONE_TEL = 'tel:+919120595762'
export const ENQUIRY_WHATSAPP_BASE = 'https://wa.me/919120595762'

export type EnquiryDetails = {
  item: string
  name: string
  phone: string
  date?: string
  message?: string
}

export function buildEnquiryMessage(d: EnquiryDetails): string {
  const lines = [
    'Hello Soul of Kashi,',
    '',
    `I would like to enquire about: ${d.item}`,
    `Name: ${d.name}`,
    `Phone / WhatsApp: ${d.phone}`,
  ]
  if (d.date) lines.push(`Date: ${d.date}`)
  if (d.message) lines.push('', d.message)
  lines.push('', 'Please share the details. Thank you.')
  return lines.join('\n')
}

export function enquiryWhatsAppUrl(d: EnquiryDetails): string {
  return `${ENQUIRY_WHATSAPP_BASE}?text=${encodeURIComponent(buildEnquiryMessage(d))}`
}

export function submitEnquiry(d: EnquiryDetails): void {
  window.open(enquiryWhatsAppUrl(d), '_blank', 'noopener,noreferrer')
}
