// Digital Budtender Training Passport — mirrors the printed booklet
// (Budtender Training Passport 9.17.26), in reading order.
// Each task is stamped by a Lead or Admin (the "DATE/MANAGER" column).
// A task with `autoModule` is stamped automatically when the employee
// passes those Learning Zone modules.

export interface PassportTask {
  id: string
  label: string
  detail?: string
  minutes?: number
  link?: string // external training video / form
  learnModule?: string // in-app module that teaches this
  autoModules?: string[] // all must be passed for an automatic stamp
}

export interface PassportPage {
  id: string
  title: string
  color: string
  totalTime?: string
  intro?: string
  tasks: PassportTask[]
}

export const PASSPORT_VERSION = 'Budtender Training Passport 9.17.26'

export const PASSPORT_PAGES: PassportPage[] = [
  {
    id: 'systems',
    title: 'Onboarding: Systems',
    color: '#387dac',
    totalTime: '70 mins',
    tasks: [
      { id: 'sys-wheniwork', label: 'When I Work', detail: 'Create password. Review training schedule, submit availability and upcoming days-off requests.', minutes: 15 },
      { id: 'sys-prism', label: 'Prism', detail: 'Create password. Enter personal data for payroll.', minutes: 5 },
      { id: 'sys-i9', label: 'I-9', detail: 'Bring required IDs to first day of work.', minutes: 0 },
      { id: 'sys-microsoft', label: 'IT Onboarding: Microsoft', detail: 'On your smartphone, download Microsoft Authenticator and Microsoft Outlook.', minutes: 5 },
      { id: 'sys-slack', label: 'IT Onboarding: Slack', detail: 'Download the Slack messaging app and create a password.', minutes: 5 },
      { id: 'sys-elevated', label: 'IT Onboarding', detail: 'Connect with Elevated Computing.', minutes: 15 },
      { id: 'sys-photo', label: 'Prism Docs: Photo Release Form', minutes: 5 },
      { id: 'sys-availability', label: 'Prism Docs: Availability Form', minutes: 5 },
      { id: 'sys-attendance', label: 'Prism Docs: Attendance & Punctuality Acknowledgement', minutes: 5 },
      { id: 'sys-dutchie', label: 'Dutchie', detail: 'Set up Dutchie account.', minutes: 5 },
      { id: 'sys-metrc', label: 'Metrc', detail: 'Set up Metrc API key sync.', minutes: 5 },
    ],
  },
  {
    id: 'regulatory',
    title: 'Onboarding: Regulatory Trainings',
    color: '#7b5ea7',
    totalTime: '6 hours',
    tasks: [
      { id: 'reg-dol', label: 'NYS Department of Labor', detail: 'Video: DOL Cannabis Workforce Responsibility Training (about 38 mins).', minutes: 60, link: 'https://www.youtube.com/watch?v=LVNLTaDUQ2w', learnModule: 'tr-workforce' },
      { id: 'reg-ocm', label: 'Office of Cannabis Management', detail: 'Video: OCM Cannabis Product Safety & Responsibility Course (about 56 mins).', minutes: 60, link: 'https://www.youtube.com/watch?v=ZctmImdCdOA', learnModule: 'tr-product-safety' },
      { id: 'reg-ocm-attest', label: 'OCM Training Attestation Form', detail: 'Submit the attestation form after both OCM/DOL videos.', link: 'https://forms.office.com/pages/responsepage.aspx?id=6rhs9AB5EE2M64Dowcge5xvGEOCnMolLu97sRkXVepxUNjRGSzIwSEpaTjJLVUpLUlFCM1pQNk4zSS4u&route=shorturl' },
      { id: 'reg-harassment', label: 'Training Today: Workplace Harassment', detail: 'Video training (NYC Commission on Human Rights course, about 45 mins).', minutes: 60, link: 'https://www.nyc.gov/assets/cchr/training/english/index.html', learnModule: 'hb-harassment' },
      { id: 'reg-violence', label: 'Training Today: Retail Workplace Violence', detail: 'Video training.', minutes: 60, learnModule: 'hb-violence' },
      {
        id: 'reg-handbook', label: 'Employee Handbook Review',
        detail: 'Now done in the Learning Zone: pass every Employee Handbook module and sign the acknowledgment. Stamps automatically.',
        minutes: 90,
        autoModules: ['hb-welcome', 'hb-hiring', 'hb-pay', 'hb-conduct', 'hb-policies', 'hb-benefits', 'hb-leave', 'hb-safety', 'hb-violence', 'hb-harassment', 'hb-closing'],
      },
      { id: 'reg-handbook-gna', label: 'G&A Portal: Employee Handbook Signature', detail: 'After finishing the Handbook in the Learning Zone, sign the handbook signature page in the G&A onboarding portal (Prism).', minutes: 5 },
    ],
  },
  {
    id: 'products',
    title: 'Cannabis Module: Products',
    color: '#3a7b3c',
    totalTime: '35 mins',
    tasks: [
      { id: 'prod-flower', label: 'Flower', minutes: 5, learnModule: 'tr-flower' },
      { id: 'prod-vapes', label: 'Vapes', minutes: 5, learnModule: 'tr-vapes-concentrates' },
      { id: 'prod-gummies', label: 'Gummies', minutes: 5, learnModule: 'tr-edibles-more' },
      { id: 'prod-beverages', label: 'Beverages', minutes: 5, learnModule: 'tr-edibles-more' },
      { id: 'prod-concentrates', label: 'Concentrates', minutes: 5, learnModule: 'tr-vapes-concentrates' },
      { id: 'prod-tinctures', label: 'Tinctures', minutes: 5, learnModule: 'tr-edibles-more' },
      { id: 'prod-topicals', label: 'Topicals', minutes: 5, learnModule: 'tr-edibles-more' },
    ],
  },
  {
    id: 'cultivation',
    title: 'Cannabis Module: Cultivation',
    color: '#2d9e75',
    totalTime: '45 mins',
    tasks: [
      { id: 'cult-grow', label: 'Cannabis Cultivation Process', minutes: 15, learnModule: 'tr-cultivation' },
      { id: 'cult-extract', label: 'Cannabis Extraction Processes', minutes: 15, learnModule: 'tr-extraction' },
      { id: 'cult-infused', label: 'Cannabis-Infused Product Production Process', minutes: 15, learnModule: 'tr-extraction' },
    ],
  },
  {
    id: 'consumption',
    title: 'Cannabis Module: Consumption Methods',
    color: '#c8a84e',
    totalTime: '35 mins',
    intro: 'Cheat sheet lives in the Consumption Methods module.',
    tasks: [
      { id: 'con-smoking', label: 'Smoking', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-vaporizing', label: 'Vaporizing', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-edibles', label: 'Edibles', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-tinctures', label: 'Tinctures and Sublinguals', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-topicals', label: 'Topicals', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-patches', label: 'Transdermal Patches', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-dabbing', label: 'Dabbing', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-capsules', label: 'Capsules and Pills', minutes: 4, learnModule: 'tr-consumption' },
      { id: 'con-inhalers', label: 'Inhalers and Nebulizers', minutes: 3, learnModule: 'tr-consumption' },
    ],
  },
  {
    id: 'service',
    title: 'Customer Service Excellence 101',
    color: '#f37029',
    intro: 'Your trainer notes a real example of each skill before stamping.',
    tasks: [
      { id: 'cs-listening', label: 'Active Listening', learnModule: 'tr-customer-service' },
      { id: 'cs-empathy', label: 'Empathy', learnModule: 'tr-customer-service' },
      { id: 'cs-dialogue', label: 'Clear, Informative Dialogue', learnModule: 'tr-customer-service' },
      { id: 'cs-trust', label: 'Trustworthy', learnModule: 'tr-customer-service' },
      { id: 'cs-consistent', label: 'Consistent', learnModule: 'tr-customer-service' },
      { id: 'cs-questions', label: 'Ask the Right Questions', learnModule: 'tr-customer-service' },
      { id: 'cs-needs', label: 'Consider Individual Needs', learnModule: 'tr-customer-service' },
      { id: 'cs-options', label: 'Provide Options', learnModule: 'tr-customer-service' },
      { id: 'cs-upsell', label: 'Upselling: higher quality or better value for higher spend', learnModule: 'tr-customer-service' },
      { id: 'cs-crosssell', label: 'Cross-selling: complementary items', learnModule: 'tr-customer-service' },
      { id: 'cs-accept', label: 'Accept Choice Gracefully, No Pressure, and Gratitude', learnModule: 'tr-customer-service' },
      { id: 'cs-extra', label: 'Go the Extra Mile', learnModule: 'tr-customer-service' },
      { id: 'cs-calm', label: 'In Challenge: Stay Calm', learnModule: 'tr-customer-service' },
      { id: 'cs-solution', label: 'In Challenge: Show Understanding, Find Solution', learnModule: 'tr-customer-service' },
      { id: 'cs-appearance', label: 'Be Professional: Appearance', learnModule: 'hb-policies' },
      { id: 'cs-punctual', label: 'Be Professional: Be Punctual', learnModule: 'hb-pay' },
      { id: 'cs-equal', label: 'Be Respectful: Treat Everyone Equally', learnModule: 'tr-bias' },
      { id: 'cs-cultural', label: 'Be Respectful: Cultural Sensitivity', learnModule: 'tr-bias' },
      { id: 'cs-escalate', label: 'When to escalate to a Team Lead', detail: 'Complaint, exchange/return, orders over $500, ANY TIME YOU’RE CONFUSED!' },
    ],
  },
  {
    id: 'dutchie',
    title: 'Dutchie Proficiency',
    color: '#543c2d',
    tasks: [
      { id: 'dut-checkin', label: 'Check in guest' },
      { id: 'dut-lookup', label: 'Look up guest' },
      { id: 'dut-ready', label: 'Determine when an order is ready' },
      { id: 'dut-cart', label: 'Properly add/remove items from guest cart' },
      { id: 'dut-points-look', label: 'Look up points' },
      { id: 'dut-points-apply', label: 'Apply points' },
      { id: 'dut-promo', label: 'Add/remove a promo' },
      { id: 'dut-details', label: 'Edit guest details' },
      { id: 'dut-loyalty', label: 'Sign up a guest for loyalty' },
      { id: 'dut-notes', label: 'Using notes' },
      { id: 'dut-menu', label: 'Navigating the menu' },
      { id: 'dut-gotos', label: '2–3 “go-to’s” in each category' },
      { id: 'dut-kiosk', label: 'Refresh the kiosk' },
      { id: 'dut-cleaning', label: 'Familiarize with cleaning list' },
      { id: 'dut-downtime', label: 'Familiarize with downtime tasks' },
    ],
  },
  {
    id: 'emergency',
    title: 'Emergency Preparedness',
    color: '#d32f2f',
    tasks: [
      { id: 'em-exits', label: 'Know all exit locations', learnModule: 'tr-emergency' },
      { id: 'em-panic', label: 'Know all panic button locations', learnModule: 'tr-emergency' },
      { id: 'em-calm', label: 'In emergency: Stay calm', learnModule: 'tr-emergency' },
      { id: 'em-cooperate', label: 'In emergency: Cooperate', learnModule: 'tr-emergency' },
      { id: 'em-911', label: 'In emergency: Call 911', learnModule: 'tr-emergency' },
      { id: 'em-collect', label: 'In emergency: Collect data', learnModule: 'tr-emergency' },
      { id: 'em-control', label: 'In emergency: Control location', learnModule: 'tr-emergency' },
      { id: 'em-lead', label: 'In ANY disturbance: ALWAYS get Lead or Manager’s assistance and contact owners if not on site', learnModule: 'tr-emergency' },
    ],
  },
  {
    id: 'always-never',
    title: 'Always / Never',
    color: '#ffcb1f',
    tasks: [
      { id: 'an-review', label: 'Reviewed Always / Never with trainer', learnModule: 'oj-floor', autoModules: ['oj-floor'] },
    ],
  },
]

export const ALWAYS = ['Be On Time', 'Be a Team Player', 'Communicate Your Needs', 'Have a Sense of Humor', 'Get Back Up (when you fall down)', 'Ask Questions', 'Look For Coverage', 'Respond to Slacks', 'Follow the Handbook']
export const NEVER = ['Be Rude', 'Make Medical Claims/Promises', 'Consume on Site', 'Vape/Smoke Indoors', 'Be on Your Phone on the Sales Floor', 'Ignore a Slack']

export const RESOURCES = [
  { role: 'Co-Owner / CEO', name: 'Jennifer Dundas', email: 'jennifer@domesdispensary.com', phone: '(917) 628-1150' },
  { role: 'Co-Owner / Director of Procurement', name: 'David Tivnan', email: 'david@domesdispensary.com', phone: '(914) 619-8298' },
  { role: 'Human Resources', name: 'Mary Jean Skelly-Miller', email: 'maryjean@gnapartners.com', phone: '(845) 471-1200 x370' },
  { role: 'Shop', name: 'Domes Dispensary', email: '', phone: '845-768-3805' },
]

export const ALL_PASSPORT_TASKS = PASSPORT_PAGES.flatMap(p => p.tasks)
