/**
 * Verified dataset for The Akola Janata Commercial Co-Operative Bank Ltd., Akola
 * Compiled from official portal https://akolajanata.bank.in/ (23 December 2026)
 * All broken/stale items from the legacy site have been reconciled and noted.
 */

export const BANK_DATA = {
  identity: {
    name: "The Akola Janata Commercial Co-Operative Bank Ltd., Akola",
    shortName: "Akola Janata Bank",
    abbreviation: "AJCCB",
    tagline: "Janata Bank, Every One's Bank",
    buildingName: "Janvaibhav",
    website: "https://akolajanata.bank.in",
    netbankingUrl: "https://netbanking.akolajanata.bank.in/retailbanking/lhome.do",
    ifscMain: "AKJB0000001",
    ifscPrefix: "AKJB",
    bankCode: "10407",
    established: "20 October 1969",
    establishedOccasion: "Vijaya Dashmi (Dasera)",
    inauguratedBy: "Late Shri Vasantrao Naik, Chief Minister of Maharashtra",
    multistateRegNo: "R.No. MSCS/CR/83/99",
    multistateRegDate: "23 February 1999",
    scheduledStatusDate: "22 May 1999",
    dematDpId: "DP-23100 (CDSL)",
    dematPermanentRegNo: "IN-DP-210-2016",
    dicgcUrl: "https://www.dicgc.org.in",
    dicgcCoverage: "Up to ₹5,00,000 per depositor per bank (Principal + Interest)",
    tollFree: "18002333400",
    tollFreeHours: "10:00 AM – 6:00 PM",
    jurisdiction: "Entire State of Maharashtra; Indore & Khandwa Districts (Madhya Pradesh); Surat District (Gujarat)",
    employees: 446,
    headOffice: {
      building: "JANVAIBHAV",
      street: "Old Cotton Market, P.B. No. 90",
      city: "Akola",
      state: "Maharashtra",
      pincode: "444001",
      std: "0724",
      phones: ["2430012", "2430241", "2430639", "2441034", "2434405", "2432481"],
      faxes: ["2440041", "2430814"],
      email: "mainbranch@akolajanata.bank.in"
    }
  },

  announcements: [
    {
      id: "continuous-clearing",
      tag: "RBI Directive",
      title: "Same-Day Continuous Cheque Clearing Live",
      text: "As per RBI directive, Continuous Clearing is live from 04-Oct-2025, wherein cheques are cleared on the same day. Please maintain sufficient balance in your account.",
      severity: "important"
    },
    {
      id: "domain-update",
      tag: "Official Domain",
      title: "Official .bank.in Domain Transition",
      text: "The bank's official website operates on akolajanata.bank.in and Internet Banking on netbanking.akolajanata.bank.in. Always verify HTTPS before logging in.",
      severity: "info"
    },
    {
      id: "deposit-rates",
      tag: "Rates Update",
      title: "Updated Term Deposit Rates (w.e.f. 11/09/2026)",
      text: "Earn up to 6.75% p.a. (General) and 7.25% p.a. (Senior Citizens) on compound term deposits above 5 years to 10 years. Saral Tax Saver FD: 6.50% / 7.00%.",
      severity: "rate"
    },
    {
      id: "loan-rates",
      tag: "Rates Update",
      title: "Revised Loan Interest Rates (w.e.f. 01/10/2025)",
      text: "Housing Loan Fixed at 8.50% p.a., Four-Wheeler Car Loan at 8.00% p.a., Doctors Term Loan starting 7.90% p.a., and SSI / Education Loans at 9.00% p.a.",
      severity: "rate"
    },
    {
      id: "asba-ipo",
      tag: "Investor Notice",
      title: "ASBA IPO Subscription Without Cheques",
      text: "No need to issue cheques when subscribing to IPOs. Authorize payment using your bank account number so funds remain in your account earning interest until allotment.",
      severity: "info"
    },
    {
      id: "challan-epay",
      tag: "Facility",
      title: "E-Payments for Government Challans",
      text: "E-payment facility is available at the Main Branch for VAT Challans, Income Tax Challans, and other statutory remittances.",
      severity: "info"
    }
  ],

  investorAdvisories: [
    "Update your mobile number with your Depository Participant (DP) to receive CDSL same-day debit alerts directly.",
    "Complete one-time SEBI KYC across market intermediaries — once completed with one intermediary, you need not repeat it.",
    "No need to issue cheques while subscribing to IPOs — simply authorize payment via your bank account number (ASBA); your money stays in your account until allotment."
  ],

  history: {
    summary: "Founded on the auspicious day of Dasera (20 October 1969) by visionary leaders Late Shri Jamnalalji Goenka and Late Shri Vinaykumarji Parashar, The Akola Janata Commercial Co-Operative Bank Ltd. was inaugurated by Maharashtra's Chief Minister Late Shri Vasantrao Naik. Converted into a Multi-State Co-operative Bank on 23 February 1999 and included in the Second Schedule of the Reserve Bank of India Act on 22 May 1999, the bank has recorded continuous profits and paid dividends to shareholders every year since inception — never suffering a single loss.",
    founders: [
      { name: "Late Shri Jamnalalji Goenka", role: "Founder-Chairman" },
      { name: "Late Shri Vinaykumarji Parashar", role: "Former Chairman" }
    ],
    milestones: [
      { year: "1969", title: "Foundation", detail: "Established on 20 October 1969 (Vijaya Dashmi) with ₹1.09 Lakh initial share capital." },
      { year: "1970", title: "Early Trust", detail: "First-year deposits reached ₹3.39 Lakh serving local traders and citizens of Akola." },
      { year: "1999", title: "Multi-State Status", detail: "Converted to Multi-State Co-operative Bank on 23 Feb 1999 (Reg. MSCS/CR/83/99)." },
      { year: "1999", title: "RBI Scheduled Bank", detail: "Included in the Second Schedule to the RBI Act effective 22 May 1999." },
      { year: "2016", title: "CDSL Demat DP", detail: "Permanent DP registration granted by SEBI/CDSL (IN-DP-210-2016, DP-23100)." },
      { year: "2025", title: "₹2,071+ Cr Working Capital", detail: "Crossed ₹1,706.60 Cr deposits, ₹959.82 Cr advances, and ₹18.71 Cr net profit as on 31 March 2025." },
      { year: "2025–26", title: "Modernization & .bank.in", detail: "Migrated to official .bank.in domain with Continuous Cheque Clearing (04 Oct 2025) & updated rates." }
    ],
    awards: [
      "Honored with the title of \"Excellent Schedule Bank\" by the Vidarbha Urban Co-op Bank Association, Nagpur."
    ],
    ownedPremises: [
      "Own Head Office building \"Janvaibhav\" in central Akola",
      "3-storied owned bank buildings at Washim, Khamgaon, Risod, and Karanja",
      "1st-floor commercial complex premises at Malkapur and Akot Road (Akola)",
      "Owned open plots at Malegaon, Mangrulpir, and Akot",
      "2 residential flats at Goregaon, Mumbai for staff residence"
    ],
    extensionCounters: [
      { name: "Gurunanak Vidyalay, Akola", attachedTo: "Gorakshan Road Branch, Akola" },
      { name: "Nutan Vidyalay, Belched", attachedTo: "Telhara Branch" },
      { name: "Renold Memorial Hospital, Washim", attachedTo: "Washim Branch" },
      { name: "Laxmichand Jr. College, Shelu Bazaar", attachedTo: "Mangrulpir Branch" }
    ],
    expansionNote: "Head Office and all 37 branches are fully computerized. RBI permission has also been granted for branch expansion in Pune district."
  },

  financials: {
    asOn: "31 March 2025",
    metrics: [
      { label: "Working Capital", value: 2071.82, unit: "₹ Cr", display: "₹2,071.82 Cr", note: "Total funds deployed" },
      { label: "Total Deposits", value: 1706.60, unit: "₹ Cr", display: "₹1,706.60 Cr", note: "Protected by DICGC" },
      { label: "Loans & Advances", value: 959.82, unit: "₹ Cr", display: "₹959.82 Cr", note: "C/D Ratio 56.24%" },
      { label: "Investments", value: 860.46, unit: "₹ Cr", display: "₹860.46 Cr", note: "High-liquidity portfolio" },
      { label: "Reserve & Other Fund", value: 276.82, unit: "₹ Cr", display: "₹276.82 Cr", note: "Capital cushion" },
      { label: "Share Capital", value: 40.87, unit: "₹ Cr", display: "₹40.87 Cr", note: "69,678 Shareholders" },
      { label: "Net Profit", value: 18.71, unit: "₹ Cr", display: "₹18.71 Cr", note: "FY 2024–25" },
      { label: "Credit–Deposit Ratio", value: 56.24, unit: "%", display: "56.24%", note: "Conservative liquidity" },
      { label: "Shareholders", value: 69678, unit: "", display: "69,678", note: "Member-owned co-op" }
    ],
    growthComparison: [
      { label: "Share Capital", initial: "₹1.09 Lakh (1969)", current: "₹40.87 Crore (2025)" },
      { label: "Total Deposits", initial: "₹3.39 Lakh (1970)", current: "₹1,706.60 Crore (2025)" },
      { label: "Network", initial: "1 Branch (Akola)", current: "37 Branches + 4 Ext. Counters" },
      { label: "Profitability", initial: "Profitable Year 1", current: "56+ Years Unbroken Profit" }
    ],
    note: "Detailed ratios including CRAR, Gross/Net NPA, and Dividend % are published in the audited Annual Report PDFs available in the Downloads hub."
  },

  leadership: {
    board: [
      { name: "Shri Ramakantji Khetan", role: "Chairman", category: "Office Bearer" },
      { name: "Shri Anilkumarji Agrawal", role: "Vice Chairman", category: "Office Bearer" },
      { name: "Shri Vilaschandra Bhalchandra Agrawal", role: "Chief Executive Officer (C.E.O.)", category: "Executive" },
      { name: "Shri Gianchandji Garg", role: "Director", category: "Director" },
      { name: "Shri Sakarchandji Shah", role: "Director", category: "Director" },
      { name: "Shri Gurmukhsingji Gulati", role: "Director", category: "Director" },
      { name: "MLC Shri Viploveji Bajoria", role: "Director", category: "Director" },
      { name: "Shri Santoshrao Gole", role: "Director", category: "Director" },
      { name: "Dr. Subhashchandraji Tiwari", role: "Director", category: "Director" },
      { name: "Shri Sunilji Tulshan", role: "Director", category: "Director" },
      { name: "Smt. Manorama Parashar", role: "Director", category: "Director" },
      { name: "Dr. Manikji Dhoot", role: "Director", category: "Director" },
      { name: "Adv. Sahebrao Gawai", role: "Director", category: "Director" },
      { name: "Shri Mahendraji Gadhiya", role: "Director", category: "Director" },
      { name: "C.A. Pankajji Ladniya", role: "Director", category: "Director" },
      { name: "Shri Shivprakashji Mantri", role: "Director", category: "Director" },
      { name: "Shri Shailendraji Kagliwal", role: "Director", category: "Director" },
      { name: "CA Bharatkumarji Vyas", role: "Director", category: "Director" },
      { name: "Sau Minakshiben Patel", role: "Director", category: "Director" },
      { name: "Dr. Satish Rathi", role: "Director", category: "Director" },
      { name: "Shri Maheshbhai Kothari", role: "Director", category: "Director" }
    ],
    branchChairmen: [
      { branch: "Main Branch", chairman: "Shri Kanhaiyyalal Sayani" },
      { branch: "Tapadia Nagar", chairman: "Sau. Vanitatai Raut" },
      { branch: "Tajnapeth", chairman: "Shri Sajjan Agrawal" },
      { branch: "Old City", chairman: "Shri Prakash Pastapure" },
      { branch: "Gaurakshan Road", chairman: "Shri Niranjan Agrawal" },
      { branch: "Akot Road", chairman: "Shri Omprakash Goenka" },
      { branch: "Malkapur Road", chairman: "Adv. Mahendra Sahu" },
      { branch: "Telhara", chairman: "Shri Anilkumar Agrawal" },
      { branch: "Murtizapur", chairman: "Shri Jayantibhai Hariya" },
      { branch: "Akot", chairman: "Shri Dilip Agrawal" },
      { branch: "Malegaon", chairman: "Shri Radheshyam Mandhane" },
      { branch: "Risod", chairman: "Shri Subhashchandra Baberwal" },
      { branch: "Washim", chairman: "Shri Gurmukhsingh Gulati" },
      { branch: "Mangrulpir", chairman: "Adv. Ghanshyamdasji Rathi" },
      { branch: "Karanja", chairman: "Shri Ashish Mota" },
      { branch: "Shirpur", chairman: "Dr. Manik Dhoot" },
      { branch: "Manora", chairman: "Shri Dwarakadas Rathi" },
      { branch: "Amravati", chairman: "Shri Mukesh Agrawal" },
      { branch: "Paratwada", chairman: "Shri Harshadkumar Chavhan" },
      { branch: "Chandur Railway", chairman: "Shri Rajkumar Jalan" },
      { branch: "Khamgaon", chairman: "Shri Anil Gupta" },
      { branch: "Malkapur", chairman: "Shri Naresh Kordia" },
      { branch: "Nagpur", chairman: "Shri Rupesh Shah" },
      { branch: "Yavatmal", chairman: "Shri Rajiv Nilavar" },
      { branch: "Digras", chairman: "Shri Vijaykumar Bang" },
      { branch: "Jalgaon", chairman: "Shri Dinesh Rathi" },
      { branch: "Parbhani", chairman: "Shri Puranmal Agrawal" },
      { branch: "Nanded", chairman: "Shri Purushottam Khemka" },
      { branch: "Aurangabad", chairman: "Shri Vimalbabu Tibadewal" },
      { branch: "Pusad", chairman: "Shri Biharilal Biyani" },
      { branch: "Burhanpur", chairman: "Shri Ashish Mashruwala" },
      { branch: "Indore", chairman: "Shri Jugalkishor Agrawal" },
      { branch: "Sindhi Camp", chairman: "Shri Suresh Patil" },
      { branch: "Shelu Bazar", chairman: "Shri Rajneesh Karnawat" },
      { branch: "Nashik", chairman: "Shri Ravi Tapdia" },
      { branch: "Lonar", chairman: "Shri Rajendra Kumar Sancheti" }
    ]
  },

  deposits: {
    effectiveDate: "11 September 2026",
    savingsEffectiveDate: "01 February 2023",
    products: [
      {
        code: "SAVINGS",
        name: "Savings Bank Account",
        rate: "2.50% p.a.",
        minBalanceNote: "Variants: With Cheque Book, Without Cheque Book, and No-Frills (BSBDA)",
        features: ["Quarterly/periodic interest payout", "AJCCB PayJan Mobile & Internet Banking", "RuPay ATM/Debit Card & SMS Alerts", "DICGC Insured up to ₹5 Lakh"]
      },
      {
        code: "CURRENT",
        name: "Current Deposit Account",
        rate: "0.00% (NIL)",
        minBalanceNote: "Ideal for businesses, traders, firms, trusts & institutions",
        features: ["Unlimited business transactions", "Overdraft & Cash Credit linkage", "NEFT / RTGS / Positive Pay / Cheque Book", "E-Statements & SMS Pull Alerts"]
      },
      {
        code: "FD",
        name: "Term / Fixed Deposit",
        rate: "Up to 7.25% p.a.",
        minBalanceNote: "Tenures from 1 Day to 10 Years (Simple & Compound Interest)",
        features: ["Extra +0.50% p.a. for Senior Citizens", "Loan Against FDR up to 0.50%–1.00% above FD rate", "Auto-renewal & Nomination facility", "Flexible monthly/quarterly/maturity payouts"]
      },
      {
        code: "TAX_SAVER",
        name: "Saral Tax Saving FD",
        rate: "6.50% / 7.00% p.a.",
        minBalanceNote: "5-Year Lock-In Term Deposit Scheme",
        features: ["Income Tax deduction eligibility u/s 80C*", "General: 6.50% p.a. | Senior Citizen: 7.00% p.a.", "Simple & transparent fixed-rate return", "Protected under DICGC coverage"]
      },
      {
        code: "RD",
        name: "Recurring Deposit (RD)",
        rate: "As per prevailing FD slab",
        minBalanceNote: "Systematic monthly savings for disciplined goal planning",
        features: ["Build a lump sum via fixed monthly installments", "Ideal for education, wedding & emergency funds", "Nomination & standing instruction available", "Visit your home branch for current RD slab confirmation"]
      }
    ],
    rates: [
      { category: "Demand Deposits", tenure: "Current Deposit", general: 0.00, senior: 0.00, displayGeneral: "NIL", displaySenior: "NIL", minDays: 0, maxDays: 0 },
      { category: "Demand Deposits", tenure: "Savings Deposit (w.e.f. 01/02/2023)", general: 2.50, senior: 2.50, displayGeneral: "2.50%", displaySenior: "2.50%", minDays: 0, maxDays: 0 },
      { category: "Simple Interest Scheme", tenure: "1 Day to 45 Days", general: 3.50, senior: 4.00, displayGeneral: "3.50%", displaySenior: "4.00%", minDays: 1, maxDays: 45 },
      { category: "Simple Interest Scheme", tenure: "46 Days to 90 Days", general: 4.25, senior: 4.75, displayGeneral: "4.25%", displaySenior: "4.75%", minDays: 46, maxDays: 90 },
      { category: "Simple Interest Scheme", tenure: "91 Days to 180 Days", general: 4.50, senior: 5.00, displayGeneral: "4.50%", displaySenior: "5.00%", minDays: 91, maxDays: 180 },
      { category: "Compound Interest Scheme", tenure: "6 Months to 1 Year", general: 5.50, senior: 6.00, displayGeneral: "5.50%", displaySenior: "6.00%", minDays: 181, maxDays: 365 },
      { category: "Compound Interest Scheme", tenure: "Above 1 Year to 2 Years", general: 6.50, senior: 7.00, displayGeneral: "6.50%", displaySenior: "7.00%", minDays: 366, maxDays: 730 },
      { category: "Compound Interest Scheme", tenure: "Above 2 Years to 5 Years", general: 6.60, senior: 7.10, displayGeneral: "6.60%", displaySenior: "7.10%", minDays: 731, maxDays: 1825 },
      { category: "Compound Interest Scheme", tenure: "Above 5 Years to 10 Years", general: 6.75, senior: 7.25, displayGeneral: "6.75%", displaySenior: "7.25%", minDays: 1826, maxDays: 3650 },
      { category: "Tax Saving Scheme", tenure: "Saral Tax Saving Fixed Deposit (5 Years)", general: 6.50, senior: 7.00, displayGeneral: "6.50%", displaySenior: "7.00%", minDays: 1825, maxDays: 1825 }
    ],
    staffBenefitNotes: [
      "Staff / Ex-Staff / Spouse of deceased staff receive +1.00% over the interest rate applicable to General Depositors (+0.50% additional to Sr. Citizen Staff only, Ref. Note D).",
      "Additional staff/ex-staff interest benefit is not applicable on special 111-day and 125-day schemes.",
      "Bulk deposits of ₹1 Crore & above, Trusts, Institutions, Societies & Co-op Banks follow the General Depositors column."
    ]
  },

  loans: {
    effectiveDate: "01 October 2025",
    cibilEffectiveDate: "11 September 2023",
    categories: ["Business Loan", "Industrial Loan", "Consumer Loan", "Education Loan"],
    slabs: [
      "Below ₹50 Lacs",
      "₹50 Lacs – <₹1 Cr",
      "₹1 Cr – <₹5 Cr",
      "₹5 Cr – <₹10 Cr",
      "₹10 Cr – <₹20 Cr",
      "₹20 Cr & above"
    ],
    items: [
      { id: "1", group: "Business & Industrial", name: "Hypothecation against Stock / Book Debt (General & SSI)", rates: ["9.90%", "9.90%", "9.50%", "9.50%", "9.50%", "9.50%"], minRate: 9.50, cibil: true },
      { id: "2", group: "Business & Industrial", name: "Secured Cash Credit (excl. Sr. No. 6a, 10a & 11a)", rates: ["10.90%", "10.90%", "10.90%", "10.50%", "10.50%", "10.50%"], minRate: 10.50, cibil: true },
      { id: "3", group: "Business & Industrial", name: "Secured WC Limit against Property (for Traders)", rates: ["13.00%", "13.00%", "13.00%", "13.00%", "11.50%", "11.50%"], minRate: 11.50, cibil: true },
      { id: "4", group: "Business & Industrial", name: "Clean Cash Credit", rates: ["16.00%", "16.00%", "16.00%", "16.00%", "16.00%", "16.00%"], minRate: 16.00, cibil: true },
      { id: "5a", group: "Term Loan", name: "Term Loan — SSI Unit", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "5b", group: "Term Loan", name: "Term Loan — Other than SSI Unit (excl. Sr. No. 6)", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "5c", group: "Term Loan", name: "Term Loan — Professionals (other than Doctors)", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "5d", group: "Term Loan", name: "Term Loan — Doctors (Machinery / Multi-Speciality Hospital)", rates: ["9.00%", "9.00%", "9.00%", "8.50%", "8.00%", "7.90%"], minRate: 7.90, cibil: true },
      { id: "5e", group: "Term Loan", name: "Term Loan — Agriculture Infrastructure Fund (eligible projects)", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "6a", group: "Builders & Property", name: "Builders & Developers — Limit Type", rates: ["16.50%", "16.50%", "16.50%", "16.50%", "16.50%", "16.50%"], minRate: 16.50, cibil: true },
      { id: "6b", group: "Builders & Property", name: "Builders & Developers — Project Loan (Commercial / Shops)", rates: ["14.00%", "14.00%", "14.00%", "14.00%", "14.00%", "14.00%"], minRate: 14.00, cibil: true },
      { id: "6c", group: "Builders & Property", name: "Builders & Developers — Loan vs Immovable Property", rates: ["14.00%", "14.00%", "14.00%", "14.00%", "14.00%", "14.00%"], minRate: 14.00, cibil: true },
      { id: "7a", group: "Builders & Property", name: "Loan against Immovable Property (Non-Builders)", rates: ["10.50%", "10.50%", "10.50%", "10.50%", "10.50%", "10.50%"], minRate: 10.50, cibil: true },
      { id: "7b", group: "Builders & Property", name: "Loan against Immovable Property (Professionals)", rates: ["10.00%", "10.00%", "10.00%", "10.00%", "10.00%", "10.00%"], minRate: 10.00, cibil: true },
      { id: "8", group: "Agriculture & Storage", name: "Godown Construction (NABARD Scheme)", rates: ["11.00%", "11.00%", "11.00%", "11.00%", "11.00%", "11.00%"], minRate: 11.00, cibil: true },
      { id: "9", group: "Consumer & Personal", name: "G.R. / Chintamukti / Chakragati Loan", rates: ["16.00%", "16.00%", "16.00%", "16.00%", "16.00%", "16.00%"], minRate: 16.00, cibil: true },
      { id: "10a", group: "Secured Against Securities", name: "Loan Against NSC / LIC Policy — Limit Type", rates: ["13.50%", "13.50%", "13.50%", "13.50%", "13.50%", "13.50%"], minRate: 13.50, cibil: false },
      { id: "10b", group: "Secured Against Securities", name: "Loan Against NSC / LIC Policy — Fixed Loan", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: false },
      { id: "11a", group: "Gold & Silver", name: "Loan Against Gold & Silver — Limit Type", rates: ["13.50%", "13.50%", "13.50%", "13.50%", "13.50%", "13.50%"], minRate: 13.50, cibil: false },
      { id: "11b", group: "Gold & Silver", name: "Loan Against Gold & Silver — Fixed / EMI / CC (no Chq Book)", rates: ["9.25%", "9.25%", "9.25%", "9.25%", "9.25%", "9.25%"], minRate: 9.25, cibil: false },
      { id: "11c", group: "Gold & Silver", name: "Janata Gold CC Type", rates: ["10.00%", "10.00%", "10.00%", "10.00%", "10.00%", "10.00%"], minRate: 10.00, cibil: false },
      { id: "12", group: "Builders & Property", name: "Loan against Property Rent", rates: ["10.00%", "10.00%", "10.00%", "10.00%", "10.00%", "10.00%"], minRate: 10.00, cibil: true },
      { id: "13", group: "Education", name: "Educational Loan", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "14a", group: "Housing", name: "Housing Loan — Residential House (Fixed Rate)", rates: ["8.50%", "8.50%", "8.50%", "8.50%", "8.50%", "8.50%"], minRate: 8.50, cibil: true },
      { id: "14b", group: "Housing", name: "Housing Loan — Residential House (Floating Rate)", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "14c", group: "Housing", name: "Housing Loan — Shop (Single / Own Use)", rates: ["10.00%", "10.00%", "10.00%", "10.00%", "10.00%", "10.00%"], minRate: 10.00, cibil: true },
      { id: "15a", group: "Agriculture & Storage", name: "Pledge — Godown (Lock & Key) Limit", rates: ["11.50%", "11.50%", "11.50%", "11.50%", "11.50%", "11.50%"], minRate: 11.50, cibil: true },
      { id: "15b", group: "Agriculture & Storage", name: "Pledge — Godown (Lock & Key) Fixed", rates: ["10.50%", "10.50%", "10.50%", "10.50%", "10.50%", "10.50%"], minRate: 10.50, cibil: true },
      { id: "15c", group: "Agriculture & Storage", name: "Pledge — Loan against Warehouse Receipts (Limit / Fixed)", rates: ["9.50%", "9.50%", "9.50%", "9.50%", "9.50%", "9.50%"], minRate: 9.50, cibil: false },
      { id: "15d", group: "Agriculture & Storage", name: "Pledge — Godown (Lock & Key)(WHR) Cotton", rates: ["12.00%", "12.00%", "12.00%", "12.00%", "12.00%", "12.00%"], minRate: 12.00, cibil: true },
      { id: "15e", group: "Agriculture & Storage", name: "Pledge — Loan against Cold Storage Receipts", rates: ["11.00%", "11.00%", "11.00%", "11.00%", "11.00%", "11.00%"], minRate: 11.00, cibil: true },
      { id: "16a", group: "Vehicle / Hire Purchase", name: "Hire Purchase — Two / Three Wheelers & Others", rates: ["13.00%", "13.00%", "13.00%", "13.00%", "13.00%", "13.00%"], minRate: 13.00, cibil: true },
      { id: "16b", group: "Vehicle / Hire Purchase", name: "Hire Purchase — Four Wheelers (Car / Jeep)", rates: ["8.00%", "8.00%", "8.00%", "8.00%", "8.00%", "8.00%"], minRate: 8.00, cibil: true },
      { id: "16c", group: "Vehicle / Hire Purchase", name: "Hire Purchase — Four Wheelers (Commercial / Electric Vehicles)", rates: ["9.00%", "9.00%", "9.00%", "9.00%", "9.00%", "9.00%"], minRate: 9.00, cibil: true },
      { id: "17", group: "Business & Industrial", name: "Inland Bills Purchase / Hundi", rates: ["13.00%", "13.00%", "13.00%", "13.00%", "13.00%", "13.00%"], minRate: 13.00, cibil: true },
      { id: "18", group: "Business & Industrial", name: "Letter of Credit Discounting", rates: ["13.00%", "13.00%", "13.00%", "13.00%", "13.00%", "13.00%"], minRate: 13.00, cibil: true },
      { id: "19", group: "Green / Solar", name: "Saur Urja Loan (Solar — All Categories)", rates: ["9.50%", "9.50%", "9.50%", "9.50%", "9.50%", "9.50%"], minRate: 9.50, cibil: true },
      { id: "20a", group: "Secured Against Securities", name: "Loan against FDR — Deposit up to ₹4.99 Crores", rates: ["FDR + 1.00%", "FDR + 1.00%", "FDR + 1.00%", "FDR + 1.00%", "—", "—"], minRate: 4.50, cibil: false },
      { id: "20b", group: "Secured Against Securities", name: "Loan against FDR — Deposit ₹5.00 Crores & above", rates: ["—", "—", "—", "FDR + 0.50%", "FDR + 0.50%", "FDR + 0.50%"], minRate: 4.00, cibil: false },
      { id: "21", group: "Secured Against Securities", name: "Loan against Small Savings Scheme", rates: ["12.00%", "12.00%", "12.00%", "12.00%", "12.00%", "12.00%"], minRate: 12.00, cibil: false },
      { id: "22", group: "Business & Industrial", name: "Overdraft in Current Account", rates: ["17.00%", "17.00%", "17.00%", "17.00%", "17.00%", "17.00%"], minRate: 17.00, cibil: false },
      { id: "23", group: "Business & Industrial", name: "Bank Guarantee (if Revoked)", rates: ["16.00%", "16.00%", "16.00%", "16.00%", "16.00%", "16.00%"], minRate: 16.00, cibil: false }
    ],
    penalCharges: {
      rate: "3.00% p.a. Penal Charges + 18.00% GST",
      effectiveDate: "01 April 2024",
      policy: "Charged monthly on the overdue amount and NOT capitalized (in compliance with RBI Fair Lending Practice circular).",
      triggers: [
        "Late / non-submission of Stock Statement or Debtors List (due on the 15th of every month)",
        "Temporary overdraft in excess of sanctioned credit limit",
        "Irregular accounts — overdue loan, installment, or interest due, SMA-0/1/2, or NPA"
      ]
    }
  },

  charges: {
    lockers: [
      { size: "Small A", base: 700, gst: 126, total: 826 },
      { size: "Small B", base: 1000, gst: 180, total: 1180 },
      { size: "Medium", base: 1500, gst: 270, total: 1770 },
      { size: "Big", base: 2700, gst: 486, total: 3186 },
      { size: "Bigger", base: 3000, gst: 540, total: 3540 },
      { size: "Jumbo", base: 5000, gst: 900, total: 5900 }
    ],
    remittance: [
      { service: "DD / PO / Bankers Cheque (Our Branches)", slab: "Up to ₹1,00,000", transfer: "₹1.00 / thousand (min ₹10)", cash: "₹2.00 / thousand (min ₹20)" },
      { service: "DD / PO / Bankers Cheque (Our Branches)", slab: "Above ₹1,00,000", transfer: "₹100 + ₹0.60 / thousand exceeding ₹1L", cash: "₹100 + ₹0.60 / thousand exceeding ₹1L" },
      { service: "DD / PO (HDFC Bank)", slab: "Up to ₹3,00,000", transfer: "₹1.00 / thousand (min ₹10)", cash: "₹2.00 / thousand (min ₹20)" },
      { service: "DD / PO (HDFC Bank)", slab: "₹3,00,001 to ₹5,00,000", transfer: "₹300 + ₹0.50 / thousand exceeding ₹3L", cash: "₹300 + ₹0.50 / thousand exceeding ₹3L" },
      { service: "Nationalised Banks DD", slab: "Any amount", transfer: "₹6.00 / thousand (min ₹60)", cash: "₹6.00 / thousand (min ₹60)" },
      { service: "Telegraphic Transfer (T.T.)", slab: "Per instruction", transfer: "₹0.50 / thousand + ₹50 Fax (min ₹75)", cash: "₹2.00 / thousand + ₹50 Fax (min ₹80)" },
      { service: "DD / PO Cancellation", slab: "Our / HDFC Banks", transfer: "₹50 per instrument", cash: "₹50 per instrument" },
      { service: "DD Cancellation (Nationalised Bank)", slab: "Per instrument", transfer: "₹50 + respective bank charges", cash: "₹50 + respective bank charges" }
    ],
    obc: [
      { item: "General Cheques & Bills", slab: "Up to ₹1,000", charge: "₹50 min. + Postage + Other Bank Charges" },
      { item: "General Cheques & Bills", slab: "Above ₹1,000", charge: "₹50 + ₹2 / thousand exceeding ₹1,000 + Postage + Other Bank Charges" },
      { item: "Dividend Warrant (Our Branch Centres)", slab: "Up to ₹500", charge: "₹5 min. (Postage Free)" },
      { item: "Dividend Warrant (Our Branch Centres)", slab: "₹501 to ₹2,000", charge: "₹10 min. (Postage Free)" },
      { item: "Dividend Warrant (Our Branch Centres)", slab: "Above ₹2,000", charge: "₹30 + ₹1 / thousand exceeding ₹2,000 (Inclusive of Postage)" },
      { item: "Local OBC (Counter Present, non-dividend)", slab: "Below ₹500 / ₹500+", charge: "Nil below ₹500 | ₹25 per instrument for ₹500+" },
      { item: "OBC Return — Local Counter Present", slab: "Per instrument", charge: "₹50" },
      { item: "OBC Return — Our Branch Centers", slab: "Per instrument", charge: "₹70 + Postage" },
      { item: "OBC Return — Other than Our Centers", slab: "Per instrument", charge: "₹70 + Postage + VPL Charges" }
    ],
    chequeReturn: [
      { scope: "Non-Metro Branches", type: "Inward Clearing Return (NSF / Any reason)", charge: "₹250 per instrument" },
      { scope: "Non-Metro Branches", type: "Outward Clearing Return (Up to ₹1,000)", charge: "No Charges" },
      { scope: "Non-Metro Branches", type: "Outward Clearing Return (₹1,001 to ₹10,000)", charge: "₹50 per instrument" },
      { scope: "Non-Metro Branches", type: "Outward Clearing Return (Above ₹10,000)", charge: "₹100 per instrument" },
      { scope: "Mumbai, Nagpur, Indore, Aurangabad, Nashik", type: "CTS Clearing Branches", charge: "Legacy manual charge removed due to CTS Clearing" }
    ],
    chequeBook: [
      { account: "Savings Account", condition: "First 50 leaves in a calendar month", metro: "Free", other: "Free" },
      { account: "Savings Account", condition: "Next 50-leaf book in a calendar month", metro: "₹2.50 / leaf", other: "₹2.00 / leaf" },
      { account: "Savings Account", condition: "Urgent demand >15 leaves at a time", metro: "1st 10 leaves ₹5/leaf; rest ₹10/leaf", other: "1st 10 leaves ₹5/leaf; rest ₹10/leaf" },
      { account: "Other than Savings Account", condition: "Per cheque leaf", metro: "₹2.50 / leaf", other: "₹2.00 / leaf" }
    ],
    misc: [
      { item: "No Dues Certificate", charge: "₹50 per Certificate" },
      { item: "Penal Charges on Loans & Advances", charge: "3.00% p.a. + 18% GST on overdue amount (monthly, not capitalized w.e.f. 01/04/2024)" }
    ],
    demat: [
      { item: "Account Opening Charges", charge: "Nil" },
      { item: "Custody Charges", charge: "Nil" },
      { item: "Annual Maintenance Charges (AMC)", charge: "₹200 p.a. (levied in advance)" },
      { item: "Buying Charges", charge: "Free" },
      { item: "Selling Charges", charge: "Min ₹15 or 0.02% of Market Value" },
      { item: "D-MAT Charges (per Certificate)", charge: "₹5 / Certificate + Postage" },
      { item: "R-MAT Charges (per Certificate)", charge: "₹10 / Certificate + Postage" },
      { item: "Pledge Charges (Creation / Removal / Invocation)", charge: "₹25 / Script" },
      { item: "Easiest Registration", charge: "₹300 (One-Time)" },
      { item: "Net Access Charges (Easi)", charge: "Free" },
      { item: "D-MAT Rejection Charges", charge: "Registered Postage only" },
      { item: "Additional Statement Charges", charge: "₹5 / page" },
      { item: "BSDA — Holdings up to ₹4 Lakhs", charge: "NIL" },
      { item: "BSDA — Holdings ₹4 Lakhs to ₹10 Lakhs", charge: "₹100 p.a." },
      { item: "BSDA — Holdings above ₹10 Lakhs", charge: "Normal slab applicable" }
    ]
  },

  digitalServices: {
    mobileBanking: {
      appName: "AJCCB PayJan",
      packageId: "com.infrasofttech.payjan",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.infrasofttech.payjan",
      helpline: "0724-2422708",
      supportEmail: "mobilesupport@akolajanata.bank.in",
      supportPhone: "0724-2430012 Ext 659",
      dailyLimit: "₹50,000 per customer",
      fee: "NIL (bank reserves right to revise)",
      features: [
        "Intra-branch & Inter-branch fund transfers (24×7×365)",
        "IMPS instant payments (24×7×365, direct NPCI member)",
        "NEFT transfers as per RBI settlement timetable",
        "Account balance, mini-statement & transaction history"
      ],
      securityRules: [
        "3 consecutive wrong mPIN attempts lock the facility (requires re-registration).",
        "Unused for 3+ months: automatically suspended; unused for 6+ months: cancelled.",
        "Single & Either-or-Survivor joint accounts permitted; jointly-operated accounts & minors (<18) are ineligible."
      ]
    },
    internetBanking: {
      portalUrl: "https://netbanking.akolajanata.bank.in/retailbanking/lhome.do",
      supportEmail: "ib@akolajanata.bank.in",
      supportPhone: "9922962763",
      formUrl: "https://akolajanata.bank.in/pdf/Internet%20banking%20form.pdf"
    },
    atm: {
      supportEmail: "atmsupport@akolajanata.bank.in",
      supportPhone: "9922960103",
      formUrl: "https://akolajanata.bank.in/pdf/atm%20form%20ctc.pdf",
      mandateUrl: "https://akolajanata.bank.in/pdf/mandate%20for%20joint%20account%20holders.pdf"
    },
    positivePay: {
      helpline: "0724-2430012",
      apkUrl: "https://akolajanata.bank.in/app/akola_ppay_live_.apk",
      smsFormCode: "L-50/08/2018/B",
      smsFormUrl: "https://akolajanata.bank.in/tender/SMS_Facility_Application_Form.pdf",
      smsPullFeatures: ["Balance Inquiry", "Last 3 Transactions", "Fate of Cheque Inquiry"]
    },
    demat: {
      dpId: "DP-23100 (CDSL)",
      regNo: "IN-DP-210-2016",
      timings: "Monday – Saturday, 10:00 AM – 6:00 PM (closed 2nd & 4th Saturdays)",
      emails: ["demat@akolajanata.bank.in", "dmat.grivence@akolajanata.bank.in"],
      officials: [
        { role: "Key Manager", name: "Mr. Pawan Agrawal (Branch Manager)", phone: "0724-2430012", email: "mainbranch@akolajanata.bank.in" },
        { role: "DP Officer / Operation", name: "Mr. Jitendra H. Jadav (Asstt. Accountant)", phone: "0724-2430012 Ext 642", email: "jitendra.jadav@akolajanata.bank.in" },
        { role: "DP Compliance Officer", name: "Mr. Milind S. Bujone", phone: "0724-2430012 Ext 625", email: "milind.bujone@akolajanata.bank.in" }
      ],
      externalPortals: [
        { name: "SmartODR", url: "https://smartodr.in/login" },
        { name: "CDSL Grievances", url: "https://www.cdslindia.com/Footer/grievances.aspx" },
        { name: "SEBI SCORES", url: "https://scores.sebi.gov.in" }
      ]
    },
    payments: [
      { channel: "NEFT", availability: "24×7×365 (per RBI timetable)", ifsc: "AKJB0000XXX", email: "rtgsneftops@akolajanata.bank.in", phone: "9822698202", note: "Ideal for standard account-to-account transfers across India." },
      { channel: "RTGS", availability: "24×7×365 (high-value real-time)", ifsc: "AKJB0000XXX", email: "rtgsneftops@akolajanata.bank.in", phone: "9822698202", note: "Real-time gross settlement for high-value commercial payments." },
      { channel: "IMPS", availability: "24×7×365 (Instant, direct NPCI member)", ifsc: "AKJB0000XXX", email: "mobilesupport@akolajanata.bank.in", phone: "0724-2430012 Ext 659", note: "Available via AJCCB PayJan mobile app (daily limit ₹50,000)." },
      { channel: "UPI", availability: "24×7×365", ifsc: "N/A", email: "upi@akolajanata.bank.in", phone: "0724-2430012 Ext 616", note: "Instant VPA/QR payments linked to your Akola Janata Bank account." },
      { channel: "NACH / ECS", availability: "Scheduled Clearing", ifsc: "AKJB0000XXX", email: "nach@akolajanata.bank.in", phone: "0724-2430012 Ext 616", note: "Automated recurring mandates for EMIs, SIPs, dividends & bills." },
      { channel: "CTS Cheque Clearing", availability: "Same-Day Continuous Clearing (w.e.f. 04-Oct-2025)", ifsc: "MICR Enabled", email: "ctscell@akolajanata.bank.in", phone: "9822698920", note: "Image-based cheque truncation system. Maintain sufficient balance." }
    ],
    panAadhaarConsequences: [
      "PAN becomes inoperative under Section 139AA of the Income Tax Act, 1961 if not linked with Aadhaar.",
      "No income tax refunds shall be issued against an inoperative PAN.",
      "No interest shall be payable on such refunds for the inoperative period.",
      "TDS will be deducted at a higher rate under Section 206AA.",
      "TCS will be collected at a higher rate under Section 206CC.",
      "Cannot submit Form 15G / 15H for TDS exemption on bank deposits.",
      "Impacts high-value banking transactions, Demat/KYC compliance, and account operations."
    ]
  },

  branches: [
    { id: 1, state: "Maharashtra", district: "Akola", name: "Main Branch", address: "\"Janvaibhav\", Old Cotton Market, P.B.No.90, Akola - 444001", pincode: "444001", phone: "0724-2430012 / 2430241", fax: "", mobile: "9822698211 / 9552553564", mobileAlt: "9922673173", email: "mainbranch@akolajanata.bank.in", ifsc: "AKJB0000001", isHeadOffice: true },
    { id: 2, state: "Maharashtra", district: "Akola", name: "Tajnapeth", address: "Subhash Road, Tajnapeth, Akola - 444001", pincode: "444001", phone: "0724-2436155 / 2458823", fax: "", mobile: "9850209255", email: "tajnapeth@akolajanata.bank.in" },
    { id: 3, state: "Maharashtra", district: "Akola", name: "Tapadia Nagar", address: "Tatyasaheb Oke Marg, Jatharpeth Chowk, Akola - 444005", pincode: "444005", phone: "0724-2490714 / 2438307", fax: "", mobile: "9850209256", email: "tapdianagar@akolajanata.bank.in" },
    { id: 4, state: "Maharashtra", district: "Akola", name: "Gaurakshan Road", address: "Near Old Power House, Gorakshan Road, Akola - 444004", pincode: "444004", phone: "0724-2458851", fax: "", mobile: "9850209257", email: "gorakshanroad@akolajanata.bank.in" },
    { id: 5, state: "Maharashtra", district: "Akola", name: "Old City", address: "Dabki Road, Old City, Akola - 444001", pincode: "444001", phone: "0724-2440424", fax: "", mobile: "9850209258", email: "oldcity@akolajanata.bank.in" },
    { id: 6, state: "Maharashtra", district: "Akola", name: "Malkapur Road", address: "Mayur Colony, Malkapur Road, Akola - 444004", pincode: "444004", phone: "0724-2458175", fax: "", mobile: "9850209259", email: "malkapurroad@akolajanata.bank.in" },
    { id: 7, state: "Maharashtra", district: "Akola", name: "Akot Road", address: "\"JANVAIBHAV\", Near Homeopathic College, Akot Road, Akola - 444003", pincode: "444003", phone: "0724-2442484", fax: "", mobile: "9850209260", email: "akotroad@akolajanata.bank.in" },
    { id: 8, state: "Maharashtra", district: "Akola", name: "Sindhi Camp", address: "G-23, New Kirana Market, Sindhi Camp, Akola - 444003", pincode: "444003", phone: "0724-2442598", fax: "", mobile: "9822698013", email: "sindhicamp@akolajanata.bank.in" },
    { id: 9, state: "Maharashtra", district: "Akola", name: "Telhara", address: "Main Road, Telhara - 444108", pincode: "444108", phone: "07258-231595", fax: "", mobile: "9850209239", email: "telhara@akolajanata.bank.in" },
    { id: 10, state: "Maharashtra", district: "Akola", name: "Murtizapur", address: "Haria Nagar, Main Road, Murtizapur - 444107", pincode: "444107", phone: "07256-243205", fax: "", mobile: "9850209263", email: "murtizapur@akolajanata.bank.in" },
    { id: 11, state: "Maharashtra", district: "Akola", name: "Akot", address: "\"JANVAIBHAV\", Akola Road, Shivaji Chowk, Akot - 444101", pincode: "444101", phone: "07258-222445", fax: "07258-222182", mobile: "9822698208", email: "akot@akolajanata.bank.in" },
    { id: 12, state: "Maharashtra", district: "Washim", name: "Malegaon", address: "\"JANVAIBHAV\", Main Road, Malegaon - 444503", pincode: "444503", phone: "07254-27252", fax: "", mobile: "9881908720", email: "malegaon@akolajanata.bank.in" },
    { id: 13, state: "Maharashtra", district: "Washim", name: "Risod", address: "\"JANVAIBHAV\", Main Road, Civil Lines, Risod - 444506", pincode: "444506", phone: "07251-222367", fax: "", mobile: "9850954765", email: "risod@akolajanata.bank.in" },
    { id: 14, state: "Maharashtra", district: "Washim", name: "Washim", address: "\"JANVAIBHAV\", Risod Naka, Washim - 444505", pincode: "444505", phone: "07252-232190", fax: "07252-233190", mobile: "9822698206", email: "washim@akolajanata.bank.in" },
    { id: 15, state: "Maharashtra", district: "Washim", name: "Mangrulpir", address: "\"JANVAIBHAV\", Main Road, Mangrulpir - 444403", pincode: "444403", phone: "07247-260769 / 260369", fax: "", mobile: "9881908718", email: "mangrulpir@akolajanata.bank.in" },
    { id: 16, state: "Maharashtra", district: "Washim", name: "Karanja", address: "\"JANVAIBHAV\", Shashikant Talkies Road, Karanja - 444105", pincode: "444105", phone: "07256-222194", fax: "07256-222696", mobile: "9850209261", email: "karanja@akolajanata.bank.in" },
    { id: 17, state: "Maharashtra", district: "Washim", name: "Shirpur", address: "\"JANVAIBHAV\", Onkar Nagari, Shirpur - 444504", pincode: "444504", phone: "07254-274018", fax: "", mobile: "9922960168", email: "shirpur@akolajanata.bank.in" },
    { id: 18, state: "Maharashtra", district: "Washim", name: "Manora", address: "\"JANVAIBHAV\", Main Road, Manora - 444404", pincode: "444404", phone: "07253-263330 / 263430", fax: "", mobile: "9922960167", email: "manora@akolajanata.bank.in" },
    { id: 19, state: "Maharashtra", district: "Washim", name: "Shelu Bazar", address: "Mangrulpir Road, Shelubazar - 444402", pincode: "444402", phone: "07253-264769", fax: "", mobile: "9850206158", email: "shelubazar@akolajanata.bank.in" },
    { id: 20, state: "Maharashtra", district: "Amravati", name: "Amravati", address: "Devhari Complex, Near Vasant Talkies, Jaistambh Chowk, Amravati - 444601", pincode: "444601", phone: "0721-2576761", fax: "0721-2677530", mobile: "9822698209", email: "amravati@akolajanata.bank.in" },
    { id: 21, state: "Maharashtra", district: "Amravati", name: "Paratwada", address: "Durani Chowk, Paratwada - 444805", pincode: "444805", phone: "07223-220192", fax: "07223-221657", mobile: "9850209262", email: "paratwada@akolajanata.bank.in" },
    { id: 22, state: "Maharashtra", district: "Amravati", name: "Chandur Railway", address: "Kurha Road, Prabhag No. 3, Chandur Railway - 444904", pincode: "444904", phone: "07222-254176", fax: "", mobile: "9850209241", email: "chandurrly@akolajanata.bank.in" },
    { id: 23, state: "Maharashtra", district: "Buldhana", name: "Khamgaon", address: "\"JANVAIBHAV\", Shriram Chowk, Farsi, Khamgaon - 444303", pincode: "444303", phone: "07263-254592", fax: "07263-253080", mobile: "9822698210", email: "khamgaon@akolajanata.bank.in" },
    { id: 24, state: "Maharashtra", district: "Buldhana", name: "Malkapur", address: "Bhansali Complex, Buldhana Road, Malkapur - 443101", pincode: "443101", phone: "07267-223758", fax: "07267-224092", mobile: "9822698214", email: "malkapur@akolajanata.bank.in" },
    { id: 25, state: "Maharashtra", district: "Buldhana", name: "Lonar", address: "Loni Road, Lonar - 443302", pincode: "443302", phone: "07260-221288", fax: "", mobile: "9822690976", mobileAlt: "9822690276", email: "lonar@akolajanata.bank.in" },
    { id: 26, state: "Maharashtra", district: "Jalgaon", name: "Jalgaon", address: "91, Navipeth, Near LIC Office, Jalgaon - 425001", pincode: "425001", phone: "0257-2220736", fax: "0257-2223736", mobile: "9822698212", email: "jalgaon@akolajanata.bank.in" },
    { id: 27, state: "Maharashtra", district: "Yavatmal", name: "Yavatmal", address: "Datta Chowk, Yavatmal - 445001", pincode: "445001", phone: "07232-246670", fax: "07232-240670", mobile: "9822698213", email: "yavatmal@akolajanata.bank.in" },
    { id: 28, state: "Maharashtra", district: "Yavatmal", name: "Digras", address: "Netaji Chowk, Main Road, Digras - 445203", pincode: "445203", phone: "07234-222584", fax: "", mobile: "9850209240", email: "digras@akolajanata.bank.in" },
    { id: 29, state: "Maharashtra", district: "Yavatmal", name: "Pusad", address: "Subhash Chowk, Thakur Market, Pusad - 445204", pincode: "445204", phone: "07233-248812", fax: "07233-248594", mobile: "9822698204", email: "pusad@akolajanata.bank.in" },
    { id: 30, state: "Maharashtra", district: "Nagpur", name: "Nagpur", address: "Sarvodaya Market, Gandhi Baug, Nagpur - 440002", pincode: "440002", phone: "0712-2772314 / 2779428", fax: "0712-2761490", mobile: "9822698220", email: "nagpur@akolajanata.bank.in", isMetroCts: true },
    { id: 31, state: "Maharashtra", district: "Parbhani", name: "Parbhani", address: "Kachchhi Bazar, Parbhani - 431401", pincode: "431401", phone: "02452-225010", fax: "02452-226760", mobile: "9822698215", email: "parbhani@akolajanata.bank.in" },
    { id: 32, state: "Maharashtra", district: "Nanded", name: "Nanded", address: "Mahavir Chowk, Gurukrupa Market, Nanded - 431601", pincode: "431601", phone: "02462-230259", fax: "02462-236460", mobile: "9822698216", email: "nanded@akolajanata.bank.in" },
    { id: 33, state: "Maharashtra", district: "Greater Mumbai", name: "Mumbai (Goregaon East / Kalbadevi)", address: "Shop No. 7, 'Accord Classic', Aarey Road, Next to Anupam Stationary, Opp. Goregaon Railway Station East, Mumbai - 400063", pincode: "400063", phone: "022-22036994 / 22037597", fax: "022-22036993", mobile: "9869286877", email: "kalbadevi@akolajanata.bank.in", isMetroCts: true },
    { id: 34, state: "Maharashtra", district: "Aurangabad", name: "Aurangabad", address: "Akashwani Chowk, Jalna Road, Aurangabad - 431001", pincode: "431001", phone: "0240-2325141 / 2345526", fax: "0240-2344757", mobile: "9822698203", email: "aurangabad@akolajanata.bank.in", isMetroCts: true },
    { id: 35, state: "Madhya Pradesh", district: "Burhanpur", name: "Burhanpur", address: "\"Parinisha\", Shanwara Gate, Burhanpur (M.P.) - 450331", pincode: "450331", phone: "07325-257901 / 257903", fax: "07325-257902", mobile: "9826157901", email: "burhanpur@akolajanata.bank.in" },
    { id: 36, state: "Madhya Pradesh", district: "Indore", name: "Indore", address: "Chetak Centre, R.N.T. Marg, Indore - 452001", pincode: "452001", phone: "0731-2526287 / 2526288", fax: "", mobile: "9827622521", email: "indore@akolajanata.bank.in", isMetroCts: true },
    { id: 37, state: "Maharashtra", district: "Nashik", name: "Nashik", address: "Kavita Vault Commercial Complex, Opp. Vasant Market, Gangapur Rd, Canada Corner, Nashik - 422005", pincode: "422005", phone: "0253-2310481 / 2310482", fax: "", mobile: "9552541941", email: "nashik@akolajanata.bank.in", isMetroCts: true }
  ],

  grievance: {
    tollFree: "18002333400",
    hours: "10:00 AM – 6:00 PM",
    level1: [
      { channel: "ATM / POS / E-COM", email: "atmsupport@akolajanata.bank.in", contact: "9922960103" },
      { channel: "UPI", email: "upi@akolajanata.bank.in", contact: "0724-2430012 Ext 616" },
      { channel: "IMPS / Mobile Banking", email: "mobilesupport@akolajanata.bank.in", contact: "0724-2430012 Ext 659" },
      { channel: "NACH", email: "nach@akolajanata.bank.in", contact: "0724-2430012 Ext 616" },
      { channel: "CTS Clearing", email: "ctscell@akolajanata.bank.in", contact: "9822698920" },
      { channel: "Internet Banking", email: "ib@akolajanata.bank.in", contact: "9922962763" },
      { channel: "NEFT / RTGS", email: "rtgsneftops@akolajanata.bank.in", contact: "9822698202" },
      { channel: "Shares", email: "share@akolajanata.bank.in", contact: "0724-2430012 Ext 614" },
      { channel: "Loans", email: "a.holoan@akolajanata.bank.in", contact: "0724-2430012 Ext 637" }
    ],
    level2: [
      { name: "Mr. Vijay B. Agrawal", role: "General Manager (Loan)", email: "vijay.agrawal@akolajanata.bank.in", mobile: "9822698217" },
      { name: "Mr. Milind S. Bujone", role: "AGM (IT-Technical)", email: "milind.bujone@akolajanata.bank.in", mobile: "9822468024" },
      { name: "Mr. Yogesh V. Shandilya", role: "AGM (IT-Operational)", email: "yogesh.shandilya@akolajanata.bank.in", mobile: "9822698218" }
    ],
    complaintCategories: [
      "KINDLY BLOCK MY DEBIT CARD",
      "KINDLY BLOCK MY INTERNET BANKING",
      "KINDLY BLOCK MY MOBILE BANKING",
      "KINDLY GENERATE TOKEN NO. FOR MOBILE BANKING",
      "WRONG BENEFICIARY CREATED",
      "DEBIT CARD TRANSACTION FAILURE ENQUIRY",
      "E-COM TRANSACTION FAILURE ENQUIRY",
      "IMPS TRANSACTION FAILURE ENQUIRY",
      "UPI TRANSACTION FAILURE ENQUIRY"
    ],
    liabilityMatrix: [
      { scenario: "Bank contributory fraud, negligence, or deficiency", window: "Regardless of reporting time", liability: "Zero Customer Liability" },
      { scenario: "Third-party breach (neither bank nor customer at fault)", window: "Within 3 working days of communication", liability: "Zero Customer Liability" },
      { scenario: "Customer negligence (e.g., sharing OTP / PIN / credentials)", window: "Before reporting / After reporting", liability: "Full loss before reporting; Bank bears loss post-reporting" },
      { scenario: "Third-party breach — SB, MSME Current/CC/OD, Individual Current/CC/OD (≤ ₹25L)", window: "4 to 7 working days", liability: "Min(Transaction Value, ₹10,000)" },
      { scenario: "Third-party breach — All other Current / CC / OD accounts", window: "4 to 7 working days", liability: "Min(Transaction Value, ₹25,000)" },
      { scenario: "Third-party breach", window: "Beyond 7 working days", liability: "Decided as per Bank's Board-approved policy" }
    ],
    resolutionTimelines: {
      shadowReversal: "Within 10 working days of customer notification (value-dated)",
      finalResolution: "Within 90 days from receipt of complaint"
    },
    cyberSafetyTips: [
      "Never share your account number, login ID, password, PIN, OTP, UPI-PIN, or card CVV with anyone — not even bank officials.",
      "Beware of fake phone calls, SMS, or links threatening account blockage on the pretext of pending KYC/Re-KYC updates.",
      "Avoid downloading unknown APK/remote-access apps requested by callers or unverified links.",
      "Always verify the official URL starts with https://akolajanata.bank.in or https://netbanking.akolajanata.bank.in.",
      "Use official contact numbers only from the bank website or passbook — never rely solely on search-engine ads.",
      "Check emails/SMS carefully for spelling errors, urgency pressure, and spoofed sender domains.",
      "Never use public/open Wi-Fi networks for internet banking or financial transactions.",
      "Keep a unique, strong password for the email address linked to your bank account.",
      "Ignore fake RBI lottery, prize, or remittance notices asking for advance fees or deposits.",
      "Monitor SMS/email transaction alerts continuously and report any unauthorized transaction immediately to 18002333400."
    ]
  },

  careers: {
    generalEmail: "careers@akolajanata.bank.in",
    activeDeadline: "10 December 2026",
    applicationMode: "Sealed-envelope physical application addressed to the C.E.O., Head Office, Akola",
    totalPosts: 14,
    positions: [
      { title: "Banking Law Officer", posts: 2, department: "Legal & Compliance" },
      { title: "Chartered Accountant (CA) — Investment / Loan", posts: 2, department: "Finance & Credit" },
      { title: "MBA (Finance) — Investment / Loan", posts: 2, department: "Finance & Credit" },
      { title: "Chief Information Security Officer (CISO)", posts: 2, department: "Information Security" },
      { title: "Database Administrator (DBA)", posts: 2, department: "IT Infrastructure" },
      { title: "IT Security & Cybersecurity Officer", posts: 1, department: "Information Security" },
      { title: "IT Compliance, Risk & Documentation Officer", posts: 1, department: "IT Governance" },
      { title: "Cloud & Data Center Management Officer", posts: 1, department: "IT Infrastructure" },
      { title: "Banking Business Analyst & IT Automation Officer", posts: 1, department: "Digital Transformation" }
    ],
    downloads: [
      { label: "Recruitment Advertisement PDF", url: "https://akolajanata.bank.in/tender/Advertisement%20Website.pdf" },
      { label: "Bank Staff Requirement Details PDF", url: "https://akolajanata.bank.in/tender/Bank_Staff_Requirement.pdf" },
      { label: "Application Form for Recruitment (.docx)", url: "https://akolajanata.bank.in/tender/Application%20Form%20For%20Recruitment.docx" }
    ]
  },

  tendersAndNotices: {
    empanelment: {
      title: "Empanelment of Valuers",
      dueDate: "31 December 2026",
      url: "https://akolajanata.bank.in/tender/Empanelment%20of%20Valuer.pdf",
      summary: "Applications invited from eligible professionals/firms for empanelment as approved bank valuers."
    },
    premisesTender: {
      title: "Tender for Premises / Land Required on Purchase Basis",
      dueDate: "07 December 2026",
      signedBy: "CEO Vilaschandra Agrawal",
      url: "https://akolajanata.bank.in/tender/Tender%20for%20PremisesLand%20required%20for%20bank%20on%20purchase%20basis.pdf",
      contacts: ["jagdish.prajapat@akolajanata.bank.in", "admin@akolajanata.bank.in"],
      locations: [
        { area: "Gorakshan Road, Akola", requirement: "3,000 – 4,000 sq. ft." },
        { area: "Old City, Akola", requirement: "1,200 – 3,000 sq. ft." },
        { area: "Malkapur Road, Akola", requirement: "1,500 – 5,000 sq. ft." },
        { area: "Gandhibagh, Nagpur", requirement: "2,000 – 3,000 sq. ft. (commercial with parking)" }
      ]
    },
    publicNotices: [
      {
        title: "Notice for Account Holders (KYC / CKYC / Nomination)",
        language: "Marathi",
        dateNote: "Pending KYC/Re-KYC deadline noted: 05/01/2026",
        summary: "Requests customers to complete pending KYC/CKYC/Re-KYC and RBI-mandated Nomination at their home branch before freeze/closure, and refers to the published unclaimed deposits list.",
        url: "https://akolajanata.bank.in/tender/for_account_holders.pdf"
      },
      {
        title: "Re-KYC Notice (PMLA 2002 & RBI Guidelines)",
        language: "Marathi",
        dateNote: "30-day compliance window from notice date",
        summary: "Re-KYC advisory under RBI guidelines & Prevention of Money Laundering Act, 2002 covering periodic expiry cycles and 2-year dormant/inoperative accounts.",
        url: "https://akolajanata.bank.in/tender/Re-KYC%20Notice.pdf"
      },
      {
        title: "Secured Assets Possessed Under SARFAESI Act, 2002",
        language: "English",
        dateNote: "Balance as on 30.11.2026",
        summary: "Statutory disclosure of secured assets possessed under the SARFAESI Act, 2002.",
        url: "https://akolajanata.bank.in/pdf/Informatioin%20on%20Secured%20Assets%20Possessed%20Under%20The%20SARFAESI%20Act,%20Balance%2030.11.2026%20-.pdf"
      }
    ],
    unclaimedDeposits: {
      scheme: "RBI Depositor Education and Awareness Fund (DEAF) Scheme, 2014",
      threshold: "Accounts inactive / unclaimed for 10 years or more",
      unclaimedListUrl: "https://akolajanata.bank.in/pdf/Unclaimed_deposites_as_on_30092026.pdf",
      inoperativeListUrl: "https://akolajanata.bank.in/pdf/List_of_Inoperative_List_as_on_30112026.pdf",
      claimSteps: [
        "Download or obtain the Claim / Reactivation Application Form from your home branch.",
        "Attach valid Government Identity Proof (PAN, Passport, Voter ID, Driving Licence, or Aadhaar).",
        "Attach latest Address Proof matching your current residential address.",
        "Provide account / deposit details along with passbook or term deposit receipt copy.",
        "Submit with latest passport-size photographs at your home branch for KYC verification and settlement."
      ]
    }
  },

  downloads: {
    formsAndPolicies: [
      { category: "Awareness", title: "Consumer Education on SMA & NPA Classification (IRAC Norms)", url: "https://akolajanata.bank.in/pdf/NPA-AJCCB-ConsumerEducation-on-Prudential-Norms-on-IRAC.pdf" },
      { category: "Policy", title: "Customer Relations Policy (Unauthorized E-Banking Liability)", url: "https://akolajanata.bank.in/pdf/CustomerRelationsPolicy.pdf" },
      { category: "Policy", title: "Policy for Appointment of Statutory Auditors", url: "https://akolajanata.bank.in/pdf/Policy_for_Appointment_of_Statuatory_Auditors.pdf" },
      { category: "Grievance", title: "Customer Grievance Redressal Mechanism PDF", url: "https://akolajanata.bank.in/pdf/Customer_Grievance_Redressal_Mechanisms.pdf" },
      { category: "Security", title: "Safe Digital Banking Practices (10-Point Advisory)", url: "https://akolajanata.bank.in/tender/Safe_digital_banking_practices.pdf" },
      { category: "Form", title: "Account Opening Form (General)", url: "https://akolajanata.bank.in/tender/Account_Opening.pdf" },
      { category: "Form", title: "SARAL Account Opening Form", url: "https://akolajanata.bank.in/tender/SARAL-Account-Opening-Form.pdf" },
      { category: "Form", title: "Internet Banking Application Form", url: "https://akolajanata.bank.in/pdf/Internet%20banking%20form.pdf" },
      { category: "Form", title: "Mobile Banking (PayJan) Application Form", url: "https://akolajanata.bank.in/pdf/AJCCB-MobileBankingForm.pdf" },
      { category: "Guide", title: "PayJan Activation Process Guide", url: "https://akolajanata.bank.in/pdf/AJCCB-PayJanActivationProcess.pdf" },
      { category: "Policy", title: "PayJan Terms & Conditions (V2)", url: "https://akolajanata.bank.in/pdf/PayJan_MobileBankingTermsV2.pdf" },
      { category: "Form", title: "ATM Card Application Form", url: "https://akolajanata.bank.in/pdf/atm%20form%20ctc.pdf" },
      { category: "Form", title: "Mandate for Joint Account Holders", url: "https://akolajanata.bank.in/pdf/mandate%20for%20joint%20account%20holders.pdf" },
      { category: "Form", title: "SMS Alerts & Email Statement Registration (L-50/08/2018/B)", url: "https://akolajanata.bank.in/tender/SMS_Facility_Application_Form.pdf" },
      { category: "Form", title: "Registration Form for E-Statement", url: "https://akolajanata.bank.in/pdf/Registration%20Form%20for%20E-Statement.pdf" },
      { category: "Demat", title: "Demat Account Opening Form", url: "https://akolajanata.bank.in/tender/DEMAT_AC_OPENING_FORM.pdf" },
      { category: "Demat", title: "DP Operating Instructions (18 Nov 2026)", url: "https://akolajanata.bank.in/tender/Akola-Janata-Bank-DP-Operating-Instructions_18112026.pdf" },
      { category: "Demat", title: "Investor Charter (18 Nov 2026)", url: "https://akolajanata.bank.in/tender/Investor_Charter_18112026.pdf" },
      { category: "Demat", title: "Annexure C — Demat (Oct 2026)", url: "https://akolajanata.bank.in/pdf/Annexure%20C_Demat_OCT26.PDF" },
      { category: "Demat", title: "SEBI SCORES Guide PDF", url: "https://akolajanata.bank.in/tender/SCORE.pdf" }
    ],
    annualReports: [
      { year: "2025–2026", url: "https://akolajanata.bank.in/pdf/Annual%20Report%20-%202025-2026.pdf", sizeNote: "~50 MB" },
      { year: "2024–2025", url: "https://akolajanata.bank.in/tender/Ahwal%202024-25.pdf", sizeNote: "~50 MB" },
      { year: "2023–2024", url: "https://akolajanata.bank.in/tender/Annual%20Report%202023-2024.pdf", sizeNote: "PDF" },
      { year: "2022–2023", url: "https://akolajanata.bank.in/tender/Annual_Report_2022-2023.pdf", sizeNote: "PDF" },
      { year: "2021–2022", url: "https://akolajanata.bank.in/tender/Annual%20Report%202021-22.pdf", sizeNote: "PDF" },
      { year: "2020–2021", url: "https://akolajanata.bank.in/pdf/AJCCB-AnnualReport2020-21.pdf", sizeNote: "PDF" },
      { year: "2019–2020", url: "https://akolajanata.bank.in/pdf/Janata%20Bank%20Ahwal%2019-20.pdf", sizeNote: "PDF" },
      { year: "2018–2019", url: "https://akolajanata.bank.in/pdf/Janata%20Bank%20Ahwal%2018-19.pdf", sizeNote: "PDF" }
    ]
  },

  accountTypes: [
    { id: "SAVINGS_REGULAR", name: "Savings Account (With Cheque Book)", rate: "2.50% p.a.", minAge: 18, category: "Personal", summary: "Full-featured savings account with cheque book, RuPay ATM card, Internet Banking & PayJan app." },
    { id: "SAVINGS_NO_CHQ", name: "Savings Account (Without Cheque Book)", rate: "2.50% p.a.", minAge: 18, category: "Personal", summary: "Simple personal savings account with passbook, digital banking & ATM access." },
    { id: "SAVINGS_BSBDA", name: "No-Frills / Basic Savings (BSBDA)", rate: "2.50% p.a.", minAge: 18, category: "Personal", summary: "Zero-frills inclusive banking account designed for essential everyday banking." },
    { id: "SAVINGS_SENIOR", name: "Senior Citizen Savings Account", rate: "2.50% p.a. (+0.50% FD)", minAge: 60, category: "Personal", summary: "Tailored for citizens aged 60+ with preferential FD rates up to 7.25% p.a." },
    { id: "SAVINGS_MINOR", name: "Minor Savings Account (with Guardian)", rate: "2.50% p.a.", minAge: 0, maxAge: 17, category: "Personal", summary: "Operated under natural/legal guardian supervision until the minor turns 18." },
    { id: "CURRENT_BUSINESS", name: "Current Account (Business / Trader / Firm)", rate: "NIL", minAge: 18, category: "Business", summary: "High-volume transactional account with RTGS/NEFT, Positive Pay, OD/CC linkage & CTS cheques." },
    { id: "FIXED_DEPOSIT", name: "Fixed / Term Deposit Account (FD)", rate: "3.50% – 7.25% p.a.", minAge: 0, category: "Deposits", summary: "Flexible 1-day to 10-year fixed deposits with simple or compound interest options." },
    { id: "SARAL_TAX_FD", name: "Saral Tax Saving Fixed Deposit (5 Years)", rate: "6.50% / 7.00% p.a.", minAge: 18, category: "Deposits", summary: "5-year lock-in fixed deposit eligible for tax savings benefits under applicable IT norms." },
    { id: "RECURRING_DEPOSIT", name: "Recurring Deposit Account (RD)", rate: "Prevailing FD slab", minAge: 0, category: "Deposits", summary: "Monthly systematic savings plan to achieve structured financial goals." },
    { id: "DEMAT_BSDA", name: "Demat / BSDA Account (CDSL DP-23100)", rate: "₹0 opening / ₹0 BSDA ≤ ₹4L", minAge: 18, category: "Investments", summary: "CDSL Depository account with free buying, Easi net access & low ₹200 annual AMC." }
  ],

  privacyPolicy: {
    summary: "The Akola Janata Commercial Co-Operative Bank Ltd. is committed to protecting the confidentiality and security of personal and financial information collected via its website, mobile app, and digital banking services.",
    points: [
      "Personal information collected through forms is used strictly for account processing, KYC compliance, customer support, and service delivery.",
      "Sensitive identifiers such as Aadhaar and PAN are masked in public views and encrypted at rest using AES-256-GCM in this portal.",
      "Customer information is kept strictly confidential and is not sold or shared with unauthorized third parties.",
      "Information may be disclosed without prior written consent only where mandated by law to authorized government agencies for identity verification, prevention/detection/investigation of cyber incidents, prosecution, or legal compliance.",
      "This Privacy Policy is reviewed periodically and may be updated in line with RBI, IT Act, and DPDP compliance requirements."
    ]
  }
};
