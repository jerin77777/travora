# `/contact` — Contact Travora

> **Trust / enquiry-only page.** Do NOT make this a duplicate demo-booking page. Demo requests must route clearly to `/book-demo`. Keep contact details as explicit placeholders until verified.

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/contact` |
| **Primary keyword** | contact Travora |
| **Secondary keywords** | Travora support contact · Anything Ventures contact · fleet software enquiry India |
| **Search intent** | Navigational — visitor wants general contact details, support channels or business enquiry options |
| **Title tag** | `Contact Travora by Anything Ventures \| India` (**44 chars**) |
| **Meta description** | `Contact Anything Ventures for general Travora enquiries, support questions or partnership discussions. Looking for a product walkthrough? Book a demo.` (**152 chars**) |
| **H1** | Contact Travora — general enquiries and support |
| **Primary CTA** | **Book a Demo** → `/book-demo` (for product walkthroughs) |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO

# H1 — Contact Travora — general enquiries and support

**Answer block:**

Use this page for general enquiries, existing customer support questions, partnership messages or media requests for Travora and Anything Ventures. If you are evaluating Travora for your fleet and want a live product walkthrough or pricing quote, use our dedicated demo page instead so your request goes straight to the product team.

**Buttons:** `Book a Demo` · `Explore features`

---

### H2 — Direct contact channels

| Channel | Details |
|---|---|
| **Support & general email** | `[ADD REAL SUPPORT EMAIL]` |
| **Phone** | `[ADD REAL PHONE NUMBER]` |
| **Office address** | `[ADD REAL OFFICE ADDRESS]` |
| **Typical response window** | `[ADD REAL SUPPORT RESPONSE TIME]` |

---

### H2 — Choose the fastest route for your question

- **Want a product walkthrough or quote?** Do not wait on general email — go straight to [Book a Demo](/book-demo).
- **Already using Travora and need workspace help?** Check [Travora documentation](/docs) first or contact your organisation's fleet administrator for account and permission resets.
- **Want to know who builds Travora?** Read about [Travora by Anything Ventures](/about).

---

### H2 — General enquiry form (non-demo)

*(Implementation note: keep this clearly distinct from `BookDemoForm.tsx` — label it "Send a general message" with topic options such as Support, Partnerships, Press/Other, and a clear banner routing product demos to `/book-demo`.)*

---

### H2 — Frequently asked questions

#### H3 — Should I use the contact page or the demo page to see Travora?
Use the Book a Demo page if you want a live product walkthrough or a quote for your fleet. The contact page is strictly for general business enquiries, support questions, partnerships and administrative requests so demo enquiries do not sit in a general inbox.

#### H3 — How do existing Travora users get password or permission help?
For new user accounts, permission changes or password resets inside an active Travora workspace, contact your organisation's fleet administrator first as outlined in the Travora user guide. If your administrator still needs vendor assistance, they can reach our support email directly.

#### H3 — How quickly does the team reply to general enquiries?
`[ADD REAL SUPPORT RESPONSE TIME]` Every message sent to our support email or enquiry form is reviewed by the Anything Ventures team during Indian business hours. Include your company name and a brief summary so we can route your note accurately.

#### H3 — Where is the Anything Ventures office located?
`[ADD REAL OFFICE ADDRESS]` — `[ADD REAL OFFICE CITY]`. Travora is built for passenger transport operators across India, and live product demonstrations are conducted online via screen-share so your team can review the workspace directly from your own office desk.

---

### H2 — FINAL CTA BLOCK

**Heading:** Evaluating Travora for your fleet?
**Body:** Request a product walkthrough directly so we can show you live dispatch, vehicle records and reporting.
**Button:** `Book a Demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header | `Book a Demo` | `/book-demo` |
| 2 | Hero primary | `Book a Demo` | `/book-demo` |
| 3 | Hero secondary | `Explore features` | `/features` |
| 4 | Final CTA block | `Book a Demo` | `/book-demo` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `Book a Demo` | `/book-demo` |
| `Travora by Anything Ventures` | `/about` |
| `Travora documentation` | `/docs` |
| `fleet management software FAQ` | `/faq` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | — | No decorative image needed; keep the contact page fast and scannable. | — |

---

## JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://travora.anythingventures.in/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://travora.anythingventures.in/contact" }
      ]
    },
    {
      "@type": "ContactPage",
      "name": "Contact Travora",
      "mainEntity": {
        "@type": "Organization",
        "name": "Anything Ventures",
        "url": "https://travora.anythingventures.in/"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY"
    }
  ]
}
```
