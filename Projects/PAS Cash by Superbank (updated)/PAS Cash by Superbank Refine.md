# PAS Cash by Superbank

Description: Designing flexible digital borrowing with clear costs and repayment management.
Tags: Prototyping, UX Design, UX Research
Timeline: 2024

## Overview

PAS Cash (Pinjaman Atur Sendiri) is an unsecured digital loan from Superbank, offered in the bank's own app and through Grab and OVO. It began as a pilot localized from GXS FlexiLoan, Singapore's digital credit line. The pilot proved there was demand, but not fit: borrowers found it too complex.

I led the redesign of the core product experience, from the first look at the dashboard through borrowing and repayment. Many of the problems I found were not screen problems. They came from product rules, business rules, and engineering logic. So the work was as much about changing those rules, together with Product, Business, and Engineering, as about redrawing screens.

<aside>
❓

**The question that guided the work**

**H**ow do we make the full cost of a loan clear and easy to grasp, without asking borrowers to decode financial terms?

</aside>

<aside>
🚧

**The biggest trade-off**

We gave up flexible early repayment to make the loan understandable, and we designed the experience so that trade felt fair.

</aside>

## My responsibilities

1. **Superbank in-app experience (direct ownership):** Designed the core flows from dashboard and disbursement through loan details and repayment. The onboarding team supported sign-up.
2. **Product and business alignment:** Worked with Product, Business, and Engineering to turn confusing rules, such as the payment holiday and the multi-state entry card, into decisions the interface could explain or no longer needed to explain.
3. **Research:** Ran qualitative research with 10 users before the redesign to find what borrowers needed to see, and tested the redesigned empty state with 10 users.
4. **Design-system governance for lending:** Documented when to use Superbank's design system components and when a one-off component was justified. Fewer one-off components made developer handoff easier and reduced development time.
5. **Cross-stream collaboration:** Worked with the Superbank onboarding team, OVO, and Grab to connect loan onboarding across the ecosystem. Existing partner-user data supported a simpler sign-up flow.

---

## The pilot was generating complaints

![GxS & PAS Initial Design - Localized Effort.png](PAS%20Cash%20by%20Superbank/GxS__PAS_Initial_Design_-_Localized_Effort.png)

The pilot showed demand for the product, but borrowers found parts of it hard to understand.

> One complaint captured the problem: **“Why did my bill go up?”**

Paying two installments early could earn an interest discount and leave the borrower with nothing due the following month. But the early payment covered interest only up to the payment date. The remaining interest moved into the next installment, increasing the bill. The app didn’t explain the change, so borrowers contacted Customer Experience to ask why they owed more.

That complaint pointed to a wider issue: **people had to interpret the product’s rules and screens to understand what they owed and what would happen next.**

## Research revealed four decisions to make

Before redesigning, I interviewed 10 users and reviewed competitor experiences and Customer Experience feedback. The findings helped connect what borrowers struggled with to what the product needed to change.

| Input | What it revealed | Design decision |
| --- | --- | --- |
| Customer Experience contacts about a higher bill after early payment | The repayment rule produced an unexpected amount | Change the repayment options |
| 6 of 10 users wanted to know their total remaining payable | Installment amounts and counters didn’t answer “How much do I still owe?” | Lead with the remaining payable |
| The dashboard gave Borrow, History, and Information equal weight | The main borrowing action was easy to miss | Give borrowing clear priority |
| The home-screen card had two tap areas with destinations that changed by loan state | A tap could lead somewhere unexpected or skip the loan overview | Give the card one destination |

The research shifted the work from localizing the pilot’s screens to making the loan easier to understand at each decision point.

## What changed

### We changed the repayment rule

We considered keeping early partial repayment and explaining the interest carry-over, allowing full payoff only, or removing partial early repayment. Together with Product and Business, we chose to remove partial prepayment.

Borrowers can pay the current installment or pay off the full loan. The experience also encourages them to wait for billing and pay multiple active loans together.

This removed the unexpected increase caused by carried-over interest and kept the bill aligned with what borrowers expected. The trade-off was real: borrowers lost flexibility they had used. The decision made the repayment rule simpler, but it also meant we had to make the remaining choices clear and manageable.

**Before — early partial repayment and the payment holiday**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/repayment rule-before.svg" />

**After — pay the current installment or the full loan**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/repayment rule-after.svg" />

**What changed**

- Removed early partial repayment, which could leave interest to carry into a later bill.
- Kept the choice to pay the current installment or repay the full loan.
- Grouped active loans at billing time so borrowers can review and pay them together.

### We gave the entry card one job

The pilot’s home-screen card had two tap areas, and their destinations changed depending on the loan state. The redesigned card always opens the dashboard.

Borrowers can review their loan before choosing what to do. The simpler behavior also reduced the number of state-specific destinations that Product and Engineering needed to maintain.

**Before and annotation states**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/entry point-before-hidden.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/entry point-before-reveal.svg" />

**After**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/entry point-after.svg" />

**What changed**

- Removed the separate tap destination that could bypass the dashboard.
- Made the whole card open one destination: the dashboard.
- Let borrowers review the loan before deciding what to do.

### We made the main dashboard action clear

Borrowing became the dashboard’s primary action, while History and Information remained available as secondary options.

We also replaced the blank first-time dashboard with an explanation of the product’s value. In a test with 10 users, 7 said seeing the USP strengthened their decision and trust in using PAS.

**Action priority**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/dashboard-before-hidden.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/dashboard-before-reveal.svg" />

**First-time dashboard**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/dashboard-after-hidden.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/dashboard-after-reveal.svg" />

**What changed**

- Made Borrow the primary dashboard action while keeping History and Information available.
- Replaced the blank first-time dashboard with an explanation of the product’s value.
- In post-redesign testing, 7 of 10 users said the USP strengthened their decision and trust.

### We showed the total amount still owed

The pilot emphasized the next installment and due date. Users wanted to understand their total remaining obligation, so the redesigned active-loan view leads with the remaining payable.

**Loan-card comparison**

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/loan card-before-hidden.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/loan card-before-reveal.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/loan card-after-hidden.svg" />

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/loan card-after-reveal.svg" />


**What changed**

- Replaced the next installment amount with the remaining payable.
- Removed the due date because the loans share the same due date.
- Kept the installment count to show repayment progress.

## Overall flow

### **Discover PAS** during onboarding, from a home-screen widget, or through Grab and OVO.

New-to-bank users could find PAS during onboarding and choose to opt in then or later. A home-screen widget and contextual entry points in Grab and OVO made the offer discoverable without relying on intrusive pop-ups.

![PAS discovery during Superbank onboarding proccess](PAS%20Cash%20by%20Superbank/PAS_Cash_-_Discovery_Nudge.png)

PAS discovery during Superbank onboarding proccess

![PAS discovery for Existing-to-Bank user](PAS%20Cash%20by%20Superbank/PAS_Cash_-_ETB_Application.png)

PAS discovery for Existing-to-Bank user

![PAS discovery on ecosystem - OVO](PAS%20Cash%20by%20Superbank/PAS_Cash_-_Integration_in_OVO.png)

PAS discovery on ecosystem - OVO

### **Choose a loan amount and repayment date.**

Daily interest updates as the borrower adjusts the amount, and the date can be chosen around when income arrives.

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/Disbursement Flow.svg" alt="Disbursement journey on updated dashboard" />

Disbursement journey on updated dashboard

<img src="/Projects/PAS Cash by Superbank (updated)/PAS Cash by Superbank Refine.assets/Select Due Date Flow.svg" alt="Selecting due date during the disbursement" />

Selecting due date during the disbursement

### Review the cost before confirming

The amount received and total repayment come first; a cost breakdown is one tap away, with full terms available.

<Embed
src="assets/PAS Cash/preview_ui_tenor_bulanan.html"
style="width: 100%; height: 480px; border: 0; background: transparent; display: block;" loading="lazy" allowtransparency="true" title="Simulasi Tenor Bulanan">
/>
**Track and repay.**

The dashboard shows the remaining payable and reminders closer to the due date. Borrowers can pay the current installment or the full loan.

<Embed
  src="assets/PAS Cash/pas-billing-states.html"
  style="width: 100%; height: 900px; border: 0; background: transparent; display: block;"
  loading="lazy"
  allowtransparency="true"
  title="Pinjaman Atur Sendiri billing states"
/>



## Interactive Prototype: Pinjaman Atur Sendiri (Billing States)

- **Component ID:** `pas-billing-states`
- **Design system:** Reuse existing repository design tokens, typography (`Inter`), spacing scale, surface colors, border radii, and button/tab/banner components. Do not introduce hardcoded colors or duplicate styles unless a token does not exist yet.
- **Embed / container:** Inline component on a transparent outer canvas (`background: transparent`) with symmetric `36px` top/bottom padding (and `postMessage` height sync only if embedded via `<iframe>`).
- **Interactive controls:**
  - Top state switcher (`role="tablist"` / `aria-selected`): `Not Generated`, `Before Due Date`, `D-7 Due Date`, `D-1 Due Date`
  - Smooth fade transition between states
  - Phone header icons and action buttons remain purely visual (no alerts, modals, or toast messages on click)
- **States & copy (preserve exact numbers and wording):**
  - **Not Generated**
    - Limit: `Rp11.031.922 / Rp20.000.000`, Terpakai: `Rp10.000.000`
    - Hero CTA: `Tarik Dana` (primary/solid variant)
    - Section: `Tagihan Kamu` — summary (`Rp1.816.667`, `15 Jun 2024`) + horizontal cards (*Bayar fleksibel*, *Biaya transparan*)
  - **Before Due Date**
    - Same limit block, Hero CTA: `Tarik Dana` (primary/solid variant)
    - Bill card (`Juni 2024`): `Rp1.966.000`, `Jatuh tempo 15 Jun 2024`
    - Bill CTA: `Bayar Tagihan` (outlined/secondary variant)
  - **D-7 Due Date**
    - Same limit block, Hero CTA: `Tarik Dana` (outlined/secondary variant)
    - Info banner: `Jatuh tempo 7 hari lagi. Boleh bayar sekarang atau tunggu Autodebet aja`
    - Bill card (`Juni 2024`): `Rp1.966.000`, `Jatuh tempo 15 Jun 2024`
    - Bill CTA: `Bayar Tagihan` (primary/solid variant)
  - **D-1 Due Date**
    - Same limit block, Hero CTA: `Tarik Dana` (outlined/secondary variant)
    - Warning banner: `Saldo Tabungan Utama akan didebet otomatis besok pada 06:00 WIB.`
    - Bill card (`Juni 2024`): `Rp1.966.000`, `Jatuh tempo 15 Jun 2024`
    - Bill CTA: `Bayar Tagihan` (primary/solid variant)
- **Constraints:** Tabular numerals for currency figures; responsive on mobile with no outer scrollbars.

## Outcomes

Post-redesign usability testing for **Pinjaman Atur Sendiri (PAS)** improved both confidence and speed: **7 of 10 users** said the value proposition in the empty state strengthened their trust in the product, and loan disbursement time on task dropped by **4 seconds** (from **118s to 114s**).


At the broader product and ecosystem level, project records also cite **60% of total users** coming from the **Grab–OVO integration**, **4M+ new active users**, and **Rp6.2 trillion in gross loan disbursements** (up from **Rp2.92 trillion**)—results driven by the wider team rather than my design alone.

## Key learnings

- **A confusing screen can point to a confusing rule.** The payment-holiday complaint was resolved by changing the repayment options, not by adding an explanation to the same mechanic.
- **Simplifying a product can mean giving something up.** Removing partial repayment improved clarity but reduced flexibility. That trade needed agreement across Product and Business.
- **Lead with the answer people need.** Borrowers wanted to understand what they owed, so the redesigned dashboard made the remaining payable prominent.
- **Localization includes product assumptions.** Adapting the pilot meant reconsidering how its rules and choices would be understood in the local context, not only changing language and requirements.
