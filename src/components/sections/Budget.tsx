import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { BudgetChart } from "@/components/charts/BudgetChart";
import { BUDGET_NEEDED, BUDGET_COVERED } from "@/lib/data";
import { currency } from "@/lib/utils";

export function Budget() {
  return (
    <section id="budget" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Budget Transparency"
          title="Every rupee accounted for. Nothing padded."
          description="The host university already covers the largest costs of the exchange. What's left is a small, specific, fully itemized travel gap."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <GlassCard className="h-full p-8">
              <BudgetChart />

              <div className="mt-8 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">
                    Itemized breakdown of funding needed for international travel
                  </caption>
                  <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-wide text-ink-muted">
                      <th scope="col" className="px-4 py-3 font-medium">
                        Item
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Purpose
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUDGET_NEEDED.map((item) => (
                      <tr key={item.label} className="border-b border-border last:border-0">
                        <td className="px-4 py-3 font-medium text-ink-primary">
                          {item.label}
                        </td>
                        <td className="px-4 py-3 text-ink-secondary">
                          {item.description}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-ink-primary">
                          {currency.format(item.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </Reveal>

          <div className="lg:col-span-2">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-good">
                Already Covered by SVCIT
              </p>
            </Reveal>

            <RevealGroup className="mt-5 flex flex-col gap-4">
              {BUDGET_COVERED.map((item) => (
                <RevealItem key={item.label}>
                  <GlassCard className="flex items-start gap-4 p-6">
                    <CheckCircle2
                      size={22}
                      className="mt-0.5 shrink-0 text-good"
                      aria-hidden
                    />
                    <div>
                      <p className="font-semibold text-ink-primary">{item.label}</p>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </GlassCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
