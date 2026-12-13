export const company = {
  name: "DigiPro Outsourcing Limited",
  teamSize: "50+",
  specializations: [
    "Finance and accounting",
    "Regulatory reporting for tax and VAT",
    "SOX and internal control over financial reporting (ICFR) testing support",
    "Robotic process mining and automation",
  ],
  qualifications: [
    { count: 2, label: "Fellow Chartered Accountants" },
    { count: 1, label: "ACCA member" },
    { count: 1, label: "CISA-certified professional" },
    { count: 1, label: "AFA/MIPA-qualified professional" },
    { count: 10, label: "Part-qualified chartered accountants" },
    { count: 35, label: "BBA and MBA graduates" },
  ],
  services: [
    {
      title: "Professional Services",
      icon: "report" as const,
      areas: [
        "Finance and accounting",
        "Tax",
        "Internal audit",
        "Payroll",
        "Sourcing",
        "Import and export operations",
      ],
    },
    {
      title: "Manpower Supply",
      icon: "people" as const,
      areas: [
        "Finance and accounting",
        "Tax",
        "Internal audit",
        "Payroll",
        "Sourcing",
        "Contact center",
        "Human resources",
        "Import and export operations",
      ],
    },
    {
      title: "Information Technology",
      icon: "monitor" as const,
      areas: [
        "Automation using AI and business intelligence",
        "Maintenance",
        "IT operations",
        "IT service desk",
      ],
    },
    {
      title: "Efficiency & Effectiveness Review",
      icon: "layers" as const,
      scope: "For finance, accounting, and depot processes",
      areas: [
        "Build a structured inventory of processes",
        "Identify opportunities to reduce costs",
        "Identify operational and control work",
        "Simplify and automate processes",
      ],
    },
  ],
  financeProcesses: [
    {
      title: "Procure to Pay",
      icon: "receipt" as const,
      tasks: [
        "Process local and foreign vendor invoices from receipt to payment.",
        "Handle utility bills and manage lease schedules and payments.",
        "Settle employee travel and expenses.",
        "Perform host-to-host and manual bank reconciliations, plus intercompany reconciliations.",
      ],
    },
    {
      title: "Order to Cash",
      icon: "arrows" as const,
      tasks: [
        "Record institutional collections and invoice interconnection receivables.",
        "Invoice non-mobile revenue, including site sharing, fiber optic network (FON) services, and mobile financial services (MFS).",
        "Handle commission payments and interconnection costs.",
        "Invoice inbound roaming.",
      ],
    },
    {
      title: "Record to Report",
      icon: "report" as const,
      tasks: [
        "Manage fixed-asset records, provision controls, and reversal journals.",
        "Reconcile HFM with Oracle Fusion and statutory records.",
        "Support module close and prepare audit deliverables.",
        "Prepare financial statements, analyze variances, and support financial controls.",
      ],
    },
  ],
  advantages: [
    {
      icon: "arrows" as const,
      title: "Efficiency and cost-effectiveness",
      description:
        "Tailor service delivery to your processes and scale staffing as workloads change to help manage costs.",
    },
    {
      icon: "shield" as const,
      title: "Data security and compliance",
      description:
        "Apply controls for data sharing, device use, and credentials, with quarterly compliance and corporate governance workshops.",
    },
    {
      icon: "globe" as const,
      title: "Global reach, local expertise",
      description:
        "Access cost-effective support from a Bangladesh-based team with experience in North America-focused financial services.",
    },
    {
      icon: "layers" as const,
      title: "Consistent quality and continuity",
      description:
        "Use structured processes and trained backup staff to maintain consistent service delivery.",
    },
  ],
  platforms: [
    { name: "Oracle", mark: "oracle", width: 225, height: 127 },
    { name: "ReadSoft Online", mark: "readsoft", width: 201, height: 204 },
    { name: "Coupa", mark: "coupa", width: 225, height: 125 },
    { name: "UiPath", mark: "uipath", width: 225, height: 225 },
    { name: "Workday", mark: "workday", width: 225, height: 90 },
    { name: "QuickBooks", mark: "quickbooks", width: 225, height: 58 },
    { name: "Xero", mark: "xero", width: 225, height: 116 },
    { name: "Sage", mark: "sage", width: 225, height: 127 },
  ],
  governance: [
    "Segregation of duties (SOD)",
    "Internal control over financial reporting (ICFR)",
    "Root cause analysis (RCA)",
    "Regular team meetings",
    "Business continuity planning (BCP)",
    "Monthly service delivery meetings",
    "Quality control metrics",
    "Research and development (R&D)",
    "Skills matrix",
  ],
  securityPractices: [
    "Employees follow DigiPro and client codes of conduct and workplace conduct policies. Each employee signs a non-disclosure agreement and attends quarterly code-of-conduct and compliance workshops.",
    "DigiPro applies privacy, information security, and device-use policies. Its profile describes AI-based controls that monitor and restrict data copying or sharing without authorization.",
    "Employees keep passwords and credentials private, use only their assigned work device, and keep personal or external USB drives off company laptops.",
    "Employees keep personal activity and work for other clients off an assigned client laptop.",
  ],
  leaders: [
    {
      name: "Mohammad Saif Uddin",
      role: "Chairman",
      credentials: [
        "Qualified Chartered Accountant (England and Wales, ICAB)",
        "Certified Information System Auditor",
      ],
      formerRoles: "Former Director, KPMG Bangladesh",
      specialty: "Bangladesh tax and VAT expert",
      portrait: { file: "saif-uddin", width: 322, height: 382, looseCrop: true },
      description: "More than 25 years of experience across KPMG in Bangladesh and Malaysia.",
      experience: [
        "Led audit, tax, and advisory at KPMG’s Chattogram office for more than eight years.",
        "Managed outsourced back-office operations for several foreign subsidiaries.",
        "Worked across audit, direct and indirect tax, transaction services, valuation, process development, and information systems audit.",
        "Past clients include BATBC, Unilever, James Finlay, KAFCO, and Youngone Group.",
      ],
      qualifications: [
        "Qualified Chartered Accountant (England and Wales, ICAB)",
        "Certified Information System Auditor",
        "Ex Director KPMG Bangladesh",
        "Fellow Chartered Accountant (FCA), Institute of Chartered Accountants of Bangladesh",
        "Associate Chartered Accountant (ACA), England and Wales",
        "Certified Information Systems Auditor (CISA), USA",
      ],
    },
    {
      name: "Md. Soebul Islam",
      role: "Managing Director",
      credentials: ["MBA (CU), CA (Inter), AFA"],
      formerRoles: "Formerly with Accenture, Telenor (Grameenphone), and KPMG",
      specialty: "BPO leadership",
      portrait: { file: "soebul-islam", width: 290, height: 297 },
      description:
        "Has 25 years of experience across telecom, outsourcing, multinational companies, and consulting in healthcare and financial services, including 20 years with Grameenphone and Telenor business units.",
      experience: [
        "Led outsourcing work in Bangladesh and internationally, with expertise in finance and accounting operations, transformation, change management, project management, and process simplification.",
        "Worked as a Transition and Operations Associate Manager at Accenture on assignments involving Grameenphone and Telenor’s businesses in Serbia and Montenegro.",
        "Other assignments included work with Unilever, Youngone Group, and Asian Development Bank consultancies.",
      ],
      qualifications: [
        "MBA in Accounting, University of Chittagong",
        "Chartered Accountancy (Intermediate), KPMG Bangladesh",
        "Associate Financial Accountant (AFA), UK",
        "Leadership and functional training at London Business School and Telenor headquarters in Oslo",
      ],
    },
  ],
  offices: [
    {
      city: "Dhaka",
      address:
        "Haveily Complex, KA-6, Level 6C (2nd elevator), Bashundhara Road, Jagannathpur, Dhaka 1229, Bangladesh",
    },
    {
      city: "Chattogram",
      address:
        "Delowar Bhaban, 3rd Floor, 104 Agrabad Commercial Area, Chattogram 4100, Bangladesh",
    },
  ],
  contacts: {
    // email: ["aibiQc.vision2026@gmail.com", "uddin010126@gmail.com"],
    email: ["contact@digipro-outsourcing.com"],
    phone: ["+880 13 1150 6306", "+880 18 1938 0455"],
  },
};
