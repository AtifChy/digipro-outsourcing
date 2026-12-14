<script lang="ts">
  import * as Accordion from "$lib/components/ui/accordion";
  import {
    ChartNoAxesCombined,
    ShieldCheck,
    Users,
    Globe,
    Plus,
    Calculator,
    FileCheck,
    ContactRound,
    PackageOpen,
    Workflow,
    SearchCheck,
    CalendarDays,
    ListChecks,
    Scale,
    RotateCcwClock as History,
    FlaskConical,
    FileLock,
    GraduationCap,
    Share2,
    KeyRound,
    Laptop,
  } from "@lucide/svelte";

  import Finance from "./Finance.svelte";

  const services = [
    [
      Calculator,
      "Finance & accounting",
      "We handle supplier invoices and payments, customer billing and collections, and month-end reporting. Our team reconciles bank and intercompany accounts, tracks fixed assets and prepares financial statements.",
    ],
    [
      FileCheck,
      "Tax, audit & compliance",
      "We prepare tax and VAT reports, support internal audits and help test financial reporting controls under SOX and ICFR.",
    ],
    [
      ContactRound,
      "Payroll & staffing",
      "We run payroll and provide staff for HR, contact centers, accounting, tax, audit, sourcing and international trade operations.",
    ],
    [
      PackageOpen,
      "Sourcing & trade operations",
      "We support sourcing teams with procurement, vendor invoice processing and day-to-day import and export operations.",
    ],
    [
      Workflow,
      "IT & process automation",
      "We manage IT operations, maintain systems and run service desks. Our automation work combines AI, business intelligence and robotic process automation.",
    ],
    [
      SearchCheck,
      "Process reviews",
      "We build an inventory of finance and depot workflows, distinguish operational tasks from controls and identify where simplification or automation can lower costs.",
    ],
  ] as const;
  const policies = [
    {
      title: "Process governance",
      summary: "How we review service quality and manage financial controls.",
      details: [
        [
          CalendarDays,
          "Service reviews",
          "We hold regular team meetings and monthly service delivery meetings to review performance and agree on follow-up actions.",
        ],
        [
          ListChecks,
          "Quality control",
          "We track quality control (QC) metrics and use root cause analysis (RCA) to identify why issues occur.",
        ],
        [
          Scale,
          "Financial controls",
          "We separate responsibilities through segregation of duties (SOD) and test internal control over financial reporting (ICFR).",
        ],
        [
          History,
          "Business continuity",
          "Our business continuity plan (BCP) guides the response to disruptions. A team skills matrix helps us identify who can cover each task.",
        ],
        [
          FlaskConical,
          "Research and development",
          "Our research and development (R&D) work explores ways to simplify and automate recurring tasks.",
        ],
      ],
    },
    {
      title: "Data security & compliance",
      summary: "How we protect client data, credentials and devices.",
      details: [
        [
          FileLock,
          "Conduct and confidentiality",
          "Every employee signs a non-disclosure agreement and follows DigiPro’s and the client’s codes of conduct, workplace rules and standards of professional behavior.",
        ],
        [
          GraduationCap,
          "Policies and training",
          "Our policies cover privacy, data protection, information security and laptop use. All employees attend quarterly workshops on the code of conduct, compliance and corporate governance.",
        ],
        [
          Share2,
          "Data copying and sharing",
          "Employees need authorization to copy or share data. AI-based controls monitor and restrict unauthorized activity.",
        ],
        [
          KeyRound,
          "Credentials and devices",
          "Employees must never share passwords, credentials or assigned laptops with anyone. Personal and external USB drives are prohibited on office laptops.",
        ],
        [
          Laptop,
          "Client separation",
          "Employees may use a client’s assigned laptop only for that client’s work. Personal activities and work for other clients are prohibited. DigiPro monitors compliance with these restrictions.",
        ],
      ],
    },
  ] as const;
  const benefits = [
    [
      ChartNoAxesCombined,
      "Flexible staffing",
      "Adjust team capacity as workloads change, from routine transactions to reporting deadlines.",
    ],
    [
      ShieldCheck,
      "Data protection",
      "AI-based controls restrict unauthorized copying and sharing. Staff sign confidentiality agreements and attend quarterly compliance workshops.",
    ],
    [
      Users,
      "Service continuity",
      "Trained backup staff follow documented procedures to keep work moving when a team member is away.",
    ],
    [
      Globe,
      "International experience",
      "Our Bangladesh teams bring experience in North American financial services to local and overseas operations.",
    ],
  ] as const;
</script>

<section id="services" class="bg-surface py-section">
  <div class="wrap grid grid-cols-[40%_1fr] gap-[8%] max-[760px]:grid-cols-1 max-[760px]:gap-6">
    <div>
      <h2 class="text-heading font-bold tracking-tight">Our services</h2>
      <img
        class="mt-9 aspect-[1.3] w-full rounded-panel object-cover max-[760px]:hidden"
        src="/office.webp"
        loading="lazy"
        alt=""
      />
    </div>
    <Accordion.Root
      type="single"
      value={services[0][1]}
      class="bg-card shadow-panel **:data-accordion-header:grow"
    >
      {#each services as [Icon, title, copy]}
        <Accordion.Item value={title} class="flex grow flex-col not-last:border-b">
          <Accordion.Trigger
            class="items-center gap-3 py-5 text-lg font-semibold hover:text-brand-ink hover:no-underline **:data-[slot=accordion-trigger-icon]:size-[19px] **:data-[slot=accordion-trigger-icon]:text-brand-ink sm:px-6 sm:text-xl"
          >
            <Icon aria-hidden="true" size={22} strokeWidth={1.7} class="shrink-0 text-brand-ink" />
            <span class="flex-1">{title}</span>
          </Accordion.Trigger>
          <Accordion.Content class="pb-6 text-base leading-relaxed text-copy sm:pr-2 sm:pl-10.5">
            {copy}
          </Accordion.Content>
        </Accordion.Item>
      {/each}
    </Accordion.Root>
  </div>
</section>
<Finance />
<section id="why" class="bg-midnight bg-deep-wash py-section text-white">
  <div class="wrap">
    <h2 class="text-heading font-bold tracking-tight">Why DigiPro?</h2>
    <div
      class="mt-14 grid grid-cols-4 gap-[clamp(24px,3vw,54px)] max-[980px]:grid-cols-2 max-[540px]:grid-cols-1 max-[540px]:gap-9"
    >
      {#each benefits as [Icon, title, copy]}
        <article>
          <Icon size={36} strokeWidth={1.5} class="text-aqua" />
          <h3 class="mt-6 mb-3 text-xl font-bold">{title}</h3>
          <p class="leading-relaxed text-slate-100">{copy}</p>
        </article>
      {/each}
    </div>
    <div class="mt-[clamp(36px,4vw,64px)] [--inset:clamp(20px,2.3vw,34px)]">
      <Accordion.Root
        type="multiple"
        class="grid items-start gap-4 overflow-visible rounded-none border-0 md:grid-cols-2"
      >
        {#each policies as policy}
          <Accordion.Item
            value={policy.title}
            class="overflow-hidden rounded-2xl bg-panel shadow-panel ring-1 ring-white/15 data-open:bg-panel"
          >
            <Accordion.Trigger
              class="items-center gap-4 rounded-2xl border-0 p-(--inset) hover:no-underline focus-visible:outline-aqua **:data-[slot=accordion-trigger-icon]:hidden"
            >
              <span>
                <strong class="block text-title">
                  {policy.title}
                </strong>
                <span class="mt-2 block text-base font-normal text-pretty text-slate-100">
                  {policy.summary}
                </span>
              </span>
              <span
                class="grid size-10 shrink-0 place-items-center rounded-full bg-panel-raised text-panel-ink transition duration-200 group-hover/accordion-trigger:bg-aqua group-hover/accordion-trigger:text-midnight group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:bg-aqua group-aria-expanded/accordion-trigger:text-midnight"
              >
                <Plus size={20} />
              </span>
            </Accordion.Trigger>
            <Accordion.Content class="px-[calc(var(--inset)-1rem)] pb-0">
              {#each policy.details as [Icon, heading, description]}
                <div class="border-t border-white/20 py-5 text-base">
                  <h4 class="mb-1.5 flex items-center gap-2.5 font-semibold text-sky-200">
                    <Icon
                      aria-hidden="true"
                      size={19}
                      strokeWidth={1.7}
                      class="shrink-0"
                    />{heading}
                  </h4>
                  <p class="leading-relaxed text-slate-100">{description}</p>
                </div>
              {/each}
            </Accordion.Content>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </div>
  </div>
</section>
