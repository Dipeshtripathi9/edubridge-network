// Seed the first three editorial blog articles (one per category) as PUBLISHED.
// Every figure is taken from an official government / statutory-body page,
// listed in each post's `sources` (verified 19 Dec 2026). Idempotent: upserts
// by slug, so re-running updates the text without duplicating posts.
//   node prisma/seed-blog-posts.mjs   (loads DATABASE_URL from the environment)
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const POSTS = [
  // -------------------------------------------------------------------------
  {
    slug: 'government-scholarships-for-college-students-nsp-guide',
    category: 'STUDENT_SUPPORT',
    title: 'Government Scholarships for College Students in 2026: A Simple Guide to NSP, the Central Sector Scholarship, Pragati and Saksham',
    excerpt:
      'The Government of India gives college students up to ₹12,000–₹20,000 a year under the Central Sector Scholarship and ₹50,000 a year under AICTE Pragati and Saksham. You apply for all of them online on the National Scholarship Portal (scholarships.gov.in) after one-time registration.',
    tags: ['scholarships', 'National Scholarship Portal', 'NSP OTR', 'Central Sector Scheme', 'PM-USP', 'AICTE Pragati', 'AICTE Saksham'],
    body: `Paying for college is one of the biggest worries for students and their families. The good news: the Government of India runs scholarships that put money **directly into your bank account** every year. This guide explains them in plain words — who can get them, how much you get, and how to apply.

> **Deadline alert:** The Central Sector Scholarship (PM-USP CSSS) for 2026-27 is open for fresh applications. The **last date is 31 December 2026**, as per the National Scholarship Portal.

## Step 1: Everything starts on the National Scholarship Portal (NSP)

The **National Scholarship Portal** — [scholarships.gov.in](https://scholarships.gov.in/) — is the one official website for central government scholarships. For the academic year 2026-27, the portal opened on **1 June 2026**.

From 2026-27 you may apply for **one merit-based scholarship** and **one or more welfare-based scholarships** at the same time.

### What is OTR, and why do you need it?

**OTR (One Time Registration)** is your permanent ID on the portal. Think of it like an Aadhaar number for scholarships:

- You make it **only once**, and it works for your **entire student life**.
- It has been **compulsory since 2024-25** — you cannot apply without it.
- You need your **Aadhaar** (or Aadhaar Enrolment ID) to create it.
- Face verification is done through the **NSP OTR app** on the Google Play Store. Your Aadhaar biometrics must be **unlocked** for this.
- Students with disabilities first need to give consent on the **UDID portal**.

**No smartphone or internet at home?** Go to a **Common Service Centre (CSC)**. As per NSP, they will do your OTR and full application for **₹30 in total**.

## Step 2: The Central Sector Scholarship (for good marks + low income)

Its full name is the *Central Sector Scheme of Scholarship for College and University Students*. It is part of the PM-USP scheme of the Ministry of Education.

### Who can get it?

You can apply if **all** of these are true:

- You scored **above the 80th percentile** of passed students in your **stream and Board** in Class 12. (This means you did better than 80 out of every 100 students who passed in your stream.)
- You are doing a **regular** college degree — **not** correspondence, distance learning or a diploma.
- Your **family's total income is ₹4.5 lakh a year or less**.
- You are **not** getting any other scholarship, fee waiver or fee reimbursement.

### How much money?

| Level | Amount per year |
| --- | --- |
| Graduation (years 1 to 3) | ₹12,000 |
| Post-graduation | ₹20,000 |
| B.Tech / B.E. | ₹12,000 for years 1–3, ₹20,000 in year 4 |
| 5-year integrated / professional courses | ₹20,000 in years 4 and 5 |

Up to **82,000 new scholarships** are given every year, and **half of them are kept for girls**.

### How do you keep it every year?

To renew, you need **at least 50% marks** in your yearly exam and **at least 75% attendance**. If you miss this once, you lose only that year's money — you are not thrown out of the scheme forever.

**Important:** Apply only online on NSP. The Ministry rejects applications sent to it directly.

## Step 3: AICTE Pragati (for girls) and Saksham (for students with disabilities)

If you study at an **AICTE-approved** college (engineering, pharmacy, management and similar), there are two more scholarships. Both give **₹50,000 every year** for up to 4 years (3 years if you joined through lateral entry), as per the 2021 AICTE guidelines.

| | **Pragati** | **Saksham** |
| --- | --- | --- |
| Who | Girl students | Students with **40% or more** disability |
| Year of study | 1st year of a degree (or 2nd year by lateral entry) | 1st year of a degree (or 2nd year by lateral entry) |
| Family income limit | ₹8 lakh a year | ₹8 lakh a year |
| Amount | ₹50,000 a year | ₹50,000 a year |
| Special rule | Maximum **two girls per family** | **Every** eligible student gets it |

You also apply for these on NSP. For 2026-27, AICTE extended the last date for students to **30 November 2026**, so this year's window has **closed**. Keep your documents ready for the next round, which usually opens in the middle of the year.

## Your simple checklist

1. Make your **OTR** on scholarships.gov.in (or at a CSC).
2. Keep ready: Aadhaar, Class 12 marksheet, **income certificate**, college admission proof, and a bank account linked to Aadhaar.
3. Apply **early** — your college and state officers must verify your form after you submit, and that takes time.
4. Check your application status regularly on the portal.

## The bottom line

If you have good marks and your family earns ₹4.5 lakh a year or less, the Central Sector Scholarship can give you up to ₹20,000 a year. If you are a girl or a student with a disability in an AICTE college, Pragati or Saksham can give you ₹50,000 a year. All of it starts with one free registration on the National Scholarship Portal.

*Amounts and rules are from the official scheme guidelines and the NSP website. Rules can change every year — always confirm on scholarships.gov.in before you apply.*`,
    faqs: [
      {
        question: 'Do I need to register on the National Scholarship Portal every year?',
        answer:
          'No. The One Time Registration (OTR) number is made once and is valid for your entire academic career. It has been compulsory on NSP since the 2024-25 academic year.',
      },
      {
        question: 'What marks and family income do I need for the Central Sector Scholarship?',
        answer:
          'You must be above the 80th percentile of successful students in your stream and Board in Class 12, and your gross family income must be ₹4.5 lakh a year or less. It pays ₹12,000 a year at graduation level and ₹20,000 a year at post-graduation level.',
      },
      {
        question: 'Can I keep the Central Sector Scholarship after the first year?',
        answer:
          'Yes. You need at least 50% marks in your annual exam and at least 75% attendance. If you miss the cut-off one year, you lose only that year’s renewal — you are not permanently removed.',
      },
      {
        question: 'What is the last date to apply for the Central Sector Scholarship in 2026-27?',
        answer:
          'The National Scholarship Portal says the last date for students to submit fresh applications under PM-USP CSSS is 31 December 2026.',
      },
      {
        question: 'How much do AICTE Pragati and Saksham scholarships give?',
        answer:
          'As per the 2021 AICTE guidelines, both give ₹50,000 a year for up to 4 years (3 years for lateral entry). Family income must be ₹8 lakh a year or less. Pragati is for girls (maximum two per family) and Saksham is for students with 40% or more disability.',
      },
    ],
    sources: [
      { title: 'National Scholarship Portal (NSP) — home page and AY 2026-27 announcements, Government of India', url: 'https://scholarships.gov.in/' },
      { title: 'NSP student announcements', url: 'https://scholarships.gov.in/NSP1718/student-announcements' },
      {
        title: 'PM-USP Guidelines — Central Sector Scheme of Scholarship for College and University Students, Ministry of Education',
        url: 'https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf',
      },
      {
        title: 'Guidelines for AICTE Pragati Scholarship Scheme for Girl Students (Degree), AICTE, 2021',
        url: 'https://www.aicte.gov.in/sites/default/files/stdc/Pragati/AICTE%20Pragati%20Scheme%20Guidelines_Degree.pdf',
      },
      {
        title: 'Guidelines for AICTE Saksham Scholarship Scheme (Degree), AICTE, 2021',
        url: 'https://aicte.gov.in/sites/default/files/stdc/AICTE%20Saksham%20Scheme%20Guidelines_Degree.pdf',
      },
      {
        title: 'AICTE notification — extension of NSP dates for A.Y. 2026-27',
        url: 'https://aicte.gov.in/downloads/schemes/Notification%20of%20Date%20Extended%20on%20NSP.pdf',
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    slug: 'pm-internship-scheme-and-free-government-internships',
    category: 'STUDENT_OPPORTUNITIES',
    title: 'PM Internship Scheme 2026 and Other Free Government Internships: Who Can Apply and How',
    excerpt:
      'Since April 2026, final-year college students aged 18–25 can join the PM Internship Scheme with a no-objection certificate from their college. It pays at least ₹9,000 a month plus a ₹6,000 one-time grant. The AICTE National Internship Portal also lists free government internships for AICTE, UGC and IGNOU students.',
    tags: ['PM Internship Scheme', 'PMIS', 'government internship', 'AICTE internship portal', 'UGC internship guidelines', 'NEP 2020'],
    body: `An internship is a short period where you work at a real company or office to learn how things are done. It helps you get your first job, and it is now **part of your degree** too. This guide shows you the free, official ways to find one.

## Why internships matter more than ever

The **National Education Policy 2020** (para 11.8) says that students at all colleges should get chances to do internships with **local industry, businesses, artists and craftspeople**, and research internships with **teachers and researchers**. The goal: to learn the practical side of your subject and become more employable.

Because of this, the **UGC's 2023 guidelines** made internships part of undergraduate degrees:

- An internship of **60–120 hours** after your **4th semester** is **compulsory** for UG students.
- It counts for **2–4 credits** of your degree.
- 1 credit = 2 hours a week, or about **30 hours** in a 15-week semester.
- If you do **Honours with Research**, you also do a 12-credit research project or dissertation in your 8th semester.

So an internship is not "extra" anymore — your degree needs one.

## Option 1: The PM Internship Scheme (PMIS)

This is the Government of India's flagship internship programme, run by the **Ministry of Corporate Affairs**. It places young people in top companies.

### The big change in 2026: college students can now apply

In **April 2026**, the government widened the rules. Now:

- You can apply if you are **18 to 25 years** old.
- **Final-year UG and PG students** can apply.
- You need a **No Objection Certificate (NOC)** from your college. It confirms that the internship won't disturb your studies.

### How much does it pay?

| What you get | Amount |
| --- | --- |
| Monthly support | **At least ₹9,000 a month** (paid by the government and the company together, subject to attendance) |
| One-time joining grant | **₹6,000** |
| Insurance | Cover under the government's PMJJBY and PMSBY schemes |
| Certificate | A joint certificate from the Ministry and the company |

As of May 2026, there were **more than 63,000 opportunities** across **25+ sectors** in **730+ districts**.

### How to apply

1. Go to the official portal: **[pminternship.mca.gov.in](https://pminternship.mca.gov.in)**
2. Register with your basic and education details.
3. Choose the internships that match your interest and location.
4. Get your college's NOC ready if you are a final-year student.

**Note:** When the scheme started in 2024, the rules were different (ages 21–24, ₹5,000 a month, 12-month internships). Many websites still show these old numbers. The figures above are from the government's 2026 press releases. The internship length and other conditions can differ by company — **always check the portal** for the latest details.

## Option 2: The AICTE National Internship Portal

The **AICTE Internship Portal** — [internship.aicte-india.org](https://internship.aicte-india.org/) — is run by AICTE under the Ministry of Education.

- It is open to students of **AICTE, UGC, IGNOU** and other institutions.
- **Registration is free.**
- It lists government internships too, such as **TULIP** (Smart Cities, Ministry of Housing and Urban Affairs), **NHAI**, **CPWD**, **C-DAC/NIELIT** and the **Ministry of Road Transport and Highways**.

## Simple tips to get selected

1. **Start early** — don't wait for your final semester.
2. **Keep a one-page resume** with your skills, projects and marks.
3. **Apply to several** internships, not just one.
4. **Only use official portals** for government internships. Never pay anyone to "get you" a government internship.
5. **Ask your college's training & placement cell** for the NOC and for credit approval.

## The bottom line

If you are in your final year and aged 18–25, the PM Internship Scheme can pay you at least ₹9,000 a month to learn at a real company. For everyone else, the AICTE portal lists free government internships. And under UGC rules, a 60–120 hour internship is now a compulsory part of your UG degree — so start looking early.

*Figures are from Press Information Bureau releases (April–June 2026), the UGC 2023 internship guidelines and NEP 2020. Rules change — always confirm on the official portal.*`,
    faqs: [
      {
        question: 'Can I do the PM Internship Scheme while I am still in college?',
        answer:
          'Yes, if you are a final-year UG or PG student aged 18–25. You need a No Objection Certificate from your institution confirming that the internship will not interfere with your studies. This rule was announced by the Ministry of Corporate Affairs in April 2026.',
      },
      {
        question: 'How much does the PM Internship Scheme pay?',
        answer:
          'At least ₹9,000 a month (subject to attendance), contributed by the government and the company, plus a one-time joining grant of ₹6,000. Interns also get insurance cover under PMJJBY and PMSBY.',
      },
      {
        question: 'Is an internship compulsory for my undergraduate degree?',
        answer:
          'Under the UGC’s 2023 Guidelines for Internship/Research Internship, UG students must do an internship of 60–120 hours after the 4th semester. It is worth 2–4 credits.',
      },
      {
        question: 'Where can I find free government internships?',
        answer:
          'Use the PM Internship Scheme portal (pminternship.mca.gov.in) and the AICTE National Internship Portal (internship.aicte-india.org). The AICTE portal is free and open to AICTE, UGC and IGNOU students, and lists internships with bodies such as TULIP, NHAI and CPWD.',
      },
    ],
    sources: [
      {
        title: 'PIB — MCA expands eligibility criteria of the PM Internship Scheme to include final-year graduate and post-graduate students (22 Apr 2026)',
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254498&reg=3&lang=1',
      },
      {
        title: 'PIB — PMIS: MY Bharat starts awareness campaign across Karnataka (21 May 2026)',
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2263832&reg=3&lang=1',
      },
      {
        title: 'PIB backgrounder — Empowered Youth, Stronger Nation (13 Jun 2026)',
        url: 'https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=158887&ModuleId=3&reg=20&lang=1',
      },
      {
        title: 'PIB — A Pathway to Professional Growth: PM’s Internship Scheme (12 Oct 2024, original pilot rules)',
        url: 'https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=153275&ModuleId=3&reg=3&lang=1',
      },
      { title: 'AICTE National Internship Portal, Ministry of Education', url: 'https://internship.aicte-india.org/' },
      {
        title: 'UGC — Guidelines for Internship/Research Internship for Under Graduate Students (2023)',
        url: 'https://www.ugc.gov.in/pdfnews/2051511_Internship-Research-Internship-Guidelines.pdf',
      },
      { title: 'National Education Policy 2020, Ministry of Education (para 11.8)', url: 'https://static.pib.gov.in/WriteReadData/userfiles/NEP_Final_English_0.pdf' },
    ],
  },

  // -------------------------------------------------------------------------
  {
    slug: 'what-happens-after-college-india-official-data',
    category: 'STUDENT_OUTCOMES',
    title: 'What Happens After College in India? The Official Numbers on Students, Placements and Jobs',
    excerpt:
      'India had about 4.50 crore students in higher education in 2023-24 (AISHE). Youth unemployment (age 15–29) was 9.9% in 2025 (PLFS). NIRF rankings judge colleges partly on placements, higher studies and median salary, so you can use them to compare outcomes.',
    tags: ['AISHE 2023-24', 'NIRF graduation outcomes', 'placements', 'higher studies', 'PLFS youth unemployment', 'GER'],
    body: `Every student wonders the same thing: *"What will happen after I finish college?"* Will I get a job? Should I study further? Instead of rumours, this guide uses **only official government data** to show you the real picture — and how you can use it to make better choices.

## How many students are in college in India?

The government counts this every year through **AISHE** (All India Survey on Higher Education), run by the Ministry of Education. The latest report is for **2023-24**:

| Fact (AISHE 2023-24) | Number |
| --- | --- |
| Students in higher education | **4.50 crore** |
| Female students | **2.24 crore** |
| Students in STEM subjects | **1.02 crore** |
| Universities registered | **1,289** |
| Colleges registered | **48,246** |
| PhD students | **3,43,559** |
| Students passing out in a year | about **1.1 crore** |

In 2014-15, there were 3.42 crore students. That means higher education has grown by **31.5%** in about ten years.

### What is GER?

**GER (Gross Enrolment Ratio)** tells you how many young people aged **18–23** are in higher education, out of every 100. In 2023-24, India's GER was **30.0** — up from 23.7 in 2014-15. For women, it was even higher at **31.2**.

In simple words: **about 3 out of every 10** young Indians of college age are in higher education.

Most students — **76.8%** — are doing an undergraduate degree, and **12.9%** are in post-graduation.

## So what happens after graduation?

Students mostly do one of three things: **get a job**, **study further** (PG, PhD, professional courses), or **start something of their own**.

### What the job data says

The government measures jobs through the **Periodic Labour Force Survey (PLFS)**, run by the Ministry of Statistics (MoSPI).

| Fact (PLFS annual report, Jan–Dec 2025) | Number |
| --- | --- |
| Unemployment among youth (age 15–29) | **9.9%** (down from 10.3% in 2024) |
| — in villages | 8.3% |
| — in cities | 13.6% |
| Unemployment among educated people (secondary and above, age 15+) | **6.5%** (down from 7.0% in 2024) |
| Youth not in a job, education or training | 25.0% |

The newest quarterly bulletin (July–September 2026) shows youth unemployment at **15.3%**. This uses a *different, weekly* way of measuring (Current Weekly Status), so you **can't compare it directly** with the yearly 9.9% figure.

**What this means for you:** Jobs are more competitive in cities. Skills, internships and real projects make a big difference — that is why internships are now part of UG degrees.

## How to check a college's placement record: use NIRF

**NIRF** (National Institutional Ranking Framework) is the government's official college ranking. The latest edition is **India Rankings 2025**. One of its five scoring areas is **Graduation Outcomes** — basically, *"how well do students do after they graduate?"*

What it measures depends on the ranking category:

| NIRF 2025 category | Weight of Graduation Outcomes | What it includes |
| --- | --- | --- |
| **Colleges** | 25% of total score | Placement + higher studies (40 marks), university exam results (40), **median salary** (20) |
| **Engineering** | 20% of total score | Placement + higher studies (40), exam results (15), **median salary** (25), PhDs graduated (20) |
| **Overall** | 20% of total score | Exam results (60) and PhDs graduated (40) — **no placement or salary data** |

"Placement + higher studies" counts the share of students who **got placed or went for higher studies** over the last 3 years. "Median salary" is the middle salary of graduates over the last 3 years.

### How to use this

1. Visit **[nirfindia.org](https://www.nirfindia.org/)** and open the category for your course (for example, Engineering or Colleges).
2. Find your college — or the college you want to join.
3. Every ranked institution publishes a **data file** with its placement numbers and median salary. Compare those numbers, not just the rank.

## The bottom line

India has about 4.5 crore college students, and youth unemployment was 9.9% in 2025 — higher in cities. Colleges with strong placement and higher-studies numbers really do help, and NIRF lets you check those numbers yourself. Use official data, build real skills, and do internships early.

*All numbers are from AISHE 2023-24 (Ministry of Education), PLFS (MoSPI) and the NIRF 2025 frameworks. Always check the latest official reports.*`,
    faqs: [
      {
        question: 'How many students are in higher education in India?',
        answer:
          'About 4.50 crore in 2023-24, according to the All India Survey on Higher Education (AISHE) released by the Ministry of Education in July 2026. The Gross Enrolment Ratio for ages 18–23 was 30.0.',
      },
      {
        question: 'How many universities and colleges are there in India?',
        answer: 'AISHE 2023-24 lists 1,289 registered universities, 48,246 registered colleges and 15,221 standalone institutions.',
      },
      {
        question: 'Does the NIRF ranking look at placements and salaries?',
        answer:
          'Yes, for the Colleges and Engineering categories. Under Graduation Outcomes, placement plus higher studies carries 40 marks and median salary carries 20 (Colleges) or 25 (Engineering) marks. The Overall category’s Graduation Outcomes uses only university exam results and PhDs graduated.',
      },
      {
        question: 'What is the youth unemployment rate in India?',
        answer:
          'The PLFS annual report for January–December 2025 puts unemployment among youth aged 15–29 at 9.9% (usual status), with 13.6% in urban areas and 8.3% in rural areas. The July–September 2026 quarterly bulletin shows 15.3%, but it uses the weekly measure, which is not directly comparable.',
      },
    ],
    sources: [
      {
        title: 'PIB — Union Ministry for Education releases reports of AISHE 2022-23 & 2023-24 (8 Jul 2026)',
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2282525&reg=48&lang=1',
      },
      {
        title: 'AISHE 2023-24 Final Report, Ministry of Education',
        url: 'https://cdnbbsr.s3waas.gov.in/s392049debbe566ca5782a3045cf300a3c/uploads/2026/07/202607131602421770.pdf',
      },
      { title: 'AISHE final reports page', url: 'https://aishe.gov.in/aishe-final-report/' },
      { title: 'NIRF 2025 ranking framework — Colleges', url: 'https://www.nirfindia.org/nirfpdfcdn/2025/framework/Colleges.pdf' },
      { title: 'NIRF 2025 ranking framework — Engineering', url: 'https://www.nirfindia.org/nirfpdfcdn/2025/framework/Engineering.pdf' },
      { title: 'NIRF 2025 ranking framework — Overall', url: 'https://www.nirfindia.org/nirfpdfcdn/2025/framework/Overall.pdf' },
      { title: 'PIB — NIRF parameters, Lok Sabha reply (10 Aug 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2297098&reg=3&lang=1' },
      {
        title: 'MoSPI — PLFS Annual Report (January–December 2025) press note',
        url: 'https://www.mospi.gov.in/uploads/latestReleases/latest_release_1774607827733_3e8964a9-268b-4cc9-ad65-cfc8a9e32f08_Press_note_AR_PLFS_2025_23032025_V2.1_26032026_final.pdf',
      },
      {
        title: 'MoSPI — PLFS Quarterly Bulletin, July–September 2026',
        url: 'https://www.mospi.gov.in/uploads/publications_reports/publications_reports1794297172776_05eae330-7f2d-45ec-84c5-07031201ecf1_PLFS_QB_July-Sept_2026_m.pdf',
      },
    ],
  },
];

async function main() {
  for (const p of POSTS) {
    const data = { ...p, status: 'PUBLISHED', authorName: 'EduBridge Editorial Team' };
    const existing = await prisma.blogPost.findUnique({ where: { slug: p.slug }, select: { publishedAt: true } });
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: { ...data, publishedAt: new Date() },
      update: { ...data, publishedAt: existing?.publishedAt ?? new Date() },
    });
    console.log(`✓ ${p.slug}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
