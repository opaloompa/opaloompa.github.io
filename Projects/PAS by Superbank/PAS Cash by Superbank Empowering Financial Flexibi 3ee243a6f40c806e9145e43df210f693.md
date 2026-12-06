---
title: PAS Cash by Superbank
description: Designing flexible digital borrowing with clear costs and repayment management.
tags:
  - UX Design
  - UX Research
---
# PAS Cash by Superbank

Tags: UX Design, UX Research  
Timeline: Q1 2024  
Collaborators: 1 UX Writer, 2 UX Designers, 2 Project Managers

![PAS Cash by Superbank thumbnail and cover](../../assets/Thumbnail_PAS-by-superbank.png)

## Overview

PAS Cash (Pinjaman Atur Sendiri) is an unsecured digital loan product developed by Superbank and integrated with ecosystem apps including Grab and OVO. It was designed to make borrowing more flexible and clearer about costs.

The work addressed rigid repayment dates, opaque pricing, and application fatigue. The experience connected discovery and onboarding with loan selection, disbursement, and ongoing repayment management.

## My responsibilities

1. **Superbank in-app experience (direct ownership):** Designed the core product flows from disbursement through loan details and repayment. The onboarding team supported the user sign-up process.
2. **Design-system governance for lending:** Documented the rules for using Superbank’s design system and local components across PAS and the lending product, including when a one-off component was justified. Using fewer one-off components made developer handoff easier and reduced development time.
3. **Cross-stream collaboration (co-creation):** Worked with the Superbank onboarding team, OVO, and Grab to connect loan onboarding across the ecosystem. Existing partner-user data supported a simpler sign-up flow.
4. **User testing:** Ran user testing on the disbursement process to assess whether users understood the fees. The project source does not include the findings.

## Context

The project considered three user groups across the Grab and OVO ecosystems:

- **Gig economy workers:** Variable daily or weekly income can make fixed repayment dates difficult to manage.
- **Micro-merchants:** Daily cash flow and inventory needs can change quickly.
- **Digital-native professionals:** A steady salary can still leave people short of cash before payday.

## Problem

The project source identified three problems in digital lending:

1. **Rigid repayment schedules:** Fixed deadlines may not align with a borrower’s payday or income cycle.
2. **Unclear costs:** Users could be unsure why the amount disbursed differed from what they expected.
3. **Application fatigue:** Repeated documents, long forms, and verification delays made applications feel burdensome.

## Key decisions

### Let borrowers choose a repayment date

I designed the borrowing flow so users could choose a preferred repayment date instead of relying only on a fixed schedule. The source connects this choice to varied cash-flow timing. Adding choice also makes it important to keep the date and repayment terms easy to understand.

### Make borrowing costs clear before confirmation

I tested the disbursement flow for fee transparency and designed a pre-confirmation summary that separates the amount disbursed from the total repayment amount, with contextual explanations. The source does not report the test findings or a measured design-level outcome.

### Use shared components by default

I documented when lending screens should use existing Superbank design-system components and when a custom component was warranted. This reduced one-off components and made developer handoff easier, while retaining custom UI where existing components did not fit.

## Solution

### Discovery and access

New-to-bank users could find PAS during onboarding and choose to opt in then or later. A home-screen widget and contextual entry points in Grab and OVO made the offer discoverable without relying on intrusive pop-ups.

![PAS Cash discovery prompt](./PAS%20Cash%20-%20Discovery%20Nudge.png)

![PAS Cash application flow for existing customers](./PAS%20Cash%20-%20ETB%20Application.png)

![PAS Cash entry point in OVO](./PAS%20Cash%20-%20Integration%20in%20OVO.png)

### Borrowing and cost review

An interactive slider let users choose a loan amount and preferred repayment date. Daily interest updated as the amount changed. Before confirmation, the cost summary separated the amount disbursed from the total repayment amount and used contextual explanations for terms.

![PAS Cash disbursement and amount selection](./PAS%20Cash%20Disbursement.png)

![PAS Cash repayment date selection](./PAS%20Cash%20-%20Change%20Due%20Date.png)

### Repayment management

The dashboard prioritized remaining balance and the next payment. Reminder cards appeared closer to the due date, and borrowers could repay individual loans early.

![PAS Cash repayment dashboard](./Dashboard%20State.png)

![Repaying an individual PAS Cash loan](./Individual%20Repayment.png)

![Managing multiple PAS Cash repayments](./Multiple%20Repayment.png)

## Impact and outcomes

### Business/product context

Per the project source:

- **4M+ active users** across PAS and the GROVO ecosystem integration.
- **Rp6.2 trillion** in gross loan disbursements, up from Rp2.92 trillion.

These product-level figures are not attributed to my design work.

### Design-level outcome

I tested the disbursement flow to evaluate fee transparency. The project source does not document the findings or another measured design-level outcome.

## Reflection

The project reinforced the need to balance transparency with a clear information hierarchy. Showing costs before confirmation can address uncertainty, while too many dense financial details can overwhelm borrowers. The source frames flexible repayment and contextual ecosystem access as important product choices, but does not provide a causal evaluation of their effect on repayment or conversion.

## Next project

[OVO Nabung by Superbank](../OVO%20Nabung%20by%20Superbank/OVO%20Nabung%20by%20Superbank%203ee243a6f40c803d982ada4ada31e922.md)
