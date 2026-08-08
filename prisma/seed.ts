import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const TESTIMONIALS = [
  {
    name: "Marcus Reyes",
    title: "Owner",
    company: "Reyes Freight LLC",
    industry: "Trucking",
    quote:
      "We used to turn down loads because we couldn't front the fuel. Now we're funded within a day of delivery and we've added six trucks this year.",
    rating: 5,
    featured: true,
  },
  {
    name: "Danielle Ortiz",
    title: "Managing Partner",
    company: "Ortiz Staffing Group",
    industry: "Staffing",
    quote:
      "Payroll used to be the scariest day of the week. FactorNexa's advances land a day ahead of our run, every single time.",
    rating: 5,
    featured: true,
  },
  {
    name: "Tom Whitfield",
    title: "President",
    company: "Whitfield Mechanical",
    industry: "Construction",
    quote:
      "They understood retainage and progress billing from the first call. Our crews never missed a paycheck through the slowest-paying GC we've ever had.",
    rating: 5,
    featured: true,
  },
  {
    name: "Priya Nandakumar",
    title: "Administrator",
    company: "Caring Hands Home Health",
    industry: "Healthcare",
    quote:
      "Insurance timelines are out of our control. Our cash flow finally isn't tied to them anymore.",
    rating: 5,
    featured: false,
  },
  {
    name: "James Coulter",
    title: "CEO",
    company: "Precision Components Mfg.",
    industry: "Manufacturing",
    quote:
      "We funded the biggest order in company history without giving up a single share of equity. That's the whole pitch, and they delivered on it.",
    rating: 5,
    featured: false,
  },
  {
    name: "Sarah Boone",
    title: "President",
    company: "Summit Federal Services",
    industry: "Government Contractors",
    quote:
      "Being a young company meant every bank said no. FactorNexa looked at who the government owed money to — not just us — and said yes.",
    rating: 5,
    featured: false,
  },
  {
    name: "Alicia Munoz",
    title: "Operations Director",
    company: "Guardian Patrol Services",
    industry: "Security Services",
    quote:
      "New contracts used to mean scrambling for payroll. Now our funding line grows the moment we win a new site.",
    rating: 4,
    featured: false,
  },
  {
    name: "Derek Fenn",
    title: "Owner",
    company: "Fenn Oilfield Services",
    industry: "Oil & Gas Services",
    quote:
      "Operators pay when they feel like it. We stopped waiting on them the day we started factoring our field tickets.",
    rating: 5,
    featured: false,
  },
];

const FAQS = [
  {
    category: "Getting Started",
    sortOrder: 1,
    question: "Is invoice factoring a loan?",
    answer:
      "No. Factoring is the sale of an asset — your unpaid invoice — at a discount for immediate cash. Because you're selling a receivable rather than borrowing, it doesn't create debt or interest expense on your books.",
  },
  {
    category: "Getting Started",
    sortOrder: 2,
    question: "How quickly can I get set up?",
    answer:
      "Most businesses are approved and funding their first invoice within 24-48 hours of submitting a complete application and required documents.",
  },
  {
    category: "Getting Started",
    sortOrder: 3,
    question: "My business is new. Can I still qualify?",
    answer:
      "Often, yes. Because approval leans heavily on your customers' creditworthiness rather than your business's credit history, factoring is accessible to newer companies that banks would decline.",
  },
  {
    category: "Costs & Terms",
    sortOrder: 4,
    question: "How much does invoice factoring cost?",
    answer:
      "Fees typically range from 1% to 5% per invoice depending on your industry, customer credit quality, invoice size, and how quickly your customers pay. Advance rates typically run 70-97%.",
  },
  {
    category: "Costs & Terms",
    sortOrder: 5,
    question: "Is there a minimum or maximum I can factor?",
    answer:
      "Facilities typically start around $10,000/month and scale up to several million, depending on your industry and customer credit quality.",
  },
  {
    category: "Costs & Terms",
    sortOrder: 6,
    question: "What's the difference between recourse and non-recourse factoring?",
    answer:
      "With recourse factoring, you're responsible for buying back an invoice if your customer doesn't pay. Non-recourse shifts that risk to the factor (for qualifying accounts) in exchange for a somewhat higher fee.",
  },
  {
    category: "How It Works",
    sortOrder: 7,
    question: "What if my customer doesn't pay?",
    answer:
      "Most facilities are recourse or partial-recourse depending on your customer's credit profile — we'll walk you through the specifics for your account during underwriting so there are no surprises.",
  },
  {
    category: "How It Works",
    sortOrder: 8,
    question: "Will my customers know I'm using a factoring company?",
    answer:
      "Typically yes — your customer pays the factor directly, which is standard practice across freight, staffing, construction, and similar B2B industries. Non-notification options exist in some cases.",
  },
  {
    category: "Documents & Applying",
    sortOrder: 9,
    question: "What documents do I need to apply?",
    answer:
      "Typically: an accounts receivable aging report, a sample invoice, your certificate of incorporation, a voided check, and a recent bank statement. You can upload all of these securely in your client portal after applying.",
  },
  {
    category: "Documents & Applying",
    sortOrder: 10,
    question: "Can I factor just a few invoices instead of all of them?",
    answer:
      "Yes — many clients use spot factoring to sell specific invoices as needed, rather than their entire receivables ledger. Whole-ledger facilities typically unlock better rates if you factor consistently.",
  },
  {
    category: "Client Portal",
    sortOrder: 11,
    question: "Can I track my funding status online?",
    answer:
      "Yes. Every applicant gets a secure client portal to track application status, upload documents, message the funding team, and view funding history once active.",
  },
  {
    category: "Client Portal",
    sortOrder: 12,
    question: "Is my financial data secure?",
    answer:
      "Documents are stored outside the public web root and are only ever served back through an authenticated, ownership-checked route. We never sell your data.",
  },
];

async function main() {
  await prisma.testimonial.deleteMany();
  await prisma.testimonial.createMany({ data: TESTIMONIALS });

  await prisma.faqItem.deleteMany();
  await prisma.faqItem.createMany({ data: FAQS });

  const demoEmail = "demo@factornexa.com";
  const existing = await prisma.user.findUnique({ where: { email: demoEmail } });
  const user =
    existing ??
    (await prisma.user.create({
      data: {
        email: demoEmail,
        passwordHash: await bcrypt.hash("Demo12345!", 10),
        fullName: "Dana Reyes",
        businessName: "Reyes Freight LLC",
        phone: "(555) 010-2938",
      },
    }));

  const existingApp = await prisma.application.findFirst({ where: { userId: user.id } });
  if (!existingApp) {
    await prisma.application.create({
      data: {
        userId: user.id,
        firstName: "Dana",
        lastName: "Reyes",
        businessName: "Reyes Freight LLC",
        email: demoEmail,
        phone: "(555) 010-2938",
        industry: "Freight & Trucking",
        yearsInBusiness: "5+",
        amountToFactor: 120_000,
        monthlyVolume: 140_000,
        paymentTerms: "Net 30",
        status: "active",
        qualificationScore: 88,
        qualificationTier: "strong",
        qualificationReasons: JSON.stringify([
          "Requested amount is within typical factoring line size",
          "5+ years in business strengthens approval odds",
          "Freight & Trucking is a well-served factoring industry",
          "Net 30 terms are an ideal fit for factoring",
        ]),
      },
    });
  }

  const fundingCount = await prisma.fundingActivity.count({ where: { userId: user.id } });
  if (fundingCount === 0) {
    const activities = [
      { invoiceNumber: "INV-10321", customerName: "Coastal Retail Distribution", invoiceAmount: 18500 },
      { invoiceNumber: "INV-10318", customerName: "Harbor Logistics Co.", invoiceAmount: 24200 },
      { invoiceNumber: "INV-10305", customerName: "Coastal Retail Distribution", invoiceAmount: 15750 },
      { invoiceNumber: "INV-10290", customerName: "Prairie Foods Inc.", invoiceAmount: 31000 },
    ];
    for (const [i, a] of activities.entries()) {
      const advanceRate = 0.9;
      const advanceAmount = Math.round(a.invoiceAmount * advanceRate);
      const feeAmount = Math.round(a.invoiceAmount * 0.025);
      const reserveAmount = a.invoiceAmount - advanceAmount;
      await prisma.fundingActivity.create({
        data: {
          userId: user.id,
          invoiceNumber: a.invoiceNumber,
          customerName: a.customerName,
          invoiceAmount: a.invoiceAmount,
          advanceRate: advanceRate * 100,
          advanceAmount,
          feeAmount,
          reserveAmount,
          reserveReleased: i > 1,
          status: i > 1 ? "reserve_released" : "funded",
          fundedAt: new Date(Date.now() - i * 6 * 24 * 60 * 60 * 1000),
        },
      });
    }

    await prisma.agreement.createMany({
      data: [
        { userId: user.id, title: "Master Factoring Agreement", type: "master_factoring_agreement", signedAt: new Date() },
        { userId: user.id, title: "Schedule A — Facility Terms", type: "schedule", signedAt: new Date() },
        { userId: user.id, title: "Notice of Assignment", type: "notice_of_assignment", signedAt: new Date() },
        { userId: user.id, title: "Current Rate Sheet", type: "rate_sheet", signedAt: null },
      ],
    });

    await prisma.notification.createMany({
      data: [
        { userId: user.id, title: "Invoice INV-10321 funded", body: "$16,650 advanced to your account ending in 4821.", type: "funding" },
        { userId: user.id, title: "Reserve released", body: "$1,575 reserve released for INV-10305 after customer payment.", type: "funding", read: true },
        { userId: user.id, title: "Document request", body: "Please upload your most recent bank statement to keep your file current.", type: "document" },
      ],
    });

    await prisma.message.createMany({
      data: [
        { userId: user.id, sender: "team", body: "Welcome to FactorNexa! Your funding specialist is Alex Kim — reply here anytime.", read: true },
        { userId: user.id, sender: "client", body: "Can you confirm the advance rate on loads over $25k?", read: true },
        { userId: user.id, sender: "team", body: "Yes — loads over $25k to Coastal Retail Distribution qualify for our 92% tier.", read: false },
      ],
    });
  }

  console.log(`Seeded: ${TESTIMONIALS.length} testimonials, ${FAQS.length} FAQs, demo user ${demoEmail} / Demo12345!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
