<script lang="ts">
  import * as Tabs from "$lib/components/ui/tabs";
  import {
    ArrowRight,
    ReceiptText,
    CalendarDays,
    Wallet,
    Landmark,
    HandCoins,
    Network,
    Banknote,
    RadioTower,
    BookOpen,
    Scale,
    ClipboardCheck,
    ChartColumn,
  } from "@lucide/svelte";
  import { MediaQuery } from "svelte/reactivity";

  // Identical to Tailwind's max-[801px] (width < 801px).
  const compact = new MediaQuery("(width < 801px)");
  const processes = [
    [
      "Procure to Pay",
      [
        [
          ReceiptText,
          "Supplier invoices",
          "Receive and pay utility bills and invoices from local and overseas suppliers.",
        ],
        [
          CalendarDays,
          "Lease payments",
          "Maintain lease schedules and make payments as they fall due.",
        ],
        [
          Wallet,
          "Employee expenses",
          "Settle travel claims and reimburse staff for business expenses.",
        ],
        [
          Landmark,
          "Account reconciliation",
          "Match bank transactions through direct connections or manual records and reconcile intercompany balances.",
        ],
      ],
    ],
    [
      "Order to Cash",
      [
        [
          HandCoins,
          "Collections and receivables",
          "Record institutional collections and invoice interconnection receivables.",
        ],
        [
          Network,
          "Service billing",
          "Bill for site sharing, fiber optic networks and mobile financial services.",
        ],
        [Banknote, "Commissions and costs", "Pay commissions and settle interconnection charges."],
        [RadioTower, "Roaming revenue", "Prepare invoices for inbound roaming services."],
      ],
    ],
    [
      "Record to Report",
      [
        [
          BookOpen,
          "Assets and journals",
          "Maintain fixed asset records, control provisions and post reversing journals.",
        ],
        [
          Scale,
          "Balance reconciliation",
          "Compare Hyperion Financial Management (HFM) balances with Fusion and statutory accounts.",
        ],
        [
          ClipboardCheck,
          "Period close and audit",
          "Close accounting modules and prepare supporting documents for auditors.",
        ],
        [
          ChartColumn,
          "Financial reporting",
          "Prepare financial statements, investigate variances and review controls.",
        ],
      ],
    ],
  ] as const;
</script>

<section class="wrap py-section" id="finance" aria-labelledby="finance-heading">
  <Tabs.Root
    value={processes[0][0]}
    orientation={compact.current ? "horizontal" : "vertical"}
    class="grid grid-cols-[38%_1fr] items-center gap-[8%] max-[801px]:grid-cols-1 max-[801px]:gap-4"
  >
    <div>
      <h2 id="finance-heading" class="text-heading-md font-bold tracking-tight text-balance">
        Finance &amp; accounting
      </h2>
      <p class="mt-4 mb-8 max-w-[42ch] text-lg leading-relaxed text-copy max-[801px]:mb-6">
        Explore the work our accountants handle across purchasing, billing and financial reporting.
      </p>
      <Tabs.List
        aria-label="Finance processes"
        class="w-full flex-col gap-1.5 bg-transparent p-0 max-[801px]:grid max-[801px]:grid-cols-3 max-[801px]:items-stretch"
      >
        {#each processes as [name]}
          <Tabs.Trigger
            value={name}
            class="group/process h-auto w-full rounded-xl border-0 bg-surface px-5.5 py-4 text-[1.2rem] font-semibold text-ink-secondary hover:bg-tab-hover hover:text-ink-secondary max-[801px]:px-1.25 max-[801px]:py-3 max-[801px]:text-base max-[801px]:leading-[1.2] max-[801px]:text-balance max-[801px]:whitespace-normal data-active:bg-tab-active data-active:bg-tab-active-wash data-active:text-white"
          >
            {name}
            <ArrowRight
              aria-hidden="true"
              class="ml-auto size-5 group-aria-selected/process:text-aqua max-[801px]:hidden"
            />
          </Tabs.Trigger>
        {/each}
      </Tabs.List>
    </div>
    <div
      class="grid rounded-panel bg-surface-wash px-[clamp(22px,2.4vw,36px)] py-1.5 shadow-panel max-[801px]:px-4.5"
      style:grid-template-rows={`repeat(${processes[0][1].length}, auto)`}
    >
      {#each processes as [name, tasks]}
        <!-- Share each row's intrinsic height across tabs, even as text wraps. -->
        <Tabs.Content
          value={name}
          class="grid grid-rows-subgrid [grid-area:1/1/-1/2] [&[hidden]]:invisible motion-safe:[&:not([hidden])_ul]:animate-reveal"
        >
          <ul class="grid grid-rows-subgrid divide-y divide-divider [grid-area:1/1/-1/2]">
            {#each tasks as [Icon, title, copy]}
              <li
                class="grid grid-cols-[auto_1fr] content-center gap-4 py-5 max-[801px]:gap-3.5 max-[801px]:py-4.5"
              >
                <Icon
                  aria-hidden="true"
                  size={25}
                  strokeWidth={1.65}
                  class="mt-0.5 text-brand-ink"
                />
                <div>
                  <h3 class="mb-1 text-xl leading-snug font-bold">{title}</h3>
                  <p class="text-base text-copy">{copy}</p>
                </div>
              </li>
            {/each}
          </ul>
        </Tabs.Content>
      {/each}
    </div>
  </Tabs.Root>
</section>
