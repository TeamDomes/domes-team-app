import { HANDBOOK_MODULES } from './handbook'

// Digital Budtender Training Passport — mirrors the printed booklet
// (Budtender Training Passport 9.17.26), in reading order.
// Each task is stamped by a Lead or Admin (the "DATE/MANAGER" column).
// A task with `autoModules` is stamped automatically when the employee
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
      { id: 'sys-prism', label: 'Worksight', detail: 'Create password. Enter personal data for payroll.', minutes: 5 },
      { id: 'sys-i9', label: 'I-9', detail: 'Bring required IDs to first day of work.', minutes: 0 },
      { id: 'sys-microsoft', label: 'IT Onboarding: Microsoft', detail: 'On your smartphone, download Microsoft Authenticator and Microsoft Outlook.', minutes: 5 },
      { id: 'sys-slack', label: 'IT Onboarding: Slack', detail: 'Download the Slack messaging app and create a password.', minutes: 5 },
      { id: 'sys-elevated', label: 'IT Onboarding', detail: 'Connect with Elevated Computing.', minutes: 15 },
      { id: 'sys-photo', label: 'Worksight Docs: Photo Release Form', minutes: 5 },
      { id: 'sys-availability', label: 'Worksight Docs: Availability Form', minutes: 5 },
      { id: 'sys-attendance', label: 'Worksight Docs: Attendance & Punctuality Acknowledgement', minutes: 5 },
      { id: 'sys-dutchie', label: 'Dutchie', detail: 'Set up Dutchie account.', minutes: 5 },
      { id: 'sys-metrc', label: 'Metrc', detail: 'Set up Metrc API key sync.', minutes: 5 },
    ],
  },
  {
    id: 'regulatory',
    title: 'Onboarding: Regulatory Trainings',
    color: '#7b5ea7',
    totalTime: '4 hours',
    tasks: [
      { id: 'reg-dol', label: 'NYS Department of Labor', detail: 'Video: DOL Cannabis Workforce Responsibility Training (about 38 mins).', minutes: 60, link: 'https://www.youtube.com/watch?v=LVNLTaDUQ2w', learnModule: 'tr-workforce' },
      { id: 'reg-ocm', label: 'Office of Cannabis Management', detail: 'Video: OCM Cannabis Product Safety & Responsibility Course (about 56 mins).', minutes: 60, link: 'https://www.youtube.com/watch?v=ZctmImdCdOA', learnModule: 'tr-product-safety' },
      { id: 'reg-ocm-attest', label: 'OCM Training Attestation Form', detail: 'Submit the attestation form after both OCM/DOL videos.', link: 'https://forms.office.com/pages/responsepage.aspx?id=6rhs9AB5EE2M64Dowcge5xvGEOCnMolLu97sRkXVepxUNjRGSzIwSEpaTjJLVUpLUlFCM1pQNk4zSS4u&route=shorturl' },
      { id: 'reg-harassment', label: 'Training Today: Workplace Harassment', detail: 'Training Today video, accessed through your Worksight employee portal.', minutes: 60, learnModule: 'hb-harassment' },
      { id: 'reg-violence', label: 'Training Today: Retail Workplace Violence', detail: 'Training Today video, accessed through your Worksight employee portal.', minutes: 60, learnModule: 'hb-violence' },
    ],
  },
  {
    id: 'handbook',
    title: 'Onboarding: Employee Handbook',
    color: '#1f3b57',
    totalTime: '90 mins',
    intro: 'Replaces the in-person read-through. Work through each module in the Learning Zone. Each one stamps itself when you pass its quiz.',
    tasks: [
      ...HANDBOOK_MODULES.map(m => ({ id: `hbmod-${m.id}`, label: m.title, minutes: m.minutes, learnModule: m.id, autoModules: [m.id] })),
      { id: 'reg-handbook', label: 'Employee Handbook Acknowledgment', detail: 'Signed in the Learning Zone after the last Handbook module. Stamps automatically.', learnModule: 'hb-closing', autoModules: HANDBOOK_MODULES.map(m => m.id) },
      { id: 'reg-handbook-gna', label: 'Worksight: Employee Handbook Signature', detail: 'After the acknowledgment above, sign the handbook signature page in the Worksight employee portal.', minutes: 5 },
    ],
  },
  {
    id: 'products',
    title: 'Cannabis Module: Products',
    color: '#3a7b3c',
    totalTime: '35 mins',
    intro: 'Each one stamps itself when you pass its quiz in the Learning Zone.',
    tasks: [
      { id: 'prod-flower', label: 'Flower', minutes: 5, learnModule: 'tr-flower', autoModules: ['tr-flower'] },
      { id: 'prod-vapes', label: 'Vapes', minutes: 5, learnModule: 'tr-vapes-concentrates', autoModules: ['tr-vapes-concentrates'] },
      { id: 'prod-gummies', label: 'Gummies', minutes: 5, learnModule: 'tr-edibles-more', autoModules: ['tr-edibles-more'] },
      { id: 'prod-beverages', label: 'Beverages', minutes: 5, learnModule: 'tr-edibles-more', autoModules: ['tr-edibles-more'] },
      { id: 'prod-concentrates', label: 'Concentrates', minutes: 5, learnModule: 'tr-vapes-concentrates', autoModules: ['tr-vapes-concentrates'] },
      { id: 'prod-tinctures', label: 'Tinctures', minutes: 5, learnModule: 'tr-edibles-more', autoModules: ['tr-edibles-more'] },
      { id: 'prod-topicals', label: 'Topicals', minutes: 5, learnModule: 'tr-edibles-more', autoModules: ['tr-edibles-more'] },
    ],
  },
  {
    id: 'cultivation',
    title: 'Cannabis Module: Cultivation',
    color: '#2d9e75',
    totalTime: '45 mins',
    intro: 'Each one stamps itself when you pass its quiz in the Learning Zone.',
    tasks: [
      { id: 'cult-grow', label: 'Cannabis Cultivation Process', minutes: 15, learnModule: 'tr-cultivation', autoModules: ['tr-cultivation'] },
      { id: 'cult-extract', label: 'Cannabis Extraction Processes', minutes: 15, learnModule: 'tr-extraction', autoModules: ['tr-extraction'] },
      { id: 'cult-infused', label: 'Cannabis-Infused Product Production Process', minutes: 15, learnModule: 'tr-extraction', autoModules: ['tr-extraction'] },
    ],
  },
  {
    id: 'consumption',
    title: 'Cannabis Module: Consumption Methods',
    color: '#c8a84e',
    totalTime: '35 mins',
    intro: 'Pass the Consumption Methods quiz in the Learning Zone and this whole page stamps itself. The cheat sheet is in there too.',
    tasks: [
      { id: 'con-smoking', label: 'Smoking', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-vaporizing', label: 'Vaporizing', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-edibles', label: 'Edibles', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-tinctures', label: 'Tinctures and Sublinguals', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-topicals', label: 'Topicals', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-patches', label: 'Transdermal Patches', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-dabbing', label: 'Dabbing', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-capsules', label: 'Capsules and Pills', minutes: 4, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
      { id: 'con-inhalers', label: 'Inhalers and Nebulizers', minutes: 3, learnModule: 'tr-consumption', autoModules: ['tr-consumption'] },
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

// ---------------------------------------------------------------------------
// Add-on passports. Off by default; an Admin activates them per person
// (e.g. when a Budtender starts training in the vault). Stamped like the main passport.

export interface AddOnPassport {
  id: string
  title: string
  journey: string
  color: string
  version: string
  learnModule: string // Learning Zone module that teaches it (unlocked with the passport)
  note?: string
  pages: PassportPage[]
}

export const ADDON_PASSPORTS: AddOnPassport[] = [
  {
    id: 'inventory-room',
    title: 'Inventory Room Training Passport',
    journey: 'This passport will travel with you on your Inventory Room journey.',
    color: '#2d9e75',
    version: 'Inventory Room Training Passport 5.25.26',
    learnModule: 'oj-fulfillment',
    pages: [
      { id: 'ir-start', title: 'Getting Started', color: '#2d9e75', intro: 'Make sure you select a Fulfillment register, not a sales register!', tasks: [
        { id: 'ir-signin', label: 'Sign in to Dutchie (horizon.pos.dutchie.com)' },
        { id: 'ir-register', label: 'Select fulfillment register (FF1 or FF2)' },
      ] },
      { id: 'ir-instore', title: 'In-Store Orders', color: '#2d9e75', intro: 'In-store orders are labeled "In-Store" on the receipt.', tasks: [
        { id: 'ir-is-refresh', label: 'Refresh screen & select order from Fulfillment lane' },
        { id: 'ir-is-print', label: 'Print pick ticket (Print dropdown if no auto-print)' },
        { id: 'ir-is-scan', label: 'Scan each item barcode (green highlight = correct)' },
        { id: 'ir-is-remove', label: 'Wrong item? 3 dots > Remove Item' },
        { id: 'ir-is-release', label: 'All green? Click Release' },
        { id: 'ir-is-drag', label: 'Drag order to Picked & Ready' },
      ] },
      { id: 'ir-online', title: 'Online Orders', color: '#2d9e75', intro: 'Move it back! Prevents confusion about which orders are ready.', tasks: [
        { id: 'ir-on-identify', label: 'Identify unpicked orders (no bold $ amount)' },
        { id: 'ir-on-scan', label: 'Scan & verify items (same as In-Store)' },
        { id: 'ir-on-notify', label: 'Click Notify (NOT Release) to alert customer' },
        { id: 'ir-on-back', label: 'Move order BACK to New Online Order lane' },
      ] },
      { id: 'ir-abf', title: 'Vault Maintenance: ABF — Always Be Filling', color: '#2d9e75', intro: 'A clean vault = faster fulfillment + fewer picking errors.', tasks: [
        { id: 'ir-abf-restock', label: 'Restock shelves from backstock' },
        { id: 'ir-abf-boxes', label: 'Break down empty boxes' },
        { id: 'ir-abf-trash', label: 'Remove garbage and recycling' },
        { id: 'ir-abf-clean', label: 'Keep all surfaces clean and vault tidy' },
      ] },
      { id: 'ir-refill', title: 'Refilling Product', color: '#2d9e75', intro: 'Look up product in Dutchie Backoffice > Inventory before restocking. ALWAYS update BOTH the Scan Label AND Metrc tag! Mismatched labels = compliance issues + scanning errors.', tasks: [
        { id: 'ir-ra-move', label: 'Scenario A (same Package ID): Click 3 dots on product > Move' },
        { id: 'ir-ra-qty', label: 'Scenario A: Enter quantity, select Fulfillment room' },
        { id: 'ir-ra-shelf', label: 'Scenario A: Move product to shelf' },
        { id: 'ir-rb-move', label: 'Scenario B (different Package ID): Same move process as Scenario A' },
        { id: 'ir-rb-label', label: 'Scenario B: Print new Scan Label (3 dots > Print Labels)' },
        { id: 'ir-rb-printer', label: 'Scenario B: Select Barcode label + correct printer (FF1/FF2)' },
        { id: 'ir-rb-metrc', label: 'Scenario B: Replace Metrc tag with new package ID tag' },
      ] },
    ],
  },
  {
    id: 'inventory-audit',
    title: 'Inventory Audit Training Passport',
    journey: 'This passport will travel with you on your audit journey. One category per day, each category 1x per week.',
    color: '#387dac',
    version: 'Inventory Audit Training Passport 5.25.26',
    learnModule: 'oj-audit',
    pages: [
      { id: 'ia-create', title: 'Create the Audit', color: '#387dac', tasks: [
        { id: 'ia-signin', label: 'Sign in to Dutchie Backoffice' },
        { id: 'ia-path', label: 'Products > Audits > Create Audit' },
        { id: 'ia-room', label: 'Room: select Fulfillment' },
        { id: 'ia-subcats', label: "Select today's category subcategories" },
        { id: 'ia-create-btn', label: 'Click Create' },
        { id: 'ia-displaying', label: 'Increase "Displaying" to show ALL items' },
      ] },
      { id: 'ia-print', title: 'Print the Audit', color: '#387dac', intro: 'Tip: Selecting only 4 columns cuts the printout roughly in half!', tasks: [
        { id: 'ia-actions', label: 'Actions > Print' },
        { id: 'ia-columns', label: 'Select ONLY Batch, Product Name, Expected Qty, Counted Qty' },
        { id: 'ia-print-btn', label: 'Print the audit report' },
      ] },
      { id: 'ia-count', title: 'Physical Count', color: '#387dac', tasks: [
        { id: 'ia-count-all', label: 'Count every item for each batch' },
        { id: 'ia-record', label: 'Record counts in Counted Qty column' },
        { id: 'ia-circle', label: 'Circle any discrepancies on printout' },
      ] },
      { id: 'ia-investigate', title: 'Investigate Discrepancies', color: '#387dac', tasks: [
        { id: 'ia-misplaced', label: 'Check for misplaced product (wrong bin)' },
        { id: 'ia-compare', label: 'Compare Vault vs Fulfillment quantities' },
        { id: 'ia-returns', label: 'Check returns: quarantine in Dutchie but on shelf?' },
        { id: 'ia-fix', label: 'Fix issues, update your paper count' },
      ] },
      { id: 'ia-enter', title: 'Enter Counts into Dutchie', color: '#387dac', intro: 'Always refresh before entering counts! Sales during your count will change expected quantities. Do NOT confirm discrepancies. Leave for Jennie or David.', tasks: [
        { id: 'ia-refresh', label: 'REFRESH audit page before entering!' },
        { id: 'ia-enter-qty', label: 'Enter counted quantities into Counted Qty' },
        { id: 'ia-confirm', label: 'Click Confirm for each matching item' },
        { id: 'ia-leave', label: 'Leave discrepancies UNCONFIRMED for mgmt' },
        { id: 'ia-handoff', label: 'Hand off to management to Adjust and Close' },
      ] },
    ],
  },
  {
    id: 'receiving',
    title: 'Receiving Training Passport',
    journey: 'This passport will travel with you on your receiving journey, from the delivery door to the shelf.',
    color: '#d9601a',
    version: 'Receiving Training Passport 12.30.26',
    learnModule: 'oj-receiving',
    note: 'Doesn’t match the invoice? Click SAVE, not Receive. Only David (GM) can approve it.',
    pages: [
      { id: 'rc-verify', title: 'Verify the Shipment', color: '#d9601a', intro: 'Do all of this before you sign!', tasks: [
        { id: 'rc-v-match', label: 'Match each product to its blue Metrc tag number; keep the tag with its product' },
        { id: 'rc-v-count', label: 'Count quantities and check off the manifest' },
        { id: 'rc-v-exp', label: 'Write down expiration dates' },
        { id: 'rc-v-invoice', label: 'Make sure an invoice was provided or emailed' },
        { id: 'rc-v-wrong', label: 'Wrong quantity? Correct manifest + invoice, ask for a new invoice to david@domesdispensary.com' },
        { id: 'rc-v-missing', label: 'Product not delivered? Reject the entire line, correct manifest + invoice, ask for a new invoice' },
        { id: 'rc-v-sign', label: 'Sign all copies of manifest and invoice (1 for driver, 1 for us)' },
      ] },
      { id: 'rc-metrc', title: 'Receive in Metrc', color: '#d9601a', intro: 'Account for every product, even rejected ones, before you receive the transfer.', tasks: [
        { id: 'rc-m-login', label: 'Log in to ny.metrc.com' },
        { id: 'rc-m-find', label: 'Transfers > Incoming: find and highlight the correct transfer, click Receive' },
        { id: 'rc-m-room', label: 'Enter Location (Holding or Samples) and apply to all products' },
        { id: 'rc-m-receive', label: 'Count correct? Scroll to bottom and click Receive' },
        { id: 'rc-m-adjust', label: 'Count off? Change receive quantity or Reject the line, then Receive Transfer' },
        { id: 'rc-m-rejectall', label: 'Know how to reject an entire order' },
      ] },
      { id: 'rc-excel', title: 'Excel & Scanning', color: '#d9601a', tasks: [
        { id: 'rc-e-fill', label: 'Fill out the current inventory intake page (copy vendor name from Domes Vendor list)' },
        { id: 'rc-e-amount', label: 'Get invoice amount and discounts approved by David (GM) in Slack #inventory-chat' },
        { id: 'rc-e-record', label: 'Record the approved Invoice Amount and correct the paper invoice' },
        { id: 'rc-e-scan', label: 'Scan manifest + invoice: OneDrive > Inventory Intake > current year > plus sign' },
        { id: 'rc-e-name', label: 'Rename the file from the "file name" column and save to OneDrive' },
        { id: 'rc-e-link', label: 'Test the link in the "file link" column' },
      ] },
      { id: 'rc-dutchie', title: 'Enter in Dutchie', color: '#d9601a', intro: 'Packages turn from red to green when everything is filled out.', tasks: [
        { id: 'rc-d-start', label: 'Backoffice > Receive Inventory: choose pending transfer and vendor' },
        { id: 'rc-d-id', label: 'Paste the transaction ID from Excel' },
        { id: 'rc-d-room', label: 'Choose the same room as Metrc; status is always Ready' },
        { id: 'rc-d-catalog', label: 'Rename each product to our name using Catalog product' },
        { id: 'rc-d-card', label: 'Product not found? Ask David (GM) for a product card, or an AGM if he’s not available' },
        { id: 'rc-d-exp', label: 'Verify expiration dates against the product' },
        { id: 'rc-d-strain', label: 'Flower or concentrate: verify strain' },
        { id: 'rc-d-lab', label: 'Cannabis products: Get Metrc lab results = Yes' },
        { id: 'rc-d-save', label: 'Save every package (red to green)' },
      ] },
      { id: 'rc-nonmetrc', title: 'Non-Metrc Deliveries', color: '#d9601a', tasks: [
        { id: 'rc-n-header', label: 'Receive Inventory: fill out vendor, transaction ID, room and status by hand' },
        { id: 'rc-n-item', label: 'Add item: catalog product, quantity, vendor, room, expiration date' },
        { id: 'rc-n-generate', label: 'Click Generate on Package ID, then Save item' },
      ] },
      { id: 'rc-finish', title: 'Receive, Label & Put Away', color: '#d9601a', intro: 'Never receive an order that doesn’t match the invoice unless David (GM) approves it.', tasks: [
        { id: 'rc-f-receive', label: 'Total matches the approved invoice? Click Receive' },
        { id: 'rc-f-saved', label: 'Total off? Click Save and message David (GM) with both amounts' },
        { id: 'rc-f-reload', label: 'After adjustments or David’s approval: reload, open the Saved order, re-check fields, Receive' },
        { id: 'rc-f-stickers', label: 'Print stickers: 1 per box + 2 extra' },
        { id: 'rc-f-move', label: 'Move product to the right rooms physically AND in Dutchie' },
        { id: 'rc-f-tag', label: 'Split the blue Metrc tag: large part to Fulfillment, small part to Vault' },
      ] },
    ],
  },
  {
    id: 'closing',
    title: 'Team Lead Closing SOP Training Passport',
    journey: 'This passport will travel with you on your closing journey. Nightly, after closing all registers. Start at 9:00 PM.',
    color: '#7b5ea7',
    version: 'Team Lead Closing SOP Training Passport',
    learnModule: 'oj-closing',
    note: 'BLUE bag = Tips + deposit slip · GREEN bag = Cash deposit + deposit slip',
    pages: [
      { id: 'cl-lock', title: 'Lock the Store', color: '#7b5ea7', tasks: [
        { id: 'cl-physical', label: 'Turn physical lock on front door' },
        { id: 'cl-app', label: 'Lock door from app on computer' },
      ] },
      { id: 'cl-drawers', title: 'Collect Drawers', color: '#7b5ea7', tasks: [
        { id: 'cl-stack', label: 'Bring all drawers to cash room, stack on safe in order' },
        { id: 'cl-coins', label: 'Verify coin amounts for each drawer on wall chart' },
      ] },
      { id: 'cl-tips', title: 'Process Tips', color: '#7b5ea7', intro: 'Process tips first so the Cash Recycler is free for the cash deposit!', tasks: [
        { id: 'cl-tips-bring', label: 'Bring tips (bills + coins) to cash room' },
        { id: 'cl-tips-change', label: 'Buy Change: run bills through Cash Recycler' },
        { id: 'cl-tips-total', label: 'Total: resulting bills + rejected bills + coins' },
        { id: 'cl-tips-blue', label: 'Fill out deposit slip, put tips in BLUE bag' },
        { id: 'cl-tips-recon', label: 'Enter tip amount on Daily Reconciliation Sheet' },
      ] },
      { id: 'cl-deposit', title: 'Cash Deposit', color: '#7b5ea7', intro: 'Don’t forget rejected bills and coins! They cause reconciliation discrepancies.', tasks: [
        { id: 'cl-dep-record', label: 'Record Cash Deposit amount from Reconciliation Sheet' },
        { id: 'cl-dep-calc', label: 'Calculate amount to Cash Out: Cash Deposit amount minus rejected bills minus coins' },
        { id: 'cl-dep-out', label: 'Cash Out from recycler' },
        { id: 'cl-dep-green', label: 'Fill out deposit slip, put in GREEN bag with bills, rejected bills and coins' },
      ] },
      { id: 'cl-count', title: 'Count Remaining Coin & Cash', color: '#7b5ea7', tasks: [
        { id: 'cl-count-a', label: '(a) Count rolled coins: quarters, dimes, nickels' },
        { id: 'cl-count-b', label: '(b) Total loose coins in register drawers and record on wall sheet' },
        { id: 'cl-count-c', label: '(c) Note Cash Recycler total' },
        { id: 'cl-count-enter', label: 'Enter (a), (b), (c) on Reconciliation Sheet' },
      ] },
      { id: 'cl-secure', title: 'Secure Cash Room', color: '#7b5ea7', intro: 'Safe locked + door closed BEFORE moving to front of house!', tasks: [
        { id: 'cl-safe', label: 'Lock the safe' },
        { id: 'cl-door', label: 'Close interior cash room door' },
      ] },
      { id: 'cl-foh', title: 'Front of House & Shutdown', color: '#7b5ea7', tasks: [
        { id: 'cl-jars', label: 'Put tip jars back out front' },
        { id: 'cl-bins', label: 'Green bin at each register (debit receipts)' },
        { id: 'cl-online', label: 'Bring all online orders back to vault' },
        { id: 'cl-cancel', label: 'Cancel unpicked orders from today' },
        { id: 'cl-lights', label: 'Turn off front-of-house lights' },
        { id: 'cl-restart', label: 'Restart vault computers' },
        { id: 'cl-hatch', label: 'Close hatch to vault' },
        { id: 'cl-dishwasher', label: 'Run dishwasher if needed' },
        { id: 'cl-alarm', label: 'Set alarm to Away & go home!' },
      ] },
    ],
  },
]

export const addonTasks = (p: AddOnPassport) => p.pages.flatMap(pg => pg.tasks)
