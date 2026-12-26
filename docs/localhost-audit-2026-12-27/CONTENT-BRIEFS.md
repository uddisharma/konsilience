# Content briefs: Managed DevOps and Observability & SRE

**For:** Hardik and the engineers who will review the text. Nothing here is live. Every sentence in the drafts uses either a fact the site already states or a general explanation of the technique, with no claim about Konsilience that the site doesn't already make. Items that need a team answer are listed once at the end and are not in the draft text.

**Correction to my earlier message:** these two pages are not fully generic. They already have their own intro, four hero stats, four "what's included" items and a tool list. What is generic is the FAQ (three of four questions are the same sentence with the service name swapped in), and there is no deliverables section. The briefs target exactly that.

---

## Brief 1: Managed DevOps (`/services/managed-devops`)

### Search intent
Commercial. A buyer comparing providers who would run delivery and infrastructure for them. Pages that rank for this are vendor service pages: a definition, a scope list, tools, response-time commitments and how pricing works. Audience: a CTO or head of engineering who knows what DevOps is.

### Competitor view (what I could observe)
Search results were vendor pages (Pythian, ScienceSoft, Bacancy, HyScaler, XenonStack). I did not open them or score them. Their pages commonly list: infrastructure management, CI/CD maintenance, 24/7 monitoring, backup and disaster recovery, patching, security and compliance monitoring, Kubernetes, response-time SLAs, and a defined scope with a collaboration plan.
- Gap versus our page: we state scope and response times in one line each. We say nothing about *how* the retainer works day to day, and our FAQ is generic.
- Not borrowed: 24/7 coverage, disaster recovery and security monitoring. The site doesn't claim them, so they stay out until the team confirms.

### Keep as is
Intro, the four hero stats, the four "What's included" items, the tool list, the "who owns the work" and "alongside in-house team" FAQs.

### Add
**1. A "Who it suits" paragraph (about 60 words)**
> Managed DevOps suits teams that ship regularly but don't want to hire a full platform group: a product company with a small engineering team, or a business whose system needs steady care between releases. If you already have strong DevOps engineers, we work alongside them instead of replacing them.

**2. Deliverables (four items, all restating what the page already promises)**
- **Maintained build and deploy pipelines:** we own the pipeline and keep releases moving.
- **A patching, upgrade and backup schedule:** infrastructure operations handled on a calendar, not on request.
- **Incident handling against agreed response times:** alerts picked up and incidents supported, measured against what we agree with you.
- **One monthly report:** uptime, deployment frequency, incidents and cost, written so you can hand it to leadership.

**3. Four page-specific FAQs (replace the three generic ones; keep the last two)**
- **What does a managed DevOps retainer cover?**
  Four things. We own your build and deploy pipeline and keep releases moving. We run infrastructure operations such as patching, upgrades, backups and capacity on a schedule. We handle alerts and support incidents with agreed response times. And each month you get one report with uptime, deployment frequency, incidents and cost.
- **How is a retainer different from hiring a DevOps engineer?**
  A hire gives you one person's time and skills. A retainer gives you a team with an agreed scope and agreed response times, and a report that shows what was done. If you already have in-house DevOps engineers, we can work alongside them rather than instead of them.
- **What do "agreed response times" mean in practice?**
  Before work starts we agree with you how quickly we respond when something breaks, and we report against it each month, so you can see whether it was met.
- **Which tools and clouds do you work with?**
  Our retainers typically run on AWS, Kubernetes, Terraform, GitHub Actions, Grafana and PagerDuty. If your stack differs, we agree that in the first scoping call.

### Recommended meta (shown as `title` + site suffix, so 49 characters in the browser)
- **Title:** `Managed DevOps Services on Retainer` (renders as "Managed DevOps Services on Retainer | Konsilience")
- **Description (149):** A senior DevOps team runs your pipelines, infrastructure and releases on retainer, with agreed response times and a monthly report. Get a free quote.

### Information gain: what only your team can add
What would make this page better than the competitors' is one real, specific thing: a typical first month, an anonymised example of an incident handled, or the real response-time bands. I cannot write those. Until the team provides one, the page differs from its twin mainly through the items above.

### E-E-A-T
A named engineer as reviewer, a visible "last updated" date, and the real response-time commitment once confirmed.

### Internal links
CI/CD & Infrastructure as Code (`/services/ci-cd-and-infrastructure-as-code`), Observability & SRE (`/services/observability-and-sre`), Cloud Cost Optimization (`/services/cloud-cost-optimization`), Cloud Migration (`/services/cloud-migration`).

---

## Brief 2: Observability & SRE (`/services/observability-and-sre`)

### Search intent
Mixed: informational (what SLOs and error budgets are) leading to commercial (who can set this up for us). Search results were mostly concept pages (Google's SRE workbook, IBM, Dynatrace), with few vendor service pages. Audience: engineers and engineering leaders who are unsure where to start.

### Competitor view
The concept pages that rank are explanations, not service pages. A service page that first explains the idea plainly, then shows what we deliver, fits that gap. I did not find a standard deliverables list to compare against.

### Keep as is
Intro, the four hero stats, the four "What's included" items, the tool list, the two last FAQs.

### Add
**1. A "Where teams usually start" paragraph (about 70 words), general explanation only**
> Most teams start with the same problem: they learn about trouble from a customer, not from their own systems. The fix isn't more dashboards. It's agreeing what "reliable" means for the journeys that matter, measuring it, and making sure the person who gets an alert can act on it.

**2. Deliverables (four items, restating what the page already promises)**
- **One shared view of metrics, logs and traces**, so you can see where a request slows down.
- **SLOs with error budgets**, agreed with the business and tracked on every release.
- **Alert rules with runbooks and on-call routing**, so alerts go to the right person with a way to act.
- **An incident process and blameless reviews**, with clear roles and a review that prevents a repeat.

**3. Four page-specific FAQs (replace the generic ones)**
- **What is the difference between monitoring and observability?**
  Monitoring tells you that something is wrong, based on checks you defined in advance. Observability, built from metrics, logs and traces, lets you ask why, including about problems you didn't predict.
- **What are SLOs and error budgets, and why set them?**
  An SLO is a reliability target for something users care about, such as how often a checkout succeeds. The error budget is how much failure that target allows. Tracked on every release, it tells the team when to keep shipping and when to stop and stabilise. (This is the standard definition from Google's SRE guidance.)
- **How do you avoid alert fatigue?**
  Every alert points to a cause, goes to the right person, and has a runbook attached, so an alert is something the person who receives it can act on.
- **Do we have to replace the tools we already use?**
  No. We work with Prometheus, Grafana, OpenTelemetry, Datadog, PagerDuty and Sentry, and we agree in scoping what to keep and what to add.

### Recommended meta
- **Title (60 in the browser):** `Observability & SRE Services: SLOs and On-Call` (renders with the site suffix)
- **Description (147):** Bring metrics, logs and traces together, set reliability targets with the business and get alerts that point to the cause. Talk to our senior team.

### Information gain
As above: one real, specific example from the team (a real alert that was cut, the SLO for one journey, anonymised) is what would make this page worth citing. The drafts use general, accurate definitions in the meantime.

### Source for the SLO definition
Google SRE Workbook, "Implementing SLOs": https://sre.google/workbook/implementing-slos/

### Internal links
Managed DevOps (`/services/managed-devops`), AI Reliability & Observability (`/services/ai-reliability-and-observability`), Trasys AI (`/trasys`) if the team agrees it is relevant, Cloud Cost Optimization.

---

## To confirm with the team before anything goes live
Not in the drafts above. Only add these if confirmed:
1. Is 24/7 monitoring or on-call part of Managed DevOps, or business hours only?
2. The real response-time bands and severity levels.
3. Do we work on Azure or GCP as well as AWS?
4. Is the retainer fixed-scope, hours-based, or either? (Competitors show this; we don't.)
5. Does the Managed DevOps scope include security monitoring or backup and disaster recovery testing?
6. Who is the named engineer who reviews each page?
7. One real example per page (see "Information gain").

## How it would go live (after your approval)
The generic FAQ comes from `lib/serviceData.ts`. I'd add an entry for each of the two slugs there with `faqs` and `deliverables`, plus the "who it suits" paragraph, and update the page and meta text. Nothing changes until you approve the wording.
