import type { LearningModule } from './types'

// On the Job — ongoing training that continues for as long as someone works here.
// Store policies and SOPs. Add new modules here as new SOPs are written.

export const ONTHEJOB_MODULES: LearningModule[] = [
  {
    id: 'oj-floor',
    track: 'onthejob',
    title: 'Always / Never & Phones on the Floor',
    minutes: 5,
    icon: 'ti-device-mobile-off',
    summary: 'The Passport\'s Always/Never list and the Cell Phone Use Policy — with your signed acknowledgment.',
    source: 'Training Passport — Always/Never; Cell Phone Use Policy (8.14.26), Handbook §6.10',
    sections: [
      {
        heading: 'Always',
        body: `- Be On Time
- Be a Team Player
- Communicate Your Needs
- Have a Sense of Humor
- Get Back Up (when you fall down)
- Ask Questions
- Look For Coverage
- Respond to Slacks
- Follow the Handbook`,
      },
      {
        heading: 'Never',
        body: `- Be Rude
- **Make Medical Claims/Promises**
- **Consume on Site**
- Vape/Smoke Indoors
- **Be on Your Phone on the Sales Floor**
- Ignore a Slack`,
      },
      {
        heading: 'Why phones stay off the floor',
        body: `Our customers deserve our full attention. When someone's visibly scrolling on the sales floor — even if customers are being helped by a teammate or using a kiosk — it tells them something else matters more than they do.

- Distraction leads to **order-entry mistakes** that affect customers and create extra work.
- It's unfair to teammates who stay engaged.
- **Budtender phone use near the vault** is disrespectful to the people working hard on accuracy and speed.
- It weakens our ability to **respond quickly in a crisis.**
- Over time, it erodes morale.

This isn't about distrust — it's about doing our best work.`,
      },
      {
        heading: 'The policy',
        body: `- **Personal phones may be used during meal or rest breaks only**, except in an emergency and with a Lead or AGM's permission.
- That includes the whole workflow — the sales floor **and** picking orders in the vault.
- **Disable all notifications or put your phone in a locker** while you're working.
- Company phones are for business; a **Team Lead** may allow personal use in exceptional circumstances.
- Share the **store number (845-768-3805)** with close contacts so they can reach you in an emergency.
- Not following the policy can lead to discipline, up to and including termination.`,
      },
    ],
    quiz: [
      { q: 'Which is on the NEVER list?', options: ['Ask Questions', 'Make Medical Claims/Promises', 'Respond to Slacks', 'Look For Coverage'], answer: 1, why: 'Never: Be Rude, Make Medical Claims/Promises, Consume on Site, Vape/Smoke Indoors, Be on Your Phone on the Sales Floor, Ignore a Slack.' },
      { q: 'The floor is slow and a teammate is helping the only customer. Can you check your phone at the counter?', options: ['Yes, it\'s slow', 'No — personal phones are for meal or rest breaks only', 'Yes, if you keep it below the counter', 'Only for music'], answer: 1, why: 'Even when customers are being helped by others, phone use on the floor is not allowed; breaks only.' },
      { q: 'Can you use your phone while picking an order in the vault?', options: ['Yes, the vault isn\'t the sales floor', 'No — the policy covers the whole workflow, including picking orders in the vault', 'Only for a timer', 'Only if no one\'s watching'], answer: 1, why: 'Personal phone use at any point in the workflow, including picking up orders from the vault, is not allowed.' },
      { q: 'What should you do with your phone during your shift?', options: ['Keep it in your pocket on loud', 'Disable notifications or put it in a locker', 'Leave it on the register', 'Give it to a customer to hold'], answer: 1, why: 'Disable all notifications or place your phone in a locker while working.' },
      { q: 'How can family reach you in an emergency during your shift?', options: ['They can\'t', 'Call the store number, 845-768-3805', 'Message your Instagram', 'Call a customer'], answer: 1, why: 'Share the store phone number with close contacts for emergencies.' },
    ],
    acknowledgment: {
      docId: 'cell-phone-policy-2026-08-14',
      title: 'Cell Phone Use Policy Acknowledgment',
      text: 'I acknowledge that I have read and understand the Domes Dispensary Cell Phone Use Policy. I understand that personal cell phone use is permitted only during meal or rest breaks and is not allowed on the retail sales floor. I understand that failure to comply with this policy may result in disciplinary action, up to and including termination of employment.',
    },
  },

  {
    id: 'oj-etiquette',
    track: 'onthejob',
    title: "Retail Etiquette: Do's & Don'ts",
    minutes: 6,
    icon: 'ti-mood-smile',
    summary: 'How we carry ourselves on the floor: posture, facing the door, greeting, the counter, and what customers notice.',
    source: 'Domes store standards',
    sections: [
      {
        heading: 'Face the door',
        body: `**Whenever you can, stand facing the front door.**

- **Safety:** you see who's coming in, how they're acting, and anything that looks off — before it's at the counter.
- **Politeness:** customers are greeted by a face, not a back. It tells people we're glad they're here.
- Restocking, cleaning, or chatting with a teammate? Position yourself so you can still see the door.
- **Don't huddle** with coworkers with your backs to the floor.`,
      },
      {
        heading: 'The counter is not furniture',
        body: `Our customers come in for everything from finding the right product for the mood they're after, to coping with something as serious as cancer. They're ready to hand us a good deal of their hard-earned money over that counter. **Treat the space with the respect our customers deserve.**

> Think **bank or pharmacy vibes with extra charm** — not a casual bar or a 1980s video store.

- **Never put your feet up on the counter.**
- **Never sit on the counter.**
- Don't lean or sprawl across it, or rest your head on it.
- **Nothing personal on the counter:** no phones, bags, keys, food, or drinks. Keep a water bottle in the designated spot, closed.
- **No eating on the sales floor** — eat in the break area on your break. Gum: no visible chewing or popping.
- Downtime? Grab the cleaning list. A clean counter is part of the experience.`,
      },
      {
        heading: 'Body language',
        body: `Customers read you before you say a word.

- **Stand up straight.** Hands out of your pockets, arms uncrossed.
- **No earbuds or headphones** on the floor — not even one.
- **Look up and look alive.** Staring at a screen or the floor reads as "don't bother me."
- Smile. It's free and it works.`,
      },
      {
        heading: 'Greet, acknowledge, thank',
        body: `- **Greet every customer** as they walk in — eye contact, a smile, "Hi, welcome to Domes!"
- **Busy with someone else?** Still acknowledge the next person: *"Hi! I'll be right with you."* Nobody should stand there wondering if they've been seen.
- **Don't make a customer wait** while you finish a non-urgent task. Customers come first.
- Say **please** and **thank you**. Always say goodbye: *"Thanks for coming in — have a great night!"*
- **Answering the phone:** *"Thanks for calling Domes Dispensary, this is ___. How can I help?"* Never just "Hello?"`,
      },
      {
        heading: 'What customers and teammates can hear',
        body: `The floor is a stage. Assume every customer **and every teammate** hears everything.

**Around customers:**
- **No gossip** and no complaining — about customers, coworkers, shifts, or management — on the floor.
- **Don't comment on someone's purchase** ("Whoa, that's a lot!"). No judgment, ever.
- Keep swearing and personal stories out of earshot.
- **Don't talk about getting high** or how high you were last night. It undermines trust.
- Keep conversations with teammates short when customers are around, and include customers rather than talking over them.

**Around your teammates:**
- **No flirting, sexual jokes, or lewd talk at work** — even with someone who's in on it. The people around you didn't sign up to hear it. Under NY law, harassment doesn't have to be aimed at someone to count, and "we were just joking" isn't a defense. (See the EEO & Sexual Harassment Prevention module.)
- **Keep after-work plans and recaps off the floor.** What you do on your own time is your business, but rehashing a night out that not everyone was invited to makes teammates feel left out.
- **Include people.** If you're chatting during a slow moment, bring everyone in, not just your favorites.
- Something said around you made you uncomfortable? Tell your Lead, a manager, or G&A Partners. You won't get in trouble for speaking up.`,
      },
      {
        heading: 'Your workstation',
        body: `Browser access is open on your workstation **because we trust you.**

- **Workstations are for work purposes only.**
- Appropriate uses: **Slack, DomeZapp, the Domes website, and research on brands we carry.**
- Not appropriate: social media, streaming, shopping, games, or personal browsing — even when it's slow.

> Covered elsewhere and still true on the floor: phones on breaks only, never leave the floor uncovered (unless safety requires it), on time means clocked in and ready, and when a customer's upset, get your Lead.`,
      },
    ],
    quiz: [
      { q: 'Why do we try to stay facing the front door?', options: ['It\'s better lighting', 'For safety and so customers are greeted by a face, not a back', 'So we can watch the parking lot for friends', 'It doesn\'t matter where you face'], answer: 1, why: 'Facing the door lets you see who\'s coming in (safety) and greet them (politeness).' },
      { q: 'It\'s slow. Where can you rest your feet?', options: ['On the counter', 'On the display case', 'On the floor — feet never go on the counter, and never sit on it', 'On a customer stool on the counter'], answer: 2, why: 'Never put your feet up on the counter and never sit on the counter.' },
      { q: 'You\'re helping a customer and someone else walks in. What do you do?', options: ['Ignore them until you\'re done', 'Acknowledge them right away: "Hi! I\'ll be right with you."', 'Wave them to the kiosk without speaking', 'Ask your current customer to hurry'], answer: 1, why: 'Every customer should be acknowledged so they know they\'ve been seen.' },
      { q: 'A customer buys a lot of flower. A teammate jokes "Big weekend, huh?" in front of them. This is…', options: ['Good rapport', 'Not OK — never comment on or judge someone\'s purchase', 'Fine if they laugh', 'Required upselling'], answer: 1, why: 'No judgment, ever. Don\'t comment on what someone buys.' },
      { q: 'Two coworkers trade flirty, sexual jokes behind the counter. They\'re both fine with it, but a third teammate can hear. Is it OK?', options: ['Yes — they\'re both into it', 'No — no sexual or lewd talk at work; others shouldn\'t have to hear it, and it can count as harassment', 'Only if customers can\'t hear', 'Only on slow days'], answer: 1, why: 'No flirting, sexual jokes, or lewd talk at work. Harassment doesn\'t have to target someone to count, and joking isn\'t a defense.' },
      { q: 'Which is OK on the sales floor?', options: ['One earbud in, low volume', 'Eating a snack behind the register', 'Standing up straight, hands out of pockets, facing the door', 'Your phone face-down on the counter'], answer: 2, why: 'No earbuds, no eating on the floor, nothing personal on the counter. Good posture and facing the door are the standard.' },
      { q: 'It\'s slow. Which is an appropriate use of the workstation browser?', options: ['Scrolling Instagram', 'Researching a brand we carry', 'Online shopping', 'Watching YouTube'], answer: 1, why: 'Workstations are for work: Slack, DomeZapp, the Domes website, and research on brands we carry.' },
      { q: 'How should you answer the store phone?', options: ['"Hello?"', '"Yeah?"', '"Thanks for calling Domes Dispensary, this is ___. How can I help?"', 'Let it ring if you\'re busy'], answer: 2, why: 'Answer with the store name, your name, and an offer to help.' },
    ],
  },

  {
    id: 'oj-team-app',
    track: 'onthejob',
    title: 'DomeZapp & BINGO',
    minutes: 5,
    icon: 'ti-trophy',
    summary: 'What this app does and doesn\'t do, who sees your data, how points work, and when points are forfeited.',
    source: 'Domes Team App Policy (8.14.26); Team Performance App Usage Policy',
    sections: [
      {
        heading: 'What the app is',
        body: `**DomeZapp** (officially, the Domes Team App) is a **motivational** tool to recognize and reward your contributions. It:
- shows weekly performance metrics (sales per hour, average basket, upsell %, etc.) from Dutchie reports
- runs leaderboards and **BINGO**-style achievements tied to our performance standards
- shares product summaries and talking points for new inventory
- awards points and recognition toward bonuses and rewards

It does **not** track hours, breaks, or attendance beyond the existing time clock, and app data is **never the sole basis** for discipline or termination.`,
      },
      {
        heading: 'Using it',
        body: `- Use it from Domes workstations **during scheduled, paid shifts** — you're never expected to use it off the clock, on days off, or on leave. Time spent in the app on shift is paid time.
- You have **your own login — never share it.** Log out when you step away.
- **You** see your own metrics and achievements. **Teammates** see the public leaderboard (names and rankings — not raw sales). **Management** sees everything for scheduling, coaching, and bonuses. **No performance data leaves Domes.**`,
      },
      {
        heading: 'Points and forfeiture',
        body: `Points you earn are credited to your **AIQ Loyalty account**. Once credited, they're **yours**.

Points still **inside the app** (not yet credited to AIQ) are **forfeited** if you:
1. **resign without at least two weeks' advance written notice**, or
2. are **terminated for cause**.

Points already credited to AIQ before you leave are not affected. Domes may modify, suspend, or discontinue the app and rewards at any time.`,
      },
    ],
    quiz: [
      { q: 'Where do your DomeZapp points end up?', options: ['On a gift card', 'Your AIQ Loyalty account', 'Your paycheck', 'Nowhere'], answer: 1, why: 'Points earned through the app are credited to the employee\'s AIQ Loyalty account.' },
      { q: 'When are uncredited points forfeited?', options: ['Every month', 'If you resign without 2 weeks\' written notice or are terminated for cause', 'If you take PTO', 'Never'], answer: 1, why: 'Forfeiture applies to voluntary resignation without two weeks\' written notice and termination for cause.' },
      { q: 'Can a teammate see your exact sales dollars on the leaderboard?', options: ['Yes', 'No — teammates see names and rankings, not raw sales figures', 'Only Leads can', 'Only on Mondays'], answer: 1, why: 'Team members see the public leaderboard (names and ranking only, not raw sales figures).' },
      { q: 'Are you expected to use the app on your day off?', options: ['Yes, to keep up your streak', 'No — only during scheduled paid shifts', 'Only for BINGO', 'Only for Trivia'], answer: 1, why: 'Employees are not expected or required to access the app during off-hours, days off, or leave.' },
      { q: 'Can app data alone get someone written up?', options: ['Yes', 'No — it won\'t be the sole basis for any disciplinary action', 'Only for leads', 'Only for upsell %'], answer: 1, why: 'Data from the app will not be used as the sole basis for any disciplinary action.' },
    ],
    acknowledgment: {
      docId: 'team-app-policy-2026-08-14',
      title: 'Domes Team App Policy Acknowledgment',
      text: 'I acknowledge that I have read and understand the Domes Team App Policy. I understand that the Domes Team App is a motivational rewards program and that points earned within the app will be credited to my AIQ Loyalty account. I further understand that if I voluntarily terminate my employment without providing at least two (2) weeks\' advance written notice, or if I am terminated for cause, any points remaining in the app that have not yet been credited to my AIQ Loyalty account will be forfeited.',
    },
  },

  {
    id: 'oj-veterans',
    track: 'onthejob',
    title: 'Veterans Discount Program',
    minutes: 4,
    icon: 'ti-flag',
    summary: 'Who qualifies, accepted IDs, how registration works, and what the 15% discount does and doesn\'t cover.',
    source: 'Domes Dispensary Veterans Discount Policy',
    sections: [
      {
        heading: 'The discount',
        body: `To honor those who served, Domes offers **15% off** for **all U.S. military veterans**, any branch or era.

- Qualifying **in-store** purchases, for the **veteran's personal purchase only**.
- **Not stackable** — if another discount applies, we honor **whichever is higher**.
- **Retail tax is calculated on the pre-discount price** (NY regulation).
- **Excluded:** gift cards, special orders, and other restricted items as posted.`,
      },
      {
        heading: 'Accepted ID (register once)',
        body: `The customer shows **one** of these, **one time**, to enroll:
- **State driver's license with a Veteran designation**
- **VA Photo ID card**
- **DD214** (Certificate of Release or Discharge) **with a photo ID**
- **VA Rating Decision Letter** (showing service connection) **with a photo ID**
- **DoD Uniformed Services ID card**

Once enrolled, eligibility is saved in our system — they **don't need to show it again.**

> **Employees may not override eligibility or documentation requirements.** No ID, no enrollment — get a Lead if there's a question.`,
      },
    ],
    quiz: [
      { q: 'How much is the veterans discount?', options: ['10%', '15%', '20%', '30%'], answer: 1, why: 'Domes offers an exclusive 15% discount for veterans.' },
      { q: 'A veteran also qualifies for a 20% promo. What do they get?', options: ['35% off', 'Whichever discount is higher — 20%', '15% only', 'Neither'], answer: 1, why: 'The discount isn\'t stackable; Domes honors whichever discount is higher.' },
      { q: 'A customer has a DD214 but no photo ID. Can you enroll them?', options: ['Yes', 'No — a DD214 must be presented with a photo ID', 'Yes, if they\'re a regular', 'Only for half the discount'], answer: 1, why: 'DD214 and VA Rating Decision Letters must be accompanied by a photo ID.' },
      { q: 'How is sales tax calculated on a veterans discount sale?', options: ['On the discounted price', 'On the pre-discount price, per NY regulation', 'No tax applies', 'Half on each'], answer: 1, why: 'Retail tax due is calculated on the pre-discounted price, per New York state regulation.' },
      { q: 'A friendly regular says he\'s a veteran but forgot his ID. Can you enroll him anyway?', options: ['Yes — you know him', 'No — employees may not override documentation requirements', 'Yes, with a Lead\'s verbal OK', 'Yes, for today only'], answer: 1, why: 'Employees may not override eligibility or documentation requirements during registration.' },
    ],
  },

  {
    id: 'oj-fulfillment',
    track: 'leads',
    passport: 'inventory-room',
    title: 'Fulfillment & Vault Procedures',
    minutes: 7,
    icon: 'ti-packages',
    summary: 'Picking in-store and online orders in Dutchie, vault upkeep (ABF), and restocking from backstock with labels and Metrc tags.',
    source: 'Inventory Room Training Guide (May 2026, Eric C.)',
    sections: [
      {
        heading: 'Getting started',
        body: `1. Sign in to the Dutchie register: **horizon.pos.dutchie.com**
2. Choose a **Fulfillment register — FF1 or FF2** (not a sales register; fulfillment registers are configured for picking).`,
      },
      {
        heading: 'In-store orders',
        body: `In-store orders come from budtenders at the counter and are labeled **"In-Store"** on the receipt.

1. **Find it** in the **Fulfillment swim lane**. Not showing? Click the **circular refresh icon above the shopping cart**.
2. **Pick ticket** usually auto-prints; if not: **Print dropdown → Print Pick Ticket**.
3. **Scan every item** with the handheld scanner and check quantities against the ticket. Scanned items **turn green**.
   - Wrong item scanned? It appears at the bottom — **3 dots → Remove Item.**
4. When everything's green, click **Release** and drag the order to **"Picked & Ready."**`,
      },
      {
        heading: 'Online orders',
        body: `Online orders show **"In-Store-Pickup"** and land in the **New Online Order** swim lane.

1. **Already picked?** Picked orders show **bold numbers** (e.g., "$137 18 items"). Unpicked orders have no item details.
2. Pick and scan exactly like an in-store order.
3. Click **Notify** (not Release) — the customer gets a ready notification and the order moves to Picked & Ready.

> **Then move it back to the New Online Order lane** so budtenders at the counter aren't confused about which online orders are truly ready.`,
      },
      {
        heading: 'Vault maintenance: Always Be Filling (ABF)',
        body: `Between orders, keeping the vault stocked and organized **is the job — not downtime.**
- Restock shelves from backstock when product is low.
- Break down empty boxes and get them out of the vault.
- Take out garbage and recycling.
- Keep surfaces clean and the vault tidy.

A clean vault means faster picking and fewer errors. Treat it like the front of house.`,
      },
      {
        heading: 'Restocking from backstock',
        body: `In **Dutchie Backoffice → Inventory**, search for the product.

**Same Package ID as the shelf:** 3 dots → **Move** → enter quantity → destination room **Fulfillment** → physically move it to the shelf.

**Different Package ID:** do the same move, **plus**:
- **Reprint the scan label:** 3 dots → Print Labels → Label: **Barcode** → printer **FF1 or FF2** → quantity → Print.
- **Replace the Metrc tag** with the tag for the new package ID.

> **Always update BOTH the scan label AND the Metrc tag** when the Package ID changes. Mismatches cause compliance issues and scanning errors.

Questions? Ask Craig, Eric, or Jerome for a hands-on walkthrough.`,
      },
    ],
    quiz: [
      { q: 'Which registers do you use for fulfillment?', options: ['Any sales register', 'FF1 or FF2', 'The kiosk', 'The back office PC only'], answer: 1, why: 'Choose either FF1 or FF2, the two designated fulfillment registers.' },
      { q: 'An order isn\'t showing in the Fulfillment lane. First step?', options: ['Call the customer', 'Click the circular refresh icon above the shopping cart', 'Restart the computer', 'Skip it'], answer: 1, why: 'If orders aren\'t appearing, refresh using the circular icon above the shopping cart.' },
      { q: 'You finish picking an online order. Which button do you click?', options: ['Release', 'Notify', 'Cancel', 'Print'], answer: 1, why: 'For online orders, click "Notify" instead of "Release."' },
      { q: 'After notifying the customer on an online order, what\'s the extra step?', options: ['Nothing', 'Move the order back to the New Online Order swim lane', 'Delete the order', 'Print another ticket'], answer: 1, why: 'Move it back to New Online Order so counter budtenders aren\'t confused about which orders are ready.' },
      { q: 'You restock a product whose backstock has a different Package ID than the shelf. What must you update?', options: ['Nothing extra', 'Both the scan label and the Metrc tag', 'Just the price tag', 'Only the Metrc tag'], answer: 1, why: 'Always update both the Scan Label AND the Metrc tag when the Package ID changes.' },
      { q: 'What does ABF stand for?', options: ['Always Be Filling', 'All Boxes Full', 'Audit Before Fulfillment', 'Ask Before Filling'], answer: 0, why: 'Always Be Filling — keep the vault stocked, clean, and organized between orders.' },
    ],
  },

  {
    id: 'oj-audit',
    track: 'leads',
    passport: 'inventory-audit',
    title: 'Daily Inventory Audits',
    minutes: 6,
    icon: 'ti-clipboard-check',
    summary: 'The daily category rotation, creating and printing an audit in Dutchie Backoffice, counting, investigating discrepancies, and handing off.',
    source: 'Inventory Audit Procedures (May 2026)',
    sections: [
      {
        heading: 'The schedule',
        body: `We count **one category per day** in the **Fulfillment** room, so each of the five categories is counted **once a week**.

- **Flower:** Flower
- **Edibles:** Baking/Cooking, Chocolate, Gummy, Honey, Popcorn, Pills
- **Vapes:** 510 Cartridges, All-In-One Vapor, Pod Vapor
- **Pre-rolls:** Blunt, Infused Pre-rolls, Pre-rolls
- **Misc:** Badder, Beverages, Bubble Hash, Cannabis Oil, Diamonds, Hash, Infused Oil, Live Rosin, Powder, RSO, Tea, Tincture, Topical

You must **select every subcategory** for the day's category in the dropdown.`,
      },
      {
        heading: 'Create and print the audit',
        body: `1. Sign in to **horizon.backoffice.dutchie.com**
2. **Products → Audits → Create Audit**
3. Room: **Fulfillment**; Category: all of today's subcategories → **Create**
4. **Increase "Displaying"** at the bottom so every item shows (Dutchie defaults to 100 — if there are 225 items, set at least 250). **Check the count before printing** or your audit will be incomplete.
5. **Actions → Print**, and select **only four columns: Batch, Product Name, Expected Quantity, Counted Quantity.** (Cuts the printout roughly in half.)`,
      },
      {
        heading: 'Count and investigate',
        body: `Count every item for every batch and write your numbers clearly in **Counted Quantity**. **Circle** any discrepancy.

Before entering anything, **investigate every discrepancy**:
- **Misplaced product** — check nearby bins and other shelves.
- **Incomplete inventory move** — compare Vault vs. Fulfillment quantities (meant to move 10, only moved 8?).
- **Return not properly processed** — a return put back on the shelf but marked "quarantine" in Dutchie.
- **Sale during the count** — the refresh step accounts for this.

Fix what you can (move product to the right bin, finish a partial move) and update your paper count.`,
      },
      {
        heading: 'Enter and hand off',
        body: `1. **Refresh the audit page first** — this updates expected quantities for anything sold while you counted. Skipping it creates false discrepancies.
2. Type each counted quantity into **Counted Qty**.
3. Click **Confirm** on each line that matches.

> **If there's a discrepancy you couldn't resolve, do NOT confirm that line.** Leave it unconfirmed for management.

4. Leave the audit open. **Management (Jennie or David)** reviews remaining discrepancies, adds adjustment reasons, and clicks **Adjust and Close.**`,
      },
    ],
    quiz: [
      { q: 'How often is each category audited?', options: ['Daily', 'Once a week (one category per day)', 'Monthly', 'Quarterly'], answer: 1, why: 'One category per day, rotating through all five categories once per week.' },
      { q: 'Dutchie shows 100 items per page but there are 225 items. What do you do before printing?', options: ['Print as-is', 'Increase "Displaying" to at least 250', 'Print three times', 'Only count the first 100'], answer: 1, why: 'Increase the Displaying setting so the printed audit includes every item.' },
      { q: 'Which four columns should you print?', options: ['Price, Brand, Category, THC%', 'Batch, Product Name, Expected Quantity, Counted Quantity', 'SKU, Vendor, Cost, Margin', 'All columns'], answer: 1, why: 'Select only Batch, Product Name, Expected Quantity, and Counted Quantity.' },
      { q: 'What must you do right before entering counts into Dutchie?', options: ['Refresh the audit page', 'Log out', 'Print again', 'Call management'], answer: 0, why: 'Refresh first so expected quantities account for sales during the count.' },
      { q: 'You can\'t resolve a discrepancy on one line. What do you do with it?', options: ['Confirm it anyway', 'Leave it unconfirmed for management to review', 'Change the expected number', 'Delete the line'], answer: 1, why: 'Do NOT confirm unresolved discrepancies — management provides an adjustment reason.' },
      { q: 'Which subcategories make up the Vapes audit?', options: ['Flower only', '510 Cartridges, All-In-One Vapor, Pod Vapor', 'Tincture, Topical', 'Gummy, Chocolate'], answer: 1, why: 'Vapes = 510 Cartridges, All-In-One Vapor, and Pod Vapor.' },
    ],
  },

  {
    id: 'oj-receiving',
    track: 'leads',
    passport: 'receiving',
    title: 'Receiving Deliveries',
    minutes: 10,
    icon: 'ti-truck-delivery',
    summary: 'Checking in a delivery from the driver to the shelf: verify the shipment, receive it in Metrc, log it in Excel, receive it in Dutchie, then label and put it away.',
    source: 'Product Receiving & Metrc Overview (Eric C., Dec 2026)',
    sections: [
      {
        heading: 'The big picture',
        body: `Every cannabis delivery goes through the same steps, **in this order:**

1. **Verify the shipment** against the paperwork while the driver is here
2. **Metrc:** receive the transfer
3. **Excel:** log it on the inventory intake sheet and scan the paperwork
4. **Dutchie:** enter every product, then receive it
5. **Label it and put it away**

> **The three have to agree.** What's physically here, what Metrc says and what Dutchie says should all match, down to the room.`,
      },
      {
        heading: 'Verify the shipment',
        body: `Do this **before you sign anything:**

- **Right product?** Match each product to its **blue Metrc tag number**. Look closely: a 1g Sour Diesel *cart* and a 1g Sour Diesel *all-in-one* are different products.
- **Keep each blue tag with its product.**
- **Right quantity?** Count it and check off each line on the manifest.
- **Write down the expiration dates.** You'll need them in Dutchie.
- **Is there an invoice?** It should come with the delivery or by email.

**If something's off:**
- **Quantity is wrong:** correct it on the manifest **and** the invoice.
- **A product didn't come at all:** reject that entire line, and correct the manifest and invoice.
- Either way, **ask for a new invoice** to be sent to **david@domesdispensary.com**.

Then **sign all copies** of the manifest and invoice. There are usually two: one for the driver, one for us.`,
      },
      {
        heading: 'Receive it in Metrc',
        body: `1. Log in at **ny.metrc.com**
2. Click **Transfers → Incoming**
3. Find the transfer by manifest or invoice number (first two columns), or by company name (origin) and number of products. **Click to highlight it.**
4. Click **Receive**
5. Under **Location**, enter the room name (**Holding** or **Samples**), and check the box to apply it to all products

**Count was correct?** Scroll to the bottom and click **Receive**.

**Count was off?**
- Change the **receive quantity** on that line, or click **Reject** to reject the whole line.
- Rejecting the entire order? Click the **Reject** box on the right side, then the check mark to apply it to all products.
- Once every product is accounted for, **even the rejected ones**, click **Receive Transfer**.`,
      },
      {
        heading: 'Log it in Excel and scan the paperwork',
        body: `1. Open the Excel sheet to the **current inventory intake page**
2. Fill out all fields. **Copy the vendor name from the "Domes Vendor list" page** so it matches exactly.
3. **Get the invoice amount approved by David (GM), every time.** Ask in **Slack → #inventory-chat** whether it's correct or if more discounts need to come off
4. Record the approved amount on the **Invoice Amount** line, and correct the paper invoice to match

**Scan the manifest and invoice with your phone:**
1. **OneDrive → Inventory Intake → current year → plus sign** to start scanning
2. When all pages are scanned: **Review and edit → Finish**
3. Rename the file using the **"file name" column** in Excel (for example, *2690761-Puff Products Group*)
4. Save to OneDrive
5. **Test the link** by clicking the "file link" column`,
      },
      {
        heading: 'Enter it in Dutchie',
        body: `1. Log in at **horizon.backoffice.dutchie.com** and click **Receive Inventory**
2. **Pending transfer:** choose the correct transfer
3. Choose the **Vendor**
4. Copy and paste the **transaction ID** from the Excel page
5. Choose the **same room you used in Metrc** (Holding or Samples)
6. **Inventory status** is always **Ready**

**Then click into each product:**
- **Rename it to what we call it** by searching the **Catalog product** dropdown. Theirs: "sour diesel 510 1g." Ours: "mfny | sour diesel | 1g | cartridge."
- **Not in the system?** Ask David (GM) to create a product card, or an AGM if he's not available.
- **Check the expiration date** against the product, and change it if it doesn't match.
- **Flower or concentrate:** make sure the **strain** is right.
- **Cannabis products:** set **Get Metrc lab results** to **Yes**.
- **Save package.** It turns from **red to green** when everything needed is filled out.`,
      },
      {
        heading: 'Deliveries that aren\'t in Metrc',
        body: `Some deliveries don't come through Metrc, so there's no pending transfer to choose. Enter them by hand:

1. In Dutchie Backoffice, click **Receive Inventory**
2. Fill out the **Vendor**, paste the **transaction ID** from Excel, choose the **room**, and set status to **Ready**
3. Click **Add item** and fill out the catalog product, quantity, vendor, room, and expiration date if there is one
4. Click **Generate** on the **Package ID** field to create a scanning ID for that item
5. **Save item**`,
      },
      {
        heading: 'Receive or save?',
        body: `Once all packages are saved, compare the Dutchie total to the invoice amount David (GM) approved.

**It matches:**
- Click **Receive**
- Print **one sticker per box, plus 2 extra** (3 boxes = 5 stickers)

**It doesn't match, or you don't know what amount to receive it at:**
- Click **Save**, not Receive
- Message David (GM) with specifics: "Theirs is $1,100, ours is $950."
- Once it's been adjusted, or David approves receiving it as is, reload the Receive Inventory screen and choose **Saved order** from the top dropdown
- Check that every field is accurate, then click **Receive** and print the stickers

> **Never receive an order that doesn't match the invoice unless David (GM) approves it.** An AGM or Lead can't approve it. When in doubt, Save.`,
      },
      {
        heading: 'Put it away',
        body: `After it's received in Dutchie, move the product to the right rooms (Fulfillment, Vault, etc.) **both ways:**
- **physically**, and
- **in Dutchie Backoffice**, on the Inventory tab

**Splitting the blue Metrc tag:**
- **Large portion** stays with the product in **Fulfillment**
- **Small portion** stays with the product in the **Vault**`,
      },
    ],
    quiz: [
      { q: 'How do you confirm you received the right product?', options: ['Go by the driver\'s word', 'Match each product to its blue Metrc tag number', 'Check the box color', 'Compare it to last week\'s order'], answer: 1, why: 'Match each product to its blue Metrc tag number, and keep the tag with its product.' },
      { q: 'The manifest says 50 units, but you count 48. What do you do?', options: ['Sign it and mention it later', 'Correct the manifest and invoice, and ask for a new invoice to be sent to David', 'Refuse the whole delivery', 'Enter 50 so the paperwork matches'], answer: 1, why: 'Correct the quantity on the manifest and invoice, and ask for a new invoice to be sent to david@domesdispensary.com.' },
      { q: 'In Metrc, where do you find a delivery that just arrived?', options: ['Packages > Active', 'Transfers > Incoming', 'Sales > Receipts', 'Transfers > Rejected'], answer: 1, why: 'Go to Transfers > Incoming, then highlight the correct transfer and click Receive.' },
      { q: 'Which room do you choose in Dutchie?', options: ['Always Fulfillment', 'The same room you used in Metrc', 'Always the Vault', 'Leave it blank'], answer: 1, why: 'Use the same room you gave Metrc: Holding or Samples.' },
      { q: 'A package is still red in Dutchie after you save it. What does that mean?', options: ['It\'s ready to sell', 'A field still needs to be filled out', 'It\'s expired', 'It was rejected in Metrc'], answer: 1, why: 'A package turns from red to green when all the appropriate fields are filled out.' },
      { q: 'The invoice says $1,100, but Dutchie adds up to $950. What do you click?', options: ['Receive', 'Save, then message David (GM) with both numbers', 'Reject', 'Delete the order'], answer: 1, why: 'Save it and message David (GM) with the specifics. Never receive an order that doesn\'t match unless he approves it.' },
      { q: 'The total doesn\'t match the invoice and David isn\'t answering. Who else can approve receiving it?', options: ['An AGM', 'Any Team Lead', 'The delivery driver', 'No one. Leave it saved until David responds'], answer: 3, why: 'Only the GM can approve an order that doesn\'t match. An AGM can create product cards when David isn\'t available, but can\'t approve invoice amounts.' },
      { q: 'You received 3 boxes of a product. How many stickers do you print?', options: ['3', '4', '5', '6'], answer: 2, why: 'One per box, plus 2 extra: 3 boxes = 5 stickers.' },
      { q: 'You\'re splitting a product between Fulfillment and the Vault. Where does the large portion of the blue Metrc tag go?', options: ['With the product in Fulfillment', 'With the product in the Vault', 'In the recycling', 'Stapled to the invoice'], answer: 0, why: 'The large portion stays with the product in Fulfillment. The small portion stays with the product in the Vault.' },
    ],
  },

  {
    id: 'oj-closing',
    track: 'leads',
    passport: 'closing',
    title: 'Team Lead Closing SOP',
    minutes: 6,
    icon: 'ti-lock',
    summary: 'The nightly close after all registers are closed: lock up, drawers, tips, cash deposit, counts, cash room, and shutdown.',
    source: 'Team Lead Closing SOP Training Passport',
    sections: [
      {
        heading: 'Lock the store and collect drawers',
        body: `**Nightly, after closing all registers — start at 9:00 PM.**

1. **Turn the physical lock** on the front door.
2. **Lock the door from the app** on the computer.
3. Bring **all drawers to the cash room** and stack them on the safe **in order**.
4. **Verify the coin amounts** for each drawer on the wall chart.`,
      },
      {
        heading: 'Process tips — first',
        body: `> Process tips **first** so the Cash Recycler is free for the cash deposit.

1. Bring tips (bills + coins) to the cash room.
2. **Buy Change:** run the tip bills through the Cash Recycler.
3. **Total** = resulting bills + rejected bills + coins.
4. Fill out a deposit slip; put tips in the **BLUE bag**.
5. Enter the tip amount on the **Daily Reconciliation Sheet**.`,
      },
      {
        heading: 'Cash deposit',
        body: `1. Record the **Cash Deposit amount** from the Reconciliation Sheet.
2. Calculate the amount to Cash Out: **Cash Deposit − rejected bills − coins.**
3. **Cash Out** that amount from the recycler.
4. Fill out a deposit slip; put it in the **GREEN bag** with the bills, **rejected bills, and coins.**

> **Don't forget rejected bills and coins** — they cause reconciliation discrepancies.

**Cheat sheet:** **BLUE = tips** + slip · **GREEN = cash deposit** + slip`,
      },
      {
        heading: 'Count, secure, shut down',
        body: `**Count remaining coin & cash:**
- (a) rolled coins — quarters, dimes, nickels
- (b) loose coins in register drawers (record on the wall sheet)
- (c) the Cash Recycler total
- Enter (a), (b), (c) on the Reconciliation Sheet.

**Secure the cash room:** **lock the safe** and **close the interior cash room door** — *before* moving to the front of house.

**Front of house & shutdown:**
- Put tip jars back out front
- Green bin at each register (debit receipts)
- Bring all online orders back to the vault
- **Cancel today's unpicked orders**
- Turn off front-of-house lights
- Restart vault computers
- Close the hatch to the vault
- Run the dishwasher if needed
- **Set the alarm to Away** — and go home!`,
      },
    ],
    quiz: [
      { q: 'Why do you process tips before the cash deposit?', options: ['Tips are more important', 'So the Cash Recycler is free for the cash deposit', 'It\'s alphabetical', 'No reason'], answer: 1, why: 'Process tips first so the Cash Recycler is free for the cash deposit.' },
      { q: 'Which bag holds the tips?', options: ['Green', 'Blue', 'Red', 'Clear'], answer: 1, why: 'BLUE bag = tips + deposit slip; GREEN bag = cash deposit + deposit slip.' },
      { q: 'How do you calculate the amount to Cash Out?', options: ['Cash Deposit + coins', 'Cash Deposit − rejected bills − coins', 'Recycler total ÷ 2', 'Tips − coins'], answer: 1, why: 'Amount to Cash Out = Cash Deposit amount minus rejected bills minus coins.' },
      { q: 'What commonly causes reconciliation discrepancies at close?', options: ['Forgetting rejected bills and coins', 'Turning off the lights', 'Restarting computers', 'Running the dishwasher'], answer: 0, why: 'Don\'t forget rejected bills and coins — they cause reconciliation discrepancies.' },
      { q: 'When must the safe be locked and the cash room door closed?', options: ['At the very end', 'Before moving to front of house', 'Only on weekends', 'Before counting coins'], answer: 1, why: 'Safe locked + door closed BEFORE moving to front of house.' },
      { q: 'What\'s the very last step?', options: ['Close the vault hatch', 'Set the alarm to Away', 'Cancel unpicked orders', 'Restart vault computers'], answer: 1, why: 'Set alarm to Away & go home!' },
    ],
  },
]
