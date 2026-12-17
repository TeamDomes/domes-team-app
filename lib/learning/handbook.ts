import type { LearningModule } from './types'

// Employee Handbook — Domes Dispensary, May 13, 2026.
// Replaces the 90-minute read-aloud review. Section numbers match the handbook.

export const HANDBOOK_VERSION = 'Employee Handbook May 13, 2026'
export const HANDBOOK_PDF = '/handbook/Domes-Employee-Handbook-2026-05-13.pdf'

export const HANDBOOK_MODULES: LearningModule[] = [
  {
    id: 'hb-welcome',
    track: 'handbook',
    title: 'Handbook Basics: At-Will, Our Story & Ethics',
    minutes: 7,
    icon: 'ti-home-heart',
    summary: 'What the handbook is, at-will employment, who G&A Partners is, our story, mission, and ethics.',
    source: 'Employee Handbook §1.1–2.6',
    sections: [
      {
        heading: 'What this handbook is',
        refs: [{ label: '§1.1 A Welcome Policy', page: 4 }],
        body: `The Employee Handbook explains the policies, procedures, and benefits of Sage Holdco Inc. d/b/a Domes Dispensary. It replaces any earlier handbooks and any verbal or written statements that conflict with it.

- The policies are **guidelines**. The Company can change, add, or remove policies at any time, with or without notice.
- **Oral statements cannot change the handbook.** If someone tells you something different from what's written, the handbook wins.
- The handbook is **not a contract**.
- If a policy ever conflicts with the law, the law applies.
- Not following Company policies can lead to discipline, up to and including termination.

> Questions about anything in here? Ask your manager. That's always the right first move.`,
      },
      {
        heading: 'At-will employment',
        refs: [{ label: '§1.2 At-Will Employment', page: 5 }],
        body: `Your employment is **at-will**: either you or the Company can end it at any time, with or without notice and with or without cause.

- Only the **Owner** can promise guaranteed or continued employment, and only **in writing, signed by the Owner**.
- The at-will policy can only be changed in writing by the Company CEO.
- Nothing in the handbook limits your rights under Section 7 of the National Labor Relations Act (for example, talking with coworkers about pay and working conditions).`,
      },
      {
        heading: 'G&A Partners (our PEO)',
        refs: [{ label: '§1.3 Important Definitions', page: 5 }],
        body: `Domes works with **G&A Partners**, a professional employer organization (PEO), to provide payroll, benefits, and HR support.

- "The Company," "we," and "us" in the handbook mean **Domes Dispensary**, your worksite employer that directs your day-to-day work.
- For benefit plan questions, the official plan documents control.
- You'll see G&A Partners named throughout the handbook as a place to report concerns, request leave, and get benefits help.`,
      },
      {
        heading: 'Our story',
        refs: [{ label: '§2.1 About the Company', page: 5 }],
        body: `The first geodesic dome was designed after World War I by Walther Bauersfeld. Buckminster Fuller later coined the term "geodesic" and popularized it in the U.S.

In 2016, musician **Joseph Stote** and his wife **Valerie** broke ground on the Domes on Rt. 28, dreaming of a community hub filled with local organic plants and produce. The plans fell through and the building sat empty, until Jennie and David came looking for a home for their dispensary. Joe said: "I always thought this would be the perfect structure to house a cannabis shop."

- Jennie and David bought the Domes on **October 1, 2024**, and broke ground the next day.
- David led construction, which was finished in **just 49 days**.
- Joe Stote passed away after a courageous battle with cancer. His spirit lives on in our ethos: **quality, community, and cannabis.**`,
      },
      {
        heading: 'Mission, vision, culture',
        refs: [{ label: '§2.2 Mission Statement', page: 6 }],
        body: `**Mission:** To elevate the cannabis experience by offering high-quality, locally sourced products in an awe-inspiring setting, consistently delivered by a caring, informed, and passionate team to cannabis enthusiasts and newcomers alike.

**Vision:** To be the gold standard in the cannabis industry, championing local producers while uniting our community in the shared appreciation of cannabis grown with care by our neighbors. The Domes experience is unmistakably enthusiastic, compassionate, joyful, and inspiring.

**Culture:** More than a team — a family rooted in honesty and kindness, transparent in how we source products and how we treat each other.`,
      },
      {
        heading: 'NY cannabis law and our Ethics Code',
        refs: [{ label: '§2.3–2.4 NY Cannabis Law, Ethics Code', page: 6 }, { label: '§2.5 Company Facilities', page: 7 }],
        body: `We operate in strict compliance with New York State law and the regulations of the **Cannabis Control Board** and the **Office of Cannabis Management (OCM)**. You're encouraged to learn them: cannabis.ny.gov/adult-use.

Our Ethics Code asks every employee to:
- **Be respectful** — stay civil even when opinions differ.
- **Be inclusive** — welcome people from all backgrounds, as teammates and as customers.
- **Be considerate** — treat others how you'd like to be treated.
- **Be honest** — pay attention to details, flag problems, ask when unsure, and own it if a mistake happens.
- **Be professional** — kind, respectful, and focused on an excellent customer experience.

Don't speak on behalf of the Company unless authorized, and treat confidential business information on a need-to-know basis.

Ethics violations can lead to discipline up to termination. Voluntarily disclosing a violation and cooperating with an investigation are taken into account.

**Where we are:** 268 Forest Hill Drive, Kingston, NY 12401 · 845-768-3805 · domesdispensary.com`,
      },
    ],
    quiz: [
      { q: 'Your coworker tells you the break policy "changed last week" but the handbook says otherwise. Which one applies?', options: ['Whatever your coworker says', 'The handbook — oral statements cannot change it', 'Whichever is more flexible', 'Neither until HR sends an email'], answer: 1, why: 'Oral statements or representations cannot supplement, change, or modify the handbook (§1.1).' },
      { q: 'What does "at-will" employment mean?', options: ['You must give 30 days\' notice to leave', 'Either you or the Company can end employment at any time, with or without cause or notice', 'You can only be let go for cause', 'Employment is guaranteed through the introductory period'], answer: 1, why: 'At-will means employment can end at any time, with or without notice or cause, by either side (§1.2).' },
      { q: 'Who can make a promise of guaranteed employment, and how?', options: ['Any Team Lead, verbally', 'G&A Partners, by email', 'Only the Owner, in writing and signed', 'Nobody, under any circumstances'], answer: 2, why: 'Only the Owner can make such promises, and only in writing signed by the Owner (§1.2).' },
      { q: 'What is G&A Partners?', options: ['Our landlord', 'A cannabis brand we carry', 'The professional employer organization (PEO) that supports payroll, benefits, and HR', 'The state regulator'], answer: 2, why: 'G&A Partners is the PEO Domes works with (§1.3).' },
      { q: 'How long did it take to build Domes Dispensary after breaking ground?', options: ['49 days', '6 months', '1 year', '90 days'], answer: 0, why: 'David spearheaded construction and completed it in just 49 days (§2.1).' },
      { q: 'Under the Ethics Code, what should you do if you make a mistake?', options: ['Fix it quietly so no one finds out', 'Be honest about it', 'Wait to see if anyone notices', 'Ask a coworker to cover it'], answer: 1, why: '"Be honest": pay attention to details, flag problems, ask questions, and be honest if a mistake happens (§2.4).' },
    ],
  },

  {
    id: 'hb-hiring',
    track: 'handbook',
    title: 'Hiring, Orientation & Accommodations',
    minutes: 8,
    icon: 'ti-id-badge-2',
    summary: 'Your first 90 days, I-9, conflicts of interest, workplace relationships, parking, and how to request an accommodation.',
    source: 'Employee Handbook §3.1–3.10',
    sections: [
      {
        heading: 'Your Introductory Period',
        refs: [{ label: '§3.1–3.2 Introductory Period, I-9', page: 7 }],
        body: `Your **first 90 days** are an Introductory Period. It's a time for us to train you and see how you adjust to the job — and for you to decide if the job is a good fit.

- You **start accruing PTO on day one**, but new and rehired employees can't **take** PTO until the Introductory Period ends (except where NY Sick Leave law allows).

**I-9 / employment authorization:** complete Section 1 of Form I-9 on your **first day of paid work**, and show acceptable identity/work-authorization documents **no later than the third business day** after you start.`,
      },
      {
        heading: 'Conflicts of interest and gifts',
        refs: [{ label: '§3.3 Conflicts of Interest', page: 8 }],
        body: `Always act in the Company's best interest. Don't use your position — or our relationships with vendors, customers, or visitors — for private gain for yourself or your family.

- A conflict of interest exists when your outside interests (financial or personal) interfere with the Company's interests or your duties.
- **No gifts, favors, entertainment, payments, or loans** from customers, vendors, suppliers, or contractors **without prior approval** from your supervisor or the CEO.
- Not sure if something's a conflict? Ask your manager.
- If you become aware of a potential conflict, tell your manager promptly (or the next-level manager / G&A Partners if your manager is involved). Retaliation for reporting is prohibited.

> Brand reps visit us all the time. Free product or swag from a vendor counts as a gift — check with your Lead or the CEO before accepting.`,
      },
      {
        heading: 'Relationships at work',
        refs: [{ label: '§3.4 Employee Relationship Policy', page: 8 }],
        body: `Friendships and relationships between coworkers aren't prohibited, but there are boundaries:

- During working time and in work areas, keep it professional.
- **No physical contact that a reasonable person would find inappropriate** anywhere on Company premises, on or off the clock.
- Off-duty conduct is generally private — unless it creates problems at work.
- Any **Executive, Manager, Assistant Manager, Team Lead, or Senior Team Lead** must **disclose** a romantic or sexual relationship with a coworker to their supervisor or the CEO so any conflict can be addressed.
- If a reasonable solution to a conflict is refused, that refusal is treated as a voluntary resignation.`,
      },
      {
        heading: 'Job descriptions, training, parking',
        refs: [{ label: '§3.5–3.6 Job Descriptions, Training', page: 9 }, { label: '§3.7 Employee Parking', page: 10 }],
        body: `- **Job descriptions** are an outline. Business needs may require duties outside your written description. Ask your manager for a copy if you don't have one.
- **Training** in your first days covers cannabis production, product knowledge and safety, customer service, implicit bias, and cannabis workforce responsibility (that's the Training track in this Learning Zone).
- **Parking** is free in designated employee areas during your shift. Park in customer spots only if you're shopping off-duty. Fire-lane and accessible-space violators get police citations.

> **Cannabis and alcohol may not be used anywhere on Company premises — including the parking lot.**

Employee parking: enter via the rear of the building, then walk the path to the back door.`,
      },
      {
        heading: 'Accommodations',
        refs: [{ label: '§3.8 Disability', page: 10 }, { label: '§3.9 Pregnancy', page: 10 }, { label: '§3.10 Religious', page: 11 }],
        body: `Domes provides reasonable accommodations so qualified employees can do the essential functions of their job, unless it would cause undue hardship.

**Disability (ADA):** tell your manager. You may be asked why you need it, what you're proposing, and how it helps. We'll have an interactive conversation; medical information stays confidential.

**Pregnancy, childbirth & related conditions (PWFA):** examples include extra breaks for restroom, food, water, and rest; seating; schedule changes; closer parking; light duty; and more. **No medical documentation** is required when the need is obvious, already known, for presumptively reasonable requests (extra restroom/water/food breaks, seating), or for lactation.

**Religious accommodation (Title VII):** make the request with your manager; we'll explore options that resolve the conflict between your beliefs and work requirements.

For all accommodations: you're encouraged to suggest what would help, the Company may offer an alternative that works, and **retaliation for asking is prohibited**.`,
      },
    ],
    quiz: [
      { q: 'How long is the Introductory Period?', options: ['30 days', '60 days', '90 days', '6 months'], answer: 2, why: 'The first ninety (90) days of employment are the Introductory Period (§3.1).' },
      { q: 'When does PTO start accruing for a new hire?', options: ['Immediately, on day one', 'After 90 days', 'After 6 months', 'January 1st'], answer: 0, why: 'Accrual begins immediately, but PTO can\'t be taken until the Introductory Period ends, except as NY Sick Leave law allows (§3.1).' },
      { q: 'A vendor rep offers you a free vape to try. What should you do?', options: ['Accept it — it\'s a perk of the job', 'Get prior approval from your supervisor or the CEO before accepting', 'Accept it but don\'t tell anyone', 'Accept it only if it\'s worth under $50'], answer: 1, why: 'Gifts or favors from vendors require prior approval from your supervisor or the CEO (§3.3).' },
      { q: 'Which employees must disclose a romantic relationship with a coworker?', options: ['Nobody', 'Everyone', 'Executives, Managers, Assistant Managers, Team Leads, and Senior Team Leads', 'Only part-time employees'], answer: 2, why: 'Anyone in a supervisory/lead role must disclose to their supervisor or the CEO (§3.4).' },
      { q: 'Can you consume cannabis in the Domes parking lot after your shift?', options: ['Yes, once you\'re off the clock', 'Yes, in your own car', 'No — cannabis and alcohol may not be used anywhere on Company premises, including the parking lots', 'Only on weekends'], answer: 2, why: 'Cannabis and alcohol may not be used anywhere on Company premises, including parking lots (§3.7).' },
      { q: 'A pregnant employee asks for a stool at the register. Does she need a doctor\'s note?', options: ['Yes, always', 'No — seating is a presumptively reasonable request that doesn\'t require documentation', 'Only if she\'s full-time', 'Only after 90 days'], answer: 1, why: 'Seating, extra restroom/food/water breaks are presumptively reasonable; no medical documentation required (§3.9).' },
    ],
  },

  {
    id: 'hb-pay',
    track: 'handbook',
    title: 'Attendance, Time & Pay',
    minutes: 9,
    icon: 'ti-clock-dollar',
    summary: 'Calling out, recording your time, paydays, overtime, meal periods and breaks, and your right to discuss wages.',
    source: 'Employee Handbook §4.1–4.8 and NY Wage & Hour Policies',
    sections: [
      {
        heading: 'Classifications',
        refs: [{ label: '§4.2 Employment Classifications', page: 12 }],
        body: `- **Non-exempt** employees (most of us) are paid hourly and earn **overtime for hours over 40 in a workweek**.
- **Exempt** employees are salaried and not overtime-eligible.
- **Full-time** = regularly scheduled **at least 30 hours/week**. **Part-time** = less than 30.

You'll be told your classification at hire and if it changes. Classifications don't change at-will status.`,
      },
      {
        heading: 'Attendance and calling out',
        refs: [{ label: '§4.3 Attendance', page: 12 }],
        body: `Be on time and ready to work when your shift starts. Lateness and absences put a burden on your teammates.

For any absence, lateness, or early departure:
- **Call** your manager — or the CEO if your manager isn't available. **Telling anyone else doesn't count.**
- Give notice **at least two hours before your shift**, except in emergencies. If you can't call, have someone call for you.
- **3+ consecutive days** out sick or injured: bring proof of a physician's care and a **Fitness for Duty release** before returning.
- Use earned PTO for absences unless another policy applies (leave of absence, bereavement, jury duty).

> **No-call/no-show for two or more consecutive days = the Company assumes you've voluntarily resigned.**`,
      },
      {
        heading: 'Workweek, payday, and recording time',
        refs: [{ label: '§4.4–4.5 Workweek, Recording Time', page: 13 }, { label: 'NY Pay Period', page: 50 }],
        body: `- The payroll **workweek runs Monday through Sunday**.
- **Payday is every Friday** for the week that ended the previous Sunday. If payday lands on a holiday, you're paid the day before.
- Standard full-time day: 8 paid hours plus at least a 30-minute unpaid lunch.

Recording time:
- Record when you **actually start**, **stop for a meal**, **return from a meal**, and **stop at the end of the day**. Breaks under 20 minutes don't need to be recorded.
- **Never record time for anyone else.**
- **Never work "off the clock."** If anyone — including a supervisor — tells you to, notify the CEO. You won't be penalized for reporting.
- Corrections to time records must be initialed by both you and your manager.
- Falsifying time records can lead to termination.`,
      },
      {
        heading: 'Paychecks and deductions',
        refs: [{ label: '§4.6–4.8 Direct Deposit, Deductions, Expenses', page: 14 }],
        body: `- Direct deposit is encouraged and set up during onboarding.
- Required deductions include federal/state income tax, Social Security & Medicare, and other legally required items.
- **Review every paycheck.** Report errors to your manager right away — improper deductions are corrected no later than your next payday, and you won't be retaliated against for reporting.
- **Business expenses** need advance manager approval, receipts, and an expense report submitted **within 60 days**.`,
      },
      {
        heading: 'Overtime, meals and breaks',
        refs: [{ label: 'NY Meal Periods & Breaks', page: 48 }, { label: 'NY Overtime', page: 49 }],
        body: `**Overtime:** non-exempt employees earn **1.5× regular pay** for hours worked over 40 in a payroll week. **Overtime must be approved in advance** by your supervisor — working unapproved overtime is a policy violation. PTO and holidays don't count as hours worked for overtime.

**Meal periods (NY):**
- Work **6+ hours** → a **30-minute unpaid** meal break. **Clock out** for it.
- Usually taken after the first 3–4 hours; coordinate timing with your supervisor.
- Shifts from before 11 a.m. to after 7 p.m. get an additional 20-minute meal period between 5 and 7 p.m.

**Paid 15-minute rest breaks** (no need to clock out):
- 6 hours or less: none · **8 hours: one** · **10+ hours: two** (plus another for every 4 hours beyond 10)
- Breaks are scheduled by your manager. Tell your manager and coworkers when you go so the floor is covered.
- Take breaks in the break area, outside away from main entrances, or in your car.
- If you can't take a scheduled meal period, tell your manager.`,
      },
      {
        heading: 'Talking about pay',
        refs: [{ label: 'NY Wage Disclosure Protection', page: 51 }],
        body: `Under New York law, **you may ask about, discuss, or disclose your own wages or coworkers' wages.** No one will be retaliated against for doing so.

The exception: if you have access to other people's pay **as part of your job** (like payroll), you can't share it with people who aren't authorized, except in a formal complaint or investigation.

Report wage discrimination or retaliation concerns to G&A Partners.`,
      },
    ],
    quiz: [
      { q: 'You wake up sick and can\'t make your 2 p.m. shift. What\'s the correct way to call out?', options: ['Text a coworker to tell the Lead', 'Post in Slack whenever you get a chance', 'Call your manager (or the CEO if your manager is unavailable), at least 2 hours before your shift', 'Just don\'t show up; you have PTO'], answer: 2, why: 'You must call your manager or, if unavailable, the CEO, at least two hours before your shift. Notifying anyone else is not adequate (§4.3).' },
      { q: 'What happens after two consecutive days of no-call/no-show?', options: ['A verbal warning', 'The Company assumes you voluntarily resigned', 'You lose a day of PTO', 'Nothing, if you have a good excuse later'], answer: 1, why: 'Failing to report for 2+ consecutive days without notice is treated as a voluntary resignation (§4.3).' },
      { q: 'When is payday?', options: ['Every other Wednesday', 'The 1st and 15th', 'Every Friday, for the week ending the previous Sunday', 'Every Monday'], answer: 2, why: 'All employees are paid weekly on Friday for the workweek ending the previous Sunday (§4.4).' },
      { q: 'Your Lead asks you to finish restocking after you clock out "real quick." What should you do?', options: ['Do it — it\'s only 10 minutes', 'Stay clocked in (or clock back in) — never work off the clock — and tell the CEO if asked to', 'Do it and add the time next week', 'Ask a coworker to clock you in'], answer: 1, why: 'Working "off the clock" is prohibited; report such directions to the CEO. You won\'t be penalized (§4.5).' },
      { q: 'You\'re scheduled for an 8-hour shift. What breaks do you get?', options: ['One 30-minute unpaid meal and one paid 15-minute break', 'Two paid 15-minute breaks only', 'No breaks', 'One paid hour-long lunch'], answer: 0, why: '6+ hours earns a 30-minute unpaid meal (clock out); an 8-hour shift includes one paid 15-minute rest break (NY Meal Periods).' },
      { q: 'Can you work overtime if the store is busy and nobody\'s around to ask?', options: ['Yes, the extra pay is automatic', 'No — overtime must be approved in advance by your supervisor', 'Yes, but only up to 2 hours', 'Only on holidays'], answer: 1, why: 'Non-exempt employees cannot work overtime without advance supervisor approval (NY Overtime).' },
      { q: 'Is it OK to talk with a coworker about how much you each make?', options: ['No, pay is confidential', 'Yes — NY law protects your right to discuss wages', 'Only with a manager present', 'Only after a year of employment'], answer: 1, why: 'Domes will not prohibit you from inquiring about, discussing, or disclosing wages (Wage Disclosure Protection).' },
    ],
  },

  {
    id: 'hb-conduct',
    track: 'handbook',
    title: 'Conduct, Discipline & Leaving',
    minutes: 7,
    icon: 'ti-scale',
    summary: 'Standards of conduct, the open-door process, how discipline works, outside jobs, and resigning the right way.',
    source: 'Employee Handbook §5.1–5.8',
    sections: [
      {
        heading: 'Standards of conduct',
        refs: [{ label: '§5.1 Standards of Conduct', page: 17 }],
        body: `By working here, you agree to follow our rules. Some common-sense examples of conduct that can lead to discipline, up to immediate termination:

- Violating handbook policies
- Possessing, using, selling, or distributing illegal drugs; being under the influence of alcohol at work
- Inaccurate reporting of hours (yours or anyone else's)
- Knowingly giving inaccurate or misleading information on Company documents
- Taking or destroying Company property
- Weapons or hazardous materials without authorization
- Fighting with or harassing a coworker, vendor, or customer
- Disclosing trade secrets or confidential information (sales records, customer lists, plans)
- Refusing to follow directions, perform job tasks, or follow safety rules
- Excessive tardiness or absences
- Smoking in non-designated areas
- Working unauthorized overtime
- Soliciting coworkers during working hours
- Not following the dress policy
- Obscene or harassing language
- Gambling on premises
- **Lending keys or keycards to unauthorized people**`,
      },
      {
        heading: 'Open door',
        refs: [{ label: '§5.2 Open Door', page: 18 }],
        body: `Have a concern about something at work? Bring it to your **manager** first, at a time and place where they can really listen. Most problems get resolved informally.

If you've already raised it and didn't get a good response — or if your manager **is** the problem — go to **Human Resources or upper-level management**. Describe the problem, who's involved, what you've tried, and any solution you'd suggest.`,
      },
      {
        heading: 'Performance and discipline',
        refs: [{ label: '§5.3–5.5 Arrests, Reviews, Discipline', page: 18 }],
        body: `When performance or conduct falls short, the Company will try, where appropriate, to give you a chance to fix it.

**Progressive discipline** (when appropriate): **verbal warning → one or more written warnings → demotion, transfer, forced leave, or termination.**

But because employment is at-will, the Company **isn't required** to follow those steps. It can go straight to a written warning, demotion, or termination when it deems that appropriate. Your manager will try to let you respond to any disciplinary action.

Criminal activity, on or off the job, may result in suspension or termination. Being unable to report to work as scheduled can lead to discipline or be treated as job abandonment.`,
      },
      {
        heading: 'Outside jobs',
        refs: [{ label: '§5.6 Outside Employment', page: 19 }],
        body: `You may have another job as long as it:
- is **not with a direct competitor**,
- doesn't hurt your work here (attendance, performance, availability), and
- doesn't create a conflict of interest.

Domes may adjust schedules based on business needs.`,
      },
      {
        heading: 'Leaving Domes',
        refs: [{ label: '§5.7–5.8 Resignation, Verification', page: 19 }],
        body: `**Resigning:** please give **at least two weeks' notice, in writing.** It gives the team time to cover your shifts. (Your PTO payout and DomeZapp points depend on it — see Benefits and the DomeZapp module.)

Voluntary termination also includes being absent **more than two consecutive workdays without notice** or not returning after an approved leave.

**Return of property:** before your last day or within **two days** after, return everything — ID cards, keys, access cards, job notes, equipment — and all Confidential Information.

**Employment verification** requests go to **G&A Partners**. We confirm dates, title, and pay (where legal) **only with your written authorization.**`,
      },
    ],
    quiz: [
      { q: 'A friend asks to borrow your key to grab something from the store after hours. What\'s the policy?', options: ['OK if you trust them', 'OK if a Lead says yes by text', 'Lending keys or keycards to unauthorized people is a conduct violation', 'OK during business hours only'], answer: 2, why: 'Lending keys or keycards to unauthorized persons is listed as inappropriate conduct (§5.1).' },
      { q: 'You have a concern and your manager IS the problem. Where do you go?', options: ['Post about it on social media', 'Human Resources or upper-level management', 'Nowhere — you have to go through your manager', 'A customer'], answer: 1, why: 'If your manager is the source of the problem, present your concerns to HR or upper-level management (§5.2).' },
      { q: 'What\'s the usual order of progressive discipline?', options: ['Termination → written → verbal', 'Verbal warning → written warning(s) → demotion/transfer/leave/termination', 'Written warning only', 'Suspension → verbal → written'], answer: 1, why: 'Management will generally give a verbal warning, then written warnings, then further action (§5.5) — though it isn\'t required to.' },
      { q: 'Can you work a second job at another dispensary down the road?', options: ['Yes, any job is fine', 'No — outside employment can\'t be with a direct competitor', 'Yes, if it\'s part-time', 'Only on your days off'], answer: 1, why: 'Outside employment is allowed as long as it is not with a direct competitor and doesn\'t interfere (§5.6).' },
      { q: 'How much notice should you give when resigning?', options: ['None', '24 hours', 'At least two weeks, in writing', 'One month, verbally'], answer: 2, why: 'The Company requests at least two weeks\' notice, and all resigning employees are asked to give written notice (§5.7).' },
      { q: 'A bank calls asking to verify your job. Who handles it?', options: ['Whoever answers the phone', 'G&A Partners, and only with your written authorization', 'Your Team Lead', 'Nobody — we never verify'], answer: 1, why: 'Requests go to G&A Partners; the Company only provides info with your written authorization (§5.8).' },
    ],
  },

  {
    id: 'hb-policies',
    track: 'handbook',
    title: 'Workplace Policies',
    minutes: 9,
    icon: 'ti-shield-lock',
    summary: 'Appearance, confidential info, technology, security, social media, phones, the media, and speaking up.',
    source: 'Employee Handbook §6.1–6.12',
    sections: [
      {
        heading: 'Solicitation and distribution',
        refs: [{ label: '§6.1 Non-solicitation', page: 20 }],
        body: `- **No soliciting coworkers during working time** (selling things, collecting money, seeking support for an organization). It's OK on breaks when the other person is also on a break.
- **No handing out non-work materials in working areas** at any time. Break rooms and parking lots aren't working areas.
- Non-employees may never distribute materials on our premises.
- This doesn't limit your right to discuss terms and conditions of employment.`,
      },
      {
        heading: 'Privacy, whistleblowing, and security',
        refs: [{ label: '§6.2–6.3 Privacy, Whistleblower', page: 20 }, { label: '§6.8 Security', page: 23 }],
        body: `**Company property** — lockers, phones, computers, tablets, desks, vehicles — can be **inspected at any time** without notice. You should have **no expectation of privacy** there, and the Company isn't responsible for personal items left in lockers.

**Whistleblower policy:** if you see something illegal or dishonest (for example, charging customers for products they didn't get), tell your immediate manager. You don't have to investigate it yourself. The Company **will not retaliate** against a whistleblower; if you believe you're being retaliated against, contact **G&A Partners** immediately. Knowingly making false accusations is itself a violation.

**Security:** lock up when leaving; report lost or stolen keys immediately; **never discuss our alarms, security systems, or passwords** with anyone outside the Company; and report suspicious behavior by employees, customers, or guests right away.`,
      },
      {
        heading: 'Personal appearance',
        refs: [{ label: '§6.4 Personal Appearance', page: 21 }],
        body: `Keep a neat, clean, professional appearance.

- Clothing and accessories (including jewelry and tattoos) **can't display offensive, political, harassing, or discriminatory** words or images. You may be asked to change or cover them.
- **No heavily scented perfumes, colognes, or lotions** — they can trigger allergies, migraines, and breathing problems.
- **Visibly display your Domes ID badge at all times at work.**

Need an accommodation for religious, disability, or other protected reasons? Talk to your manager.`,
      },
      {
        heading: 'Confidential information and technology',
        refs: [{ label: '§6.5–6.6 Confidential Info, Computer Security', page: 22 }, { label: '§6.7 Company Technology', page: 23 }],
        body: `You're responsible for protecting Confidential Information, including:
- sales lists and upcoming events or programs
- personnel records and official complaints
- vendor accounts and **all financial data** (sales volumes, margins, costs)
- marketing plans, new locations before they're public
- information from **any** of our computer/software systems
- credit card information
- **alarm, security, safe codes, passwords, and log-ins**

**Company technology** (email, phones, computers, CCTV, key fobs, the network) is for business use. The Company may monitor it at any time — **don't use Company systems for anything you want kept private.** Never share your passwords, and never try to access someone else's account.

Nothing here stops you from discussing wages or working conditions, or from reporting to a government agency.`,
      },
      {
        heading: 'Social media',
        refs: [{ label: '§6.9 Social Media', page: 24 }],
        body: `The same rules apply online as at work — no harassment, discrimination, or leaking confidential info.

- **Prior written approval from the CEO** is required before posting Company-related content.
- When you promote our products, disclose that you work at Domes. Don't present yourself as a Company spokesperson; speak in the first person, and consider a disclaimer that views are your own.
- **No personal social media on working time** or on Company computers/networks. Don't use your Domes email to sign up for personal accounts.
- The Company owns all business social media accounts and their content.
- **If you're contacted for comment about Domes, don't respond — direct it to the CEO.**`,
      },
      {
        heading: 'Phones, personal data, and the media',
        refs: [{ label: '§6.10–6.12 Phones, Data, Third Parties', page: 26 }],
        body: `**Phones (§6.10):** personal cell phones may be used **during meal or rest breaks only**, except in an emergency. Company phones are for business, though a manager may allow personal use in exceptional circumstances. Give close contacts the **store number (845-768-3805)** so they can reach you in an emergency while your phone is put away.

**Personal data:** keep your address, phone, and tax withholding current through the employee portal (eapeo.com/portal-login), or you could miss benefits or your W-2.

**Third parties and the media:** lawyers, reporters, former employees, or law enforcement may contact you about the Company. **The CEO is the only person authorized to make public statements.** Refer every media inquiry to the CEO.`,
      },
    ],
    quiz: [
      { q: 'Which of these is OK to wear on shift?', options: ['A T-shirt with a political slogan', 'A strong cologne', 'Neat, clean clothes with your Domes ID badge visible', 'A jacket that covers your ID badge'], answer: 2, why: 'Appearance must be neat and clean, without political/offensive images or heavy scents, and your ID badge must be visible at all times (§6.4).' },
      { q: 'A friend asks what the safe code is "just out of curiosity." What do you do?', options: ['Tell them — they\'re a friend', 'Never share it — alarm, security, safe codes and passwords are Confidential Information', 'Give them half of it', 'Tell them after your shift'], answer: 1, why: 'Safe codes, alarm and security details, and passwords are Confidential Information (§6.5, §6.8).' },
      { q: 'A local reporter walks in and asks you about the new store plans. What\'s the right response?', options: ['Give them a quick quote', 'Say "no comment"', 'Don\'t comment and refer them to the CEO', 'Ask a coworker to talk to them'], answer: 2, why: 'The CEO is the only person authorized to issue public statements; refer media to the CEO (§6.9, §6.12).' },
      { q: 'When can you use your personal phone at work?', options: ['Anytime there are no customers', 'During meal or rest breaks only (or in an emergency)', 'Only for music on the floor', 'Whenever your Lead isn\'t looking'], answer: 1, why: 'Personal cell phones may be used during meal or rest breaks only, except in an emergency (§6.10).' },
      { q: 'You want to post a photo of a new product display on your personal Instagram. What do you need first?', options: ['Nothing', 'A coworker\'s OK', 'Prior written approval from the CEO', 'To tag the brand'], answer: 2, why: 'Prior written approval from the CEO is required before posting Company-related content (§6.9).' },
      { q: 'You notice a coworker charging customers for items they didn\'t receive. What does the whistleblower policy say?', options: ['Investigate it yourself first', 'Report it to your immediate manager — you\'re protected from retaliation', 'Ignore it unless it happens again', 'Confront the coworker on the sales floor'], answer: 1, why: 'Report illegal or dishonest activity to your immediate manager; the whistleblower isn\'t responsible for investigating and is protected from retaliation (§6.3).' },
    ],
  },

  {
    id: 'hb-benefits',
    track: 'handbook',
    title: 'PTO, Holidays & Your Discount',
    minutes: 8,
    icon: 'ti-gift',
    summary: 'How PTO accrues and is requested, paid holidays, the employee discount and its limits, and insurance/EAP basics.',
    source: 'Employee Handbook §7.1–7.7',
    sections: [
      {
        heading: 'Paid Time Off (PTO)',
        refs: [{ label: '§7.1 Paid Time Off', page: 26 }],
        body: `PTO combines vacation, sick, and personal time into one bank. You're responsible for managing it.

**Accrual** starts your first day and is credited weekly with payroll:
- **Part-time:** **1 hour for every 30 hours worked**, up to a **40-hour** cap.
- **Full-time** (by years of service):
  - Start through end of year 5: **2.31 hrs/week = 15 days (120 hrs)/year**
  - Through year 10: **3.08 hrs/week = 20 days (160 hrs)/year**
  - After 10 years: **3.85 hrs/week = 25 days (200 hrs)/year**
- When you hit your cap, you stop earning until you use some. Balances **carry over** into the new year.

**Requesting PTO:** use hourly increments, request through the Company's web portal, and give **14 days' notice** — unless it's for an unexpected illness or emergency. **All PTO must be approved in advance by your manager.**

**When you leave:** accrued unused PTO is paid out if you **gave two weeks' notice, worked the two weeks, and are in good standing.** You can't use PTO during your notice period. PTO used before it was accrued is deducted from your final check.`,
      },
      {
        heading: 'Holidays',
        refs: [{ label: '§7.2 Holidays', page: 28 }],
        body: `**Seven holidays** each year (full- and part-time): **Memorial Day, Juneteenth, Independence Day, Labor Day, MLK Jr. Day, New Year's Day, and Christmas Eve.** Hourly employees who work these days earn **1.5× their regular rate.**

**Two paid holidays:** **Thanksgiving Day and Christmas Day** — full-time employees are paid 8 hours, part-time 4.

- **You must work the day before and the day after** a holiday to receive holiday pay.
- A holiday that falls during your vacation counts as a holiday, not PTO.
- No holiday pay while on leave, layoff, or short-term disability.`,
      },
      {
        heading: 'Your employee discount',
        refs: [{ label: '§7.3 Employee Discounts', page: 28 }],
        body: `- **30% off** all cannabis products · **40% off** accessories
- Show your registered agent card when buying.
- **Purchases only after your shift.**
- **No employee holds** of any kind.
- **A manager must complete your sale** — you can never ring up your own purchase.
- **Daily limit:** same as the state transaction limit — **3 oz. flower / 24 grams concentrate.**

> **Discount abuse is taken very seriously.** That means buying for someone else and getting paid back, buying to resell, letting someone else pay for "your" discounted items, or having a non-employee put product on hold for you to buy later.`,
      },
      {
        heading: 'Bereavement, insurance, workers\' comp, EAP',
        refs: [{ label: '§7.4–7.6 Bereavement, Health, Workers’ Comp', page: 29 }, { label: '§7.7 EAP', page: 30 }],
        body: `**Bereavement:** full-time employees get up to **3 days of unpaid leave** for a death in the immediate family, within three months. You can use PTO to be paid.

**Health insurance:** plan details and enrollment are on the Employee Portal via **Worksight**. Questions: Benefits at **G&A Partners**.

**Workers' compensation:** if you're hurt on the job — **no matter how slightly** — report it to your manager **immediately** and fill out an accident report. Late reporting can jeopardize your claim. You'll need a medical release to return.

**Employee Assistance Program (EAP):** free, confidential counseling for you and immediate family (after the plan's waiting period). Contact **The Work Place at 845-483-5150** or the **24-hour crisis line at 1-800-724-0917**. Using it won't affect your job or promotions, and the Company isn't told.`,
      },
    ],
    quiz: [
      { q: 'How much PTO does a part-time employee earn?', options: ['1 hour per 30 hours worked, up to 40 hours', '1 hour per 40 hours worked, unlimited', '5 days a year', 'None'], answer: 0, why: 'Part-time employees earn 1 hour for every 30 hours worked, capped at 40 hours (§7.1).' },
      { q: 'How much notice is needed for planned PTO?', options: ['24 hours', '14 days, with manager approval in advance', '30 days', 'None'], answer: 1, why: 'PTO requires fourteen days\' notice unless it\'s for unexpected illness or emergency, and must be approved in advance (§7.1).' },
      { q: 'What do you need to do to receive holiday pay?', options: ['Nothing', 'Work the day before and the day after the holiday', 'Request it 30 days ahead', 'Be full-time'], answer: 1, why: 'Employees must work the day prior and after a holiday to receive holiday pay (§7.2).' },
      { q: 'You want to buy a pre-roll pack with your discount. Which is correct?', options: ['Ring it up yourself during a slow moment', 'Buy it after your shift, with a manager completing the sale', 'Put it on hold for later', 'Have your friend pay with your discount'], answer: 1, why: 'Employees may purchase only after their shifts, sales must be completed by a manager, and holds aren\'t allowed (§7.3).' },
      { q: 'Your friend hands you $40 and asks you to buy them an eighth with your discount. This is…', options: ['Fine — it\'s your discount', 'Discount abuse (purchasing on behalf of others for reimbursement)', 'OK once a month', 'OK if they\'re over 21'], answer: 1, why: 'Buying on behalf of others for reimbursement is Example 1 of discount abuse (§7.3).' },
      { q: 'You slice your finger on a box cutter. It\'s minor. What should you do?', options: ['Ignore it', 'Report it to your manager immediately and fill out an accident report', 'Mention it at your next review', 'Only report it if you need a doctor'], answer: 1, why: 'Report any on-the-job injury immediately, no matter how slight (§7.6).' },
      { q: 'What does the employee discount give you on accessories?', options: ['20% off', '30% off', '40% off', '50% off'], answer: 2, why: 'Cannabis products are 30% off; accessories are 40% off (§7.3).' },
    ],
  },

  {
    id: 'hb-leave',
    track: 'handbook',
    title: 'Leave & Time Away',
    minutes: 8,
    icon: 'ti-calendar-heart',
    summary: 'NY Paid Sick Leave, prenatal leave, Paid Family Leave, disability, jury duty, voting, military, and other protected leave.',
    source: 'Employee Handbook §7.8–7.10 and NY Benefits Policies',
    sections: [
      {
        heading: 'Paid Sick Leave (NY)',
        refs: [{ label: 'NY Paid Sick Leave', page: 51 }],
        body: `All employees are eligible. Sick leave is part of your PTO bank — **not an additional amount**.

You can use it for:
- your own or a family member's mental or physical illness, injury, or health condition, diagnosis, care, or preventive care
- needs related to domestic violence, a family offense, sexual offense, stalking, or human trafficking (shelter services, safety planning, legal help, court, relocating, enrolling kids in a new school, etc.)

Rules:
- Use up to **40 hours per leave year** (your work anniversary year); unused hours carry over but the 40-hour usage limit stays.
- **Minimum increment: 4 hours.**
- Give reasonable notice if foreseeable; otherwise as soon as practical.
- **3+ consecutive days** may require reasonable documentation — it does **not** need to explain the nature of the illness.
- Details are kept confidential. Unused sick leave isn't paid out at termination.`,
      },
      {
        heading: 'Prenatal leave and Paid Family Leave',
        refs: [{ label: 'NY Paid Prenatal Leave & Paid Family Leave', page: 53 }],
        body: `**Paid Prenatal Personal Leave:** **20 hours** in any 52-week period for pregnancy-related health care (exams, monitoring, testing, provider discussions). Hourly increments, **no documentation required**, in addition to sick leave.

**NY Paid Family Leave (PFL)** — job-protected, paid time off to:
- bond with a new child (birth, adoption, foster) in the first 12 months,
- care for a family member with a serious health condition, or
- help when a family member is deployed abroad on active military service.

- Eligibility: full-time (20+ hrs/week) after **26 consecutive weeks**; part-time after **175 days worked**.
- Benefit: **up to 12 weeks at 67% of your weekly pay** (capped).
- It's **funded by employee payroll contributions**.
- PFL can't be used for your **own** illness or pregnancy.
- Give **30 days' notice** if foreseeable and notify your supervisor **and G&A Partners**.`,
      },
      {
        heading: 'Disability, jury duty, voting, military',
        refs: [{ label: '§7.8–7.10 Jury, Military, Unemployment', page: 30 }, { label: 'NY Domestic Violence & Crime Victim Leave', page: 55 }, { label: 'NY Disability Benefits', page: 56 }, { label: 'NY Voting Leave', page: 57 }],
        body: `**Short-term disability (NY):** covers non-work illness/injury after a **7-day waiting period**; pays **50% of weekly earnings up to $500/week**. You must **file within 30 working days**. Bring a physician's note before returning.

**Jury duty:** tell your manager as soon as you're summoned. Generally unpaid (you may use paid leave).

**Voting:** if you don't have 4 consecutive hours outside your shift while polls are open, you can take **up to 2 hours paid** at the start or end of your shift. **Request it at least 2 working days before Election Day.**

**Military leave (USERRA):** granted per federal/state law; submit documentation to G&A Partners.

**Domestic violence victims** may take reasonable time off (medical care, shelter services, counseling, safety planning, legal/court). **Crime victims and witnesses** get unpaid time off for certain criminal proceedings — give at least one day's notice.

No retaliation for requesting or taking any of these leaves.`,
      },
    ],
    quiz: [
      { q: 'What is the minimum increment for using NY Paid Sick Leave at Domes?', options: ['15 minutes', '1 hour', '4 hours', 'A full day'], answer: 2, why: 'The minimum increment of sick leave you may take at one time is four hours (Paid Sick Leave).' },
      { q: 'If you\'re out sick for 3+ days and asked for documentation, does it have to say what illness you have?', options: ['Yes, a full diagnosis', 'No — it does not need to explain the nature of the illness', 'Only if it\'s contagious', 'Yes, for part-time employees'], answer: 1, why: 'The statement does not need to explain the nature of the illness (Paid Sick Leave — Documentation).' },
      { q: 'How much Paid Prenatal Personal Leave is provided?', options: ['8 hours', '20 hours in a 52-week period', '40 hours', '2 weeks'], answer: 1, why: 'Domes provides 20 hours of paid prenatal personal leave during any 52-week period.' },
      { q: 'Which is a valid reason to use NY Paid Family Leave?', options: ['Your own flu', 'Bonding with a newly adopted child', 'A vacation', 'Your own pregnancy complications'], answer: 1, why: 'PFL covers bonding with a new child, caring for a family member with a serious health condition, and military deployment — not your own illness or pregnancy.' },
      { q: 'You need time to vote and can\'t before or after your shift. How far ahead must you ask?', options: ['The morning of', 'At least 2 working days before Election Day', '2 weeks', 'No notice needed'], answer: 1, why: 'Request voting time off at least two working days before Election Day (Voting Leave).' },
    ],
  },

  {
    id: 'hb-safety',
    track: 'handbook',
    title: 'Safety, Drugs & Alcohol',
    minutes: 6,
    icon: 'ti-first-aid-kit',
    summary: 'General safety, the drug and alcohol policy (including cannabis), smoke-free rules, closures, and infectious disease prevention.',
    source: 'Employee Handbook §8.1–8.3, §8.6, NY Safety & Loss Prevention',
    sections: [
      {
        heading: 'General safety',
        refs: [{ label: '§8.1 General Safety', page: 31 }],
        body: `Everyone is responsible for a healthy, safe workplace.

- Report any health or safety hazard.
- Report **all** work-related illnesses or injuries to your manager as soon as possible and complete an illness/injury form.
- Use Company equipment correctly and keep it clean and in good repair.
- **Don't use Company supplies or equipment for personal reasons** without a manager's OK, and **never remove Company property** without authorization.
- Lose, break, or damage something? **Tell your manager right away.**`,
      },
      {
        heading: 'Drug and alcohol policy',
        refs: [{ label: '§8.2 Drug and Alcohol Policy', page: 31 }],
        body: `We maintain a drug- and alcohol-free workplace. While on duty, conducting Company business, or on Company premises (working or not), you may not:

- use, abuse, or be under the influence of alcohol, illegal drugs, or other impairing substances
- possess, sell, buy, or transfer illegal or unauthorized drugs (including someone else's prescription) or paraphernalia
- illegally use or abuse prescription drugs

> **Cannabis:** Domes doesn't discriminate against lawful **off-duty** use. But **you may not consume or be under the influence of cannabis while on duty or at work.** It's still illegal under federal law. If you have a medical cannabis prescription, see the Disability Accommodation policy.

If you take legal medication that might impair your work or safety, tell your manager. Company events with alcohol: drink responsibly, and if your driving might be impaired even a little, **don't drive.**`,
      },
      {
        heading: 'Smoke-free workplace',
        refs: [{ label: '§8.3 Smoke Free Environment', page: 32 }],
        body: `No tobacco products — cigarettes, **e-cigarettes**, cigars, pipes, snuff, or chew — inside the building, in Company vehicles, or at Company events.

**Smoking, vaping, or tobacco use is allowed only in designated smoking areas outside the building.** Put out and dispose of butts and matches properly.`,
      },
      {
        heading: 'Closures and emergencies',
        refs: [{ label: '§8.6 Business Closure', page: 36 }, { label: 'NY HERO Act', page: 57 }],
        body: `- If the store is closed or opening late, you'll get an **email** and it'll be posted on the **website**.
- If we close for **inclement weather**, hourly employees scheduled that day are **paid for scheduled hours**.
- If weather worsens and we close early, stay until the announced closing time unless your shift ends first or your manager lets you leave.
- If we're open on a bad-weather day, you're expected to come in — leave extra travel time.

**NY HERO Act:** Domes has an Airborne Infectious Disease Prevention Plan that takes effect if the state designates a highly contagious airborne disease. A copy is posted in the workplace.`,
      },
    ],
    quiz: [
      { q: 'Can you take a quick hit on your lunch break if you\'re off the clock?', options: ['Yes, off the clock is off duty', 'No — you may not consume or be under the influence of cannabis while at work, and no use on Company premises', 'Yes, in the parking lot', 'Only edibles'], answer: 1, why: 'You may not consume or be under the influence of cannabis while on duty or at work, and no use anywhere on premises (§8.2, §3.7).' },
      { q: 'Where may you vape nicotine at work?', options: ['In the vault', 'In the bathroom', 'Only in designated smoking areas outside the building', 'At the register if no customers are there'], answer: 2, why: 'Smoking, vaping, or tobacco use is permitted only in designated smoking areas outside the building (§8.3).' },
      { q: 'You accidentally break a scanner. What do you do?', options: ['Hide it', 'Report it to your manager immediately', 'Buy a new one and say nothing', 'Wait until someone asks'], answer: 1, why: 'If you lose, break, or damage Company property, report it to your manager immediately (§8.1).' },
      { q: 'The store closes for a snowstorm and you were scheduled. Are you paid?', options: ['No', 'Yes — hourly employees scheduled that day are paid for scheduled hours', 'Only if you have PTO', 'Half pay'], answer: 1, why: 'If a work site is closed for inclement weather, scheduled hourly employees are paid for scheduled hours (§8.6).' },
      { q: 'Does Domes discriminate against employees for lawful off-duty cannabis use?', options: ['Yes', 'No — but you can\'t consume or be under the influence on duty or at work', 'Only for Leads', 'Only during the Introductory Period'], answer: 1, why: 'The Company does not discriminate solely on the basis of lawful off-duty use (§8.2).' },
    ],
  },

  {
    id: 'hb-violence',
    track: 'handbook',
    title: 'Workplace Violence Prevention',
    minutes: 8,
    icon: 'ti-shield-check',
    summary: 'NY Retail Worker Safety Act: risk factors, prevention, reporting, your legal protections, and zero tolerance.',
    source: 'Employee Handbook §8.4–8.5',
    refreshMonths: 12,
    sections: [
      {
        heading: 'What workplace violence is',
        refs: [{ label: '§8.4 Retail Workplace Violence Policy', page: 32 }, { label: '§8.5 Workplace Violence', page: 35 }],
        body: `Workplace violence is **any act or threat of physical violence, abuse, harassment, or intimidation** at work. It can come from strangers, **customers**, current or former employees, or people with a personal relationship to someone here.

In retail, it's **most commonly committed by customers** (CDC).

It includes statements, gestures, or expressions — written or oral — that communicate a direct or indirect threat of physical harm or damage to property.`,
      },
      {
        heading: 'Risk factors',
        refs: [{ label: '§8.4 Risk Factors', page: 33 }],
        body: `General retail risk factors:
- exchanging money with the public
- lots of interaction with the public
- working alone or in small numbers
- working late night or early morning
- uncontrolled access to the workplace

Store-specific factors: poor lighting inside or outside, a history of security problems, **high-value merchandise**, **a large amount of cash on hand**, and lack of training on spotting hostile behavior. (A dispensary has several of these — that's why this matters.)

Notice another risk factor? Tell your manager or the General Manager **in writing**.`,
      },
      {
        heading: 'How we prevent it',
        refs: [{ label: '§8.4 Preventing Workplace Violence', page: 33 }],
        body: `- **Training** at hire and every one to two years after.
- **Keep doors locked before and after business hours**, and keep delivery/garbage doors locked when not in use. Report broken locks.
- **Keep exit routes clear** — never block them with boxes or supplies.
- **Keep it well-lit** — report burnt-out or dim lights inside or outside.
- Ideas to make us safer? Share them in writing with your manager.`,
      },
      {
        heading: 'Reporting',
        refs: [{ label: '§8.4 Incident Reporting', page: 34 }, { label: '§8.5 Zero Tolerance', page: 35 }],
        body: `> **Immediate threat or serious injury: call 911 first.**

- If you experience **or witness** verbal harassment, threats, or violence, you're **required** to report it promptly to your manager, supervisor, or General Manager. Reports can be documented on the Workplace Violence Incident Report form.
- Reports are investigated and kept confidential where possible. Cooperate with investigations.
- **Zero tolerance:** physically injuring someone, threatening to, putting someone in fear of harm, firearms on premises (except as state law allows), or violating a protective order can lead to immediate termination and criminal charges.`,
      },
      {
        heading: 'Your legal protections',
        refs: [{ label: '§8.4 Retail Workers and the Law', page: 34 }],
        body: `- **NY Retail Worker Safety Act (Labor Law §27-e):** retail employers must have a prevention policy (given at hire and annually) and provide training.
- **NY Penal Law §120.19:** assaulting a retail worker and causing physical injury can be charged as a **class E felony**. If you're assaulted, call 911; to press charges, contact the local police.
- **OSHA:** employers must provide a workplace free of known hazards. You can file an OSHA complaint.
- **Retaliation is illegal** for reporting violence or risk factors, or for helping an investigation — including demotion, cut hours, worse shifts, or extra scrutiny. Report retaliation to the NYS DOL: **518-457-3839** or **retailworkersafety@labor.ny.gov**.`,
      },
    ],
    quiz: [
      { q: 'According to the CDC, who most commonly commits workplace violence in retail?', options: ['Coworkers', 'Customers', 'Delivery drivers', 'Managers'], answer: 1, why: 'Workplace violence in the retail industry is most commonly committed by customers (§8.4).' },
      { q: 'A customer threatens to "come back and hurt you" but leaves. You\'re not hurt. Must you report it?', options: ['No, nothing happened', 'Yes — anyone who is subject to or witnesses threats must promptly report it', 'Only if they come back', 'Only if a coworker saw it'], answer: 1, why: 'Employees who are subject to or witness verbal harassment, threats, or violence are required to report it promptly (§8.4).' },
      { q: 'Which is one of the ways Domes prevents workplace violence?', options: ['Propping the back door open for deliveries all day', 'Keeping exit routes clear and doors locked before and after hours', 'Storing extra boxes in front of exits', 'Leaving burnt-out bulbs until the next order'], answer: 1, why: 'Controlled access (locked doors), clear exit routes, and adequate lighting are the strategies listed (§8.4).' },
      { q: 'Someone pulls a weapon in the store and people are in danger. What comes first?', options: ['Write an incident report', 'Call 911', 'Text your Lead', 'Post in Slack'], answer: 1, why: 'If there is an immediate threat to physical safety or a serious injury, call 911 immediately (§8.4).' },
      { q: 'Under NY Penal Law, assaulting a retail worker and causing injury can be charged as…', options: ['A parking violation', 'A class E felony', 'A misdemeanor only', 'Nothing — it\'s civil'], answer: 1, why: 'NYS Penal Law §120.19 makes it a class E felony (§8.4).' },
      { q: 'How often does Domes provide Workplace Violence Prevention Training after hire?', options: ['Never again', 'Every one to two years', 'Every five years', 'Only after an incident'], answer: 1, why: 'After initial training at hiring, training is provided every one to two years (§8.4). This module refreshes yearly.' },
    ],
  },

  {
    id: 'hb-harassment',
    track: 'handbook',
    title: 'EEO & Sexual Harassment Prevention',
    minutes: 10,
    icon: 'ti-users-group',
    summary: 'Protected classes, what harassment looks like under NY law, retaliation, bystander intervention, and how to report.',
    source: 'Employee Handbook — NY EEO Statement, Non-harassment Policy, Sexual Harassment Prevention',
    refreshMonths: 12,
    sections: [
      {
        heading: 'Equal Employment Opportunity',
        refs: [{ label: 'NY EEO & Non-harassment Policy', page: 38 }],
        body: `Domes is committed to a workplace **free from harassment and discrimination** based on protected classes, including: age, race (including hair texture and protective hairstyles like braids, locks, and twists), ethnicity, color, national origin, religion, creed, sex, sexual orientation, gender identity or expression, pregnancy, reproductive health decisions, disability, marital status, domestic violence victim status, familial status, military status, citizenship or immigration status, and genetic information.

This applies to everything: hiring, training, promotion, pay, scheduling, and termination.

**Other harassment** includes slurs, negative stereotyping, threatening or hostile acts, offensive written/graphic material, and hate symbols tied to a protected class.`,
      },
      {
        heading: 'What sexual harassment is',
        refs: [{ label: 'Sexual Harassment Prevention', page: 40 }, { label: 'What Is Sexual Harassment?', page: 42 }],
        body: `Sexual harassment is gender-based discrimination. It includes harassment based on sex, sexual orientation, gender identity, gender expression, and transgender status — and **it's not limited to sexual contact or comments.**

Key points under **New York law**:
- **Harassment does not need to be "severe or pervasive" to be illegal.** Anything above petty slights or trivial inconveniences can qualify.
- **Intent doesn't matter — impact does.** "I was just joking" is not a defense.
- **A single incident** can be harassment.
- The person affected **doesn't have to be the intended target.**

Two main types:
- **Hostile work environment:** words, jokes, pranks, signs, intimidation, or unwanted advances of a sexual nature or because of someone's gender.
- **Quid pro quo:** someone in authority trading job benefits (shifts, hours, promotions) for sexual favors.`,
      },
      {
        heading: 'Examples, who, and where',
        refs: [{ label: 'Examples of Sexual Harassment', page: 43 }],
        body: `Examples: unwanted touching, hugging, or brushing against someone; repeated requests for dates or gifts; sexual jokes, gestures, or questions about someone's sex life; sex stereotyping (commenting on someone's clothing for their gender, assigning "gendered" tasks); sexual images on screens or phones; sabotaging someone's work; **intentional misuse of someone's pronouns**.

**Who:** anyone can harass anyone — supervisors, coworkers, vendors, contractors, **customers**, and visitors. It can be between people of the same gender.

> In service jobs, sexual pressure from customers counts too.

**Where:** not only in the store. Business travel, work events, and **calls, texts, social media, and messaging apps — even off-hours and on personal phones.**`,
      },
      {
        heading: 'Retaliation is prohibited',
        refs: [{ label: 'Retaliation', page: 44 }],
        body: `Retaliation is any action that punishes someone for reporting or supporting a harassment/discrimination complaint — or discourages them from doing so. Examples: demotion, cut hours, worse shifts, refusing a reference, labeling someone "difficult" or leaving them out to avoid "drama," undermining immigration status, or threats/disparagement — even outside work or on social media.

You're protected for: complaining (internally or to an agency), testifying, opposing harassment informally, reporting that someone else was harassed, or **encouraging someone else to report** — as long as you acted in good faith.`,
      },
      {
        heading: 'Reporting and bystander intervention',
        refs: [{ label: 'Reporting & Bystander Intervention', page: 45 }],
        body: `**Report** to your Managers or **G&A Partners** — verbally, by email, or using the complaint form at the end of the handbook (the form is optional). You can report on someone else's behalf. **Managers and supervisors are required to report** any harassment they see or hear about.

Every complaint is investigated promptly, fairly, and as confidentially as possible.

**Five ways a bystander can help:**
1. **Interrupt** — engage the person being harassed and distract from the behavior.
2. **Get help** — ask a third party to step in.
3. **Document** — record or take notes for an investigation.
4. **Check in** — afterward, ask how they're doing and let them know it wasn't OK.
5. **Confront** — if you feel safe, name the behavior as inappropriate. (Never physically assault anyone.)`,
      },
      {
        heading: 'Outside agencies',
        refs: [{ label: 'Legal Protections & External Remedies', page: 46 }, { label: 'Reproductive Health Rights Notice', page: 48 }],
        body: `You can also go outside the Company — before, after, or instead of reporting internally:

- **NYS Division of Human Rights:** file within **three years** of the most recent incident. Free, no attorney needed. dhr.ny.gov/complaint · (718) 741-8400 · **Sexual harassment hotline: 1-800-HARASS-3** (1-800-427-2773).
- **U.S. EEOC:** file within **300 days** of the most recent incident. 1-800-669-4000 · eeoc.gov.
- **Local police** if the conduct involves unwanted physical touching, confinement, or coerced sex acts.

Complaining internally does **not** extend these deadlines.

**Reproductive health:** Domes will not access your reproductive health decision information without your written consent, and won't discriminate or retaliate based on those decisions.`,
      },
    ],
    quiz: [
      { q: 'Under NY law, does harassment have to be "severe or pervasive" to be illegal?', options: ['Yes', 'No — anything above petty slights or trivial inconveniences can be harassment', 'Only for supervisors', 'Only if it happens more than three times'], answer: 1, why: 'In New York, harassment does not need to be severe or pervasive to be illegal.' },
      { q: 'A coworker says their sexual comment was "just a joke." Does that make it OK?', options: ['Yes, intent is what matters', 'No — not intending to harass is not a defense; impact is what counts', 'Yes, if they apologize', 'Only if nobody complained'], answer: 1, why: 'The intent of the behavior, for example making a joke, does not neutralize a harassment claim. The impact on the person is what counts.' },
      { q: 'A regular customer keeps asking a budtender out and making sexual comments. Is this covered?', options: ['No, customers aren\'t employees', 'Yes — harassers can include customers, and it should be reported', 'Only if it happens in the parking lot', 'Only if the budtender is a manager'], answer: 1, why: 'Harassers can be anyone in the workplace, including customers and clients.' },
      { q: 'A coworker sends you harassing texts on your personal phone on your day off. Can that be workplace harassment?', options: ['No, it\'s off-hours', 'Yes — texts and social media can be workplace harassment even off premises and off-hours', 'Only if it\'s on a Company phone', 'Only if they\'re a supervisor'], answer: 1, why: 'Calls, texts, emails, and social media can constitute workplace harassment even away from the workplace, on personal devices, or during nonwork hours.' },
      { q: 'Which is NOT one of the five bystander intervention methods?', options: ['Interrupt and distract', 'Ask a third party for help', 'Physically restrain the harasser', 'Check in with the person afterward'], answer: 2, why: 'The five methods are interrupt, get help, document, check in, and (if safe) confront verbally. Physically assaulting someone is never an appropriate response.' },
      { q: 'How long do you have to file a sexual harassment complaint with the NYS Division of Human Rights?', options: ['30 days', '300 days', 'Three years from the most recent incident', 'There is no deadline'], answer: 2, why: 'Complaints to DHR may be submitted within three years of the harassment; the EEOC deadline is 300 days.' },
      { q: 'A manager sees harassment happen but the victim doesn\'t complain. What must the manager do?', options: ['Nothing until there\'s a complaint', 'Report it — managers are required to report harassment they observe', 'Wait to see if it happens again', 'Ask the victim to sign a form first'], answer: 1, why: 'Managers and supervisors must not wait for a complaint; they are required to report suspected harassment and can be disciplined for failing to.' },
    ],
  },

  {
    id: 'hb-closing',
    track: 'handbook',
    title: 'Confidentiality, Customers & Acknowledgment',
    minutes: 5,
    icon: 'ti-signature',
    summary: 'Trade secrets, our commitment to compliance, customer relations — then sign your handbook acknowledgment.',
    source: 'Employee Handbook §9.1–10.3, Closing Statement',
    sections: [
      {
        heading: 'Trade secrets and inventions',
        refs: [{ label: '§9.1–9.2 Trade Secrets, Inventions', page: 36 }],
        body: `As a condition of employment, protect the confidentiality of Company trade secrets and commercially sensitive information — financial or sales reports, business strategies, product development, customer lists, trademarks. Access is **need-to-know**, never for personal benefit, and never shared without management's authorization. If you suspect information is leaking to competitors, tell your manager.

Any invention created during work hours or using Company equipment is a "work for hire" owned by the Company, unless you have a signed written waiver from the Owner.`,
      },
      {
        heading: 'Why compliance is everything',
        refs: [{ label: '§9.1 Compliance', page: 37 }],
        body: `> The struggle to end cannabis prohibition has been long and difficult. Many people were harmed by prohibition, and some communities still face unjust and discriminatory enforcement. We are privileged to be part of this new, legal industry, and we accept that our business is highly regulated.

Domes Dispensary's **very existence depends on strict compliance** with every law, regulation, and guidance tied to our license. Help us work toward **perfect compliance**:

- **Pay attention to details.**
- **Ask questions if unsure.**
- **Be honest if a mistake happens.**
- **Always let us know if you spot a potential problem.**`,
      },
      {
        heading: 'Customers, landlord, product knowledge',
        refs: [{ label: '§10.1–10.3 Customer Relations', page: 37 }],
        body: `- **Customers, clients, and visitors:** everything you do affects customer satisfaction. Whenever you communicate with a customer, vendor, or service provider, you represent Domes. Treat everyone with respect and aim for an excellent experience every time.
- **Product knowledge:** you're expected to know our products and services, and to learn how your role connects to the rest of the team. You are the best reflection of our brand.
- **Landlord:** refer all landlord questions, notices, and mail to a manager. If it's urgent and no manager is available, contact the next level of management.`,
      },
      {
        heading: 'Thank you',
        refs: [{ label: 'Closing Statement', page: 58 }],
        body: `"Thank you for reading our handbook. We hope it has provided you with an understanding of our mission, history, and structure as well as our current policies and guidelines. We look forward to working with you to create a successful Company and a safe, productive, and pleasant workplace."

— Jennifer Dundas, Owner

After you pass this quiz, you'll open the full Employee Handbook and sign your acknowledgment. The lessons you just finished are plain-language summaries — the official Handbook is the document that controls. Keep it handy and refer to it often.`,
      },
    ],
    quiz: [
      { q: 'What does Domes say its very existence depends on?', options: ['Low prices', 'Strict compliance with all cannabis laws and regulations', 'Social media followers', 'Being open late'], answer: 1, why: 'Domes Dispensary\'s very existence is dependent upon strict compliance with all laws, regulations, and guidance related to its license (§9.1).' },
      { q: 'The landlord drops off a notice at the register. What do you do with it?', options: ['Throw it away', 'Refer it to a manager', 'Open it and handle it', 'Post it on the break room wall'], answer: 1, why: 'All landlord questions, notices, and mail should be referred to a manager (§10.1).' },
      { q: 'Who can access trade secrets like sales reports and customer lists?', options: ['Anyone on the team', 'Only people with a need to know, and never for personal benefit', 'Vendors who ask', 'Friends of employees'], answer: 1, why: 'Access should be limited to a need-to-know basis and not used for personal benefit or disclosed without authorization (§9.1).' },
      { q: 'You realize you made a compliance mistake on a sale. Per our compliance commitment, what do you do?', options: ['Keep quiet', 'Be honest and let a Lead or manager know right away', 'Fix it next week', 'Blame the kiosk'], answer: 1, why: 'Pay attention to details, ask questions if unsure, and be honest if a mistake happens (§9.1).' },
    ],
    acknowledgment: {
      docId: 'employee-handbook-2026-05-13',
      title: 'Employee Handbook Acknowledgment',
      fullDocUrl: HANDBOOK_PDF,
      fullDocTitle: 'Domes Dispensary Employee Handbook (May 13, 2026)',
      text: 'I acknowledge that I received the Domes Dispensary Employee Handbook ("Handbook"), dated May 13, 2026, and that I read it, understood it, and agree to comply with it. I understand that Domes Dispensary has the maximum discretion permitted by law to interpret, administer, change, modify, or delete the rules, regulations, procedures, and benefits contained in the Handbook at any time with or without notice. No statement or representation by a manager or any other employee, whether oral or written, can supplement or modify this Handbook. Changes can only be made if approved in writing by the CEO of Domes Dispensary. I also understand that any delay or failure by Domes Dispensary to enforce any rule, regulation, or procedure contained in the Handbook will not constitute a waiver of Domes Dispensary\'s right to do so in the future. I understand that neither this Handbook nor any other communication by a management representative or any other employee, whether oral or written, is intended in any way to create a contract of employment. I understand that unless I have a written employment agreement signed by an authorized representative of Domes Dispensary, I am employed at will, and this Handbook does not modify my at-will employment status. If I have a written employment agreement signed by an authorized representative of Domes Dispensary and this Handbook conflicts with its terms, the terms of my employment agreement will control.',
    },
  },
]
