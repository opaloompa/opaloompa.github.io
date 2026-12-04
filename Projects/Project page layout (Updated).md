# Project Page Layout

This document defines the standard structure and storytelling approach for project and case-study pages in my portfolio.

The project pages should feel like a visual story rather than a traditional written report.

Use the project content files as the source of truth for the actual project information. Do not invent project details, metrics, responsibilities, or outcomes.

---

## Rule Priority

When rules in this document conflict, follow this order:

1. **Content Preservation** (never lose or shorten my content)
2. **Factual accuracy** (never invent)
3. **SCQA storytelling structure**
4. **SEO writing**
5. **Visual presentation and brevity preferences**

Example: if a "short paragraphs" or "avoid excessive text" guideline would require cutting content from the case study, Content Preservation wins. Solve it with layout (cards, accordions, columns, visuals), not by deleting words.

---

## Content Preservation (Non-Negotiable)

Codex, Claude, or any other AI tool building my website must NOT alter my case study content by removing or shortening any section.

Specifically:

- Do not delete, merge away, skip, or collapse any section, paragraph, bullet, quote, statistic, insight, or detail that exists in the project `.md` file.
- Do not summarize, condense, truncate, or "tighten" my content to fit a layout.
- Do not replace my content with a shorter paraphrase.
- Do not change the meaning, numbers, names, dates, or outcomes.
- Do not reorder content in a way that changes the logic of my argument.
- If a section feels long, solve it with design: split into cards, use columns, tabs, accordions, expandable details, or visual components. The full text must remain on the page and in the HTML (collapsed content must still be present in the DOM, not removed or lazy-loaded away from crawlers).
- Everything in the source file must appear on the page. If something cannot be placed, flag it in a note to me. Never silently drop it.

What is allowed:

- Fixing clear typos and grammar errors without changing meaning.
- Light rewording for clarity and SEO (see below), as long as no information is lost and the length is equal or longer, never shorter.
- Adding structure (headings, subheadings, alt text, captions, metadata) around my content.

Before finishing, verify: every section, paragraph, list item, quote, and figure in the source file is present on the page.

---

## SEO and Search Indexing

Improve the writing and page markup so the case study can be found and indexed by search engines, without compromising Content Preservation or accuracy.

### On-page writing

- Use natural, specific language that includes the terms a recruiter or hiring manager would search for (for example: product type, domain, platform, method, industry, role, e.g. "UX case study", "fintech", "credit product design"). Only use terms that truthfully describe the project.
- Put the primary topic or keyword early in the page title, H1, and first paragraph.
- Do not keyword-stuff. Writing must still sound like me: clear, conversational, specific.
- Write descriptive headings that make sense out of context (a reader landing on a heading from search should understand it).
- Use descriptive link text (never "click here").
- Expand vague phrases into specific ones when the source supports it (for example, "the app" becomes the actual product name).

### Page-level metadata (generate for every project page)

- `<title>`: roughly 50 to 60 characters, includes project name, role or category, and my name.
- Meta description: roughly 140 to 160 characters, summarizes the problem and outcome using only documented facts.
- One H1 only (the project title). Use H2 for main sections and H3 for subsections in a logical order, with no skipped levels.
- Clean, readable URL slug based on the project name (lowercase, hyphenated).
- Open Graph and Twitter card tags (title, description, hero image).
- Canonical URL.
- JSON-LD structured data where appropriate (for example `CreativeWork` or `Article` with author, datePublished, about).

### Images and media

- Meaningful `alt` text for every image describing what it shows and why it matters.
- Descriptive file names (for example `paypay-credit-onboarding-flow.png`, not `final_v3.png`).
- Visual components built in HTML/CSS (flows, insight cards, stats) must use real text in the DOM, not text baked into images, so it is indexable.
- Use semantic HTML (`<section>`, `<article>`, `<figure>`, `<figcaption>`, `<blockquote>`, `<nav>`).

### Technical

- Server-rendered or statically generated HTML so content is crawlable without JavaScript.
- Internal links between related projects and back to the portfolio index.
- Fast loading: lazy-load below-the-fold images, set image dimensions to prevent layout shift.
- Sticky section navigation must use real anchor links with matching section IDs.

---

## Storytelling Framework: SCQA

The page narrative follows **SCQA**: Situation, Complication, Question, Answer.

### Mapping SCQA to the page sections

| SCQA             | Page sections it covers                                         |
| ---------------- | --------------------------------------------------------------- |
| **Situation**    | Context                                                         |
| **Complication** | Problem, plus the supporting evidence from Research / Discovery |
| **Question**     | Insights and Opportunity / Direction (including HMW statements) |
| **Answer**       | Exploration, Solution, Impact / Outcome                         |

Hero, Overview, Reflection, and Next Project sit outside the SCQA arc and keep their own simple labels.

### Title rule for SCQA sections

**Never use generic framework labels as visible titles.** Do not use headings like "Situation", "Complication", "Question", "Answer", "Context", "Problem", "Solution", or "Impact" on their own.

Instead, each SCQA section gets a **catchy, contextual title** (a phrase or full sentence) that:

- Is specific to this project, product, users, or industry.
- Tells the reader what the section is about at a glance.
- Creates curiosity or tension without being clickbait.
- Is factually true to the content below it.
- Naturally includes a relevant keyword where it fits (supports SEO).
- Reads like something a person would say, not a template.

Good pattern examples (illustrative only, always rewrite for the actual project):

- Situation: "Millions of users already trusted the app, but not yet with their credit"
- Complication: "Why signing up for credit felt harder than spending it"
- Question: "How might we make a credit decision feel as easy as a payment?"
- Answer: "One flow, three taps: redesigning credit onboarding"

Bad examples (never use):

- "Situation" / "Context"
- "Complication" / "The Problem"
- "Question" / "Research Questions"
- "Answer" / "Our Solution"

### Handling the titles

- Do not invent facts to make a title catchier. A title may only reflect what the source content supports.
- For accessibility and navigation, the sticky section nav and anchor IDs may use short plain labels (for example `#context`, `#problem`) while the visible heading uses the catchy title. Alternatively, the nav can display a short version of the catchy title.
- Keep each title under roughly 12 words. Subsections inside an SCQA section can use simple descriptive H3 headings.
- Titles are additive. They never replace or shorten the body content under them.

---

## Overall Page Structure

Each project page should generally follow this structure:

1. Project Hero
2. Project Overview / Metadata
3. Context
4. Problem
5. Research / Discovery
6. Insights
7. Opportunity / Direction
8. Exploration
9. Solution
10. Impact / Outcome
11. Reflection / Learnings
12. Next Project

Not every project needs every section.

Only show sections that have meaningful content in the project document. (This means omit a section only when the source has no content for it. It never means removing content that exists.)

---

## 1. Project Hero

The hero should immediately communicate:

- Project name
- Short project description
- My role
- Company / client
- Year
- Project type or category
- Hero visual

The hero should be visually prominent but relatively simple. The project name is the page's H1.

---

## 2. Project Overview

Present important project information in a compact metadata layout.

Suggested information:

- Role
- Company
- Timeline
- Team
- Platform
- Contribution

Do not display metadata that is unavailable in the project content.

---

## 3. Context (SCQA: Situation)

Explain the situation surrounding the project.

This section should answer:

- What was happening?
- Why did this project exist?
- What triggered the project?
- Who was affected?

Keep this section visual where possible. Use a catchy, contextual title (see SCQA title rule).

---

## 4. Problem (SCQA: Complication)

Clearly communicate the problem being addressed.

If appropriate, include:

- Problem statement
- User pain points
- Business problem
- Existing experience
- Supporting evidence

Do not turn this into a long block of text if the information can be communicated visually. Present it with cards, callouts, or comparisons, while keeping all of the original content.

---

## 5. Research / Discovery

Show how the problem was investigated.

Possible components:

- Research methods
- User interviews
- Usability testing
- Data
- Existing user flow
- Journey maps
- Competitive analysis

When a process or flow is provided, prefer creating it as an HTML/CSS visual component rather than flattening it into an image.

---

## 6. Insights (SCQA: Question)

Highlight the important findings from the research.

Insights can be presented as:

- Insight cards
- Statistics
- Quotes
- Before/after comparisons
- User journey observations

Prioritize visual hierarchy over large amounts of text.

---

## 7. Opportunity / Direction (SCQA: Question)

Explain how the insights influenced the product direction.

Possible components:

- Opportunity areas
- HMW statements
- Design principles
- Product principles
- Prioritization
- Strategic decisions

---

## 8. Exploration (SCQA: Answer)

Show how the solution evolved.

Possible components:

- Early concepts
- Wireframes
- User flows
- Design explorations
- Iterations
- Rejected concepts
- Design decisions

When showing multiple iterations, make the progression easy to understand.

---

## 9. Solution (SCQA: Answer)

Present the final solution.

Use:

- UI screens
- Annotated screens
- Interaction examples
- Feature explanations
- Before/after comparisons
- Supporting diagrams

The solution section should focus on explaining the design decisions, not simply displaying screenshots.

---

## 10. Impact / Outcome (SCQA: Answer)

Show measurable or documented outcomes when available.

Examples:

- Product metrics
- Adoption
- Conversion
- Engagement
- Business outcomes
- User feedback

Never invent or estimate metrics.

If no measurable impact is available, explain the documented outcome instead.

---

## 11. Reflection / Learnings

Include meaningful reflections from the project when available.

Possible topics:

- What I learned
- What I would change
- Design trade-offs
- Collaboration lessons
- Constraints
- What happened after launch

This section should be personal. Do not shorten it.

---

## 12. Next Project

End the page with navigation to another relevant project.

Show:

- Project title
- Short description
- Thumbnail / visual
- Link

---

# Visual Components

The portfolio should support reusable visual components such as:

### Flow Diagram

Used for:

- Existing flows
- New flows
- User journeys
- Product processes

### Insight Cards

Used for:

- Research findings
- Key observations
- Tensions
- Design principles

### Statistics

Used for:

- Research data
- Product metrics
- Business information

### Quote

Used for:

- User quotes
- Stakeholder quotes
- Important statements

### Image / UI Gallery

Used for:

- Product screens
- Wireframes
- Visual explorations
- Final designs

### Before / After

Used when comparing an existing experience with the proposed solution.

### Sticky Section Navigation

Long case studies can use a sticky sidebar that highlights the current section while scrolling.

---

# Writing Style

Project pages should:

- Be clear and conversational
- Avoid unnecessary corporate language
- Use short paragraphs (break long text into more paragraphs, never cut it)
- Prefer visual storytelling over long explanations
- Explain the reasoning behind design decisions
- Be specific rather than generic
- Preserve factual accuracy
- Be written for both people and search engines (see SEO section)

Avoid:

- Generic UX terminology without explanation
- Repeating the same information
- Making unsupported claims
- Inventing metrics or outcomes
- Generic section titles (see SCQA title rule)
- Removing or shortening my content

---

# Important Rules

This document defines the page structure and presentation principles.

The individual project `.md` files contain the actual project content.

Do not copy the content from one project into another.

If a project does not contain information for a particular section, omit that section rather than inventing content.

Never remove, merge away, or shorten any content that exists in a project file. If unsure whether something fits, keep it and ask me.

## Final Checklist (run before delivering any project page)

- \[ ] Every section, paragraph, list, quote, and statistic from the source `.md` is on the page
- \[ ] No content was shortened, summarized, or silently dropped
- \[ ] No invented details, metrics, or outcomes
- \[ ] SCQA sections have catchy, contextual titles (no generic labels)
- \[ ] Title tag, meta description, single H1, logical H2/H3 hierarchy
- \[ ] Alt text, descriptive file names, and semantic HTML
- \[ ] Visual components use real text in the DOM
- \[ ] Open Graph tags and structured data included
