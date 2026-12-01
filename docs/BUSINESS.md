# Diabetes Companion SA: users, impact and business model

Version 0.1 · 30 Nov 2026 · Owner: Refilwe Segoe

## 1. The problem

Type 2 diabetes is one of South Africa's biggest and fastest-growing health problems, and one of the leading natural causes of death (see Statistics South Africa's mortality reports and the IDF Diabetes Atlas for the current figures). Many people do not know they have it, and many who do know struggle between clinic visits:

* They forget or do not write down their glucose readings, so the nurse sees one number every few months instead of a picture of how they are doing.
* They do not know which signs mean "eat something now", "go to the clinic today" or "call an ambulance".
* Most health information is in English, written for confident readers, and found on websites that cost data.
* Family members want to help but do not know how.

## 2. The product

A free, mobile-first web app (no app-store download) that lets a person with Type 2 diabetes:

* **record** glucose readings in mmol/L and see plain "Low" and "Very high" flags with what to do;
* **tick off** a short daily care checklist (medication, glucose check, water, activity, plus their own items);
* **learn** in short, plain-language Topics, and find the **warning signs** and emergency numbers in seconds, even offline;
* **share the load** with family through a Family Support page anyone can open without an account.

It informs and records only. It gives no diagnosis, treatment or medicine advice, and it always sends people back to their clinic.

## 3. Who benefits, and how

| User | Their problem | What the app gives them |
|-|-|-|
| **Person with Type 2 diabetes** | Readings are forgotten; unsure when a number is dangerous; information is hard to read | A simple Diary with flags and clear next steps; a daily routine; Topics in plain words (isiZulu and Setswana once reviewed) |
| **Family member or caregiver** | Wants to help but does not know the signs or what to do | Safety Guide and family tips without an account; emergency numbers first on the screen |
| **Clinic nurse or community health worker** | Sees one reading every few months; short consultation time | Patients arrive with a week or a month of readings; time goes on care instead of questions |
| **Medical scheme, employer or funder** | Diabetes complications (hospital stays, amputations, sight loss, kidney failure) are very expensive | Better day-to-day self-care, which is what prevents most complications, at a very low cost per person |
| **Owner (Refilwe Segoe)** | Needs a sustainable, ethical way to keep the service running | A product with clear social impact that paying partners can justify (Section 5) |

## 4. Our promises (they shape the business model)

The Privacy Notice (M2) promises users: **we do not sell your data and we do not show adverts.** Health information is special personal information under POPIA. So the app is **never** paid for by selling data, by advertising, or by charging the patient for the core features. Any partner deal must keep these promises; this is also a selling point to partners, because trust is what makes people keep using a health app.

## 5. How the app makes money (business-to-business, free for patients)

| # | Who pays | What they pay for | Why it is worth it to them | When |
|-|-|-|-|-|
| R1 | **Medical schemes and their administrators** (chronic-care and low-income options) | A yearly licence per enrolled member (per-member-per-month), optional co-branding, and anonymous, consented, aggregate engagement reports (never individual data without the member's explicit consent) | Fewer avoidable hospital admissions; supports their chronic-disease management programmes | After a successful pilot |
| R2 | **Employers** (employee wellness programmes) | A licence for their staff | Healthier staff, fewer sick days; counts towards wellness and social-investment goals | After a pilot |
| R3 | **Pharmacy groups and clinic networks** | A white-label version in their own colours, linked to their clinic services | Keeps patients connected to their clinic between visits | Year 2 |
| R4 | **Government, NGOs and donors** (Department of Health, provincial health departments, health NGOs, corporate social investment budgets) | Grants or service contracts to reach underserved communities in their own languages, including the inclusive access work (Section 7) | Reach at very low cost per person; measurable outcomes | From the start |
| R5 | **Users who want extras** (optional, later) | Premium extras from the PRD vision: a printable clinic-visit report, sharing with a caregiver | Convenience; the core stays free | Year 2, only if it does not exclude poorer users |

**Pricing** will be set with the first partner. A per-member price only needs to be a small fraction of the cost of one avoidable hospital stay to make sense; we will test this assumption in the pilot rather than guess a number now.

## 6. Costs

| Item | Now (student pilot) | At launch |
|-|-|-|
| Hosting (Vercel website, Supabase database and sign-in) | Free plans | Paid plans for backups, no pausing and support (roughly USD 20 to 50 a month at the start) |
| Email (Brevo) | Free plan (300 emails a day) | Paid plan as Users grow |
| Medical review of all health content, every 12 months | Not yet done (gate L1) | A qualified professional's fee |
| Translation review (isiZulu, Setswana, then more languages) | Not yet done (gate L2) | Qualified translators |
| Legal review under POPIA | Not yet done (gate L4) | A once-off legal opinion, then yearly checks |
| Inclusive access (recordings, illustrations, SASL video) | Planned | Grant-funded where possible (R4) |

Running costs are low because the app is a website on managed services: there is no app-store fee and no server to maintain.

## 7. Reaching everyone (inclusive access)

The people most affected by diabetes are often the people least served by health apps. The plan (PRD 13.5) covers:

* **People who read little or left school early:** "Listen" buttons with a recorded human voice in their language; pictures for every warning sign.
* **Blind and low-vision people:** diabetes is itself a leading cause of sight loss, so this is a core group. Screen readers already hear every message, and text grows with the phone's text size (done 30 Nov 2026); next is full testing with blind users.
* **Deaf people who use South African Sign Language:** short SASL videos for the Safety Guide, and a text-based way to get emergency help.
* **People who never install apps:** a WhatsApp channel with voice notes.

This is the right thing to do, and it is also what funders (R4) and schemes with low-income members (R1) pay for.

## 8. Plan to grow

1. **Now:** live demo; close the launch gates (medical, translation and legal review).
2. **Pilot (3 months):** one clinic or community-health-worker team, about 50 to 100 patients. Measure: how many still use it after 4 weeks, readings saved per week, what nurses say, and the time test from the PRD (goal G2).
3. **First partner:** use the pilot results to sign one funder or scheme (R4 or R1).
4. **Scale:** more languages, inclusive access, then employers and pharmacy groups (R2, R3).
5. **New groups:** versions for Type 1 diabetes and diabetes in pregnancy, each with its own medically reviewed content and limits, built with specialist clinics as partners (PRD 13.6). v1 is for adults with Type 2, about 9 in 10 adults with diabetes, and says so on Home and Sign up.

## 9. Risks and how we handle them

| Risk | How we handle it |
|-|-|
| Wrong or harmful health advice | Every piece of content is reviewed by a qualified professional before it is published (the database refuses unreviewed rows); the app never diagnoses or advises on medicine |
| Privacy breach | Row-Level Security on every table, tested with 233 database tests; only the public key in the app; POPIA legal review before launch |
| People stop using it | Small daily habits (checklist), friendly messages, family involvement; measured in the pilot |
| Free-plan limits (pausing, no backups) | Move to paid plans at launch (Section 6) |
| A partner wants user data | Only anonymous, aggregate, consented reports; the "no selling, no adverts" promise is in every contract |

## 10. Why this team and this product

The app is already built and tested end to end: 9 build phases, 6 database migrations with security on every table, more than 800 automated tests, a live link, real email, and an honest list of what is still needed before launch ([LAUNCH_GATES.md](LAUNCH_GATES.md)).
