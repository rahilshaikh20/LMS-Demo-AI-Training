export const OFFICE_ADDRESS =
  'AWFIS 1st floor, Bhairava Milestone, Road No. 16, Neheru Nagar, Wagle Industrial Estate, Thane West, Thane, Maharashtra 400604'

export const contactChannels = [
  { label: 'Email', value: 'support@aiskills4you.com', href: 'mailto:support@aiskills4you.com' },
  { label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { label: 'Address', value: OFFICE_ADDRESS },
]

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE_ADDRESS)}&output=embed`
