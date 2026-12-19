import { partnersBy, partnerDisplayName } from "@/content/partners";
import { PageHero } from "@/components/sections/PageHero";
import { CourierCoverage } from "@/components/sections/network/CourierCoverage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { CtaBand } from "@/components/sections/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Courier partners · The Network", description: "Nationwide courier partners for cash-on-delivery, tracking and returns, managed by Foundora X.", path: "/network/couriers" });

const yn = (v: boolean | null | undefined) => (v === true ? "Yes" : v === false ? "No" : "—");

const steps = [
  { icon: "truck", t: "Booking", b: "Orders booked with the right courier for each city and parcel." },
  { icon: "eye", t: "Tracking", b: "Shipments tracked, delays chased, customers kept informed." },
  { icon: "chart", t: "COD reconciliation", b: "Every remittance matched to orders so no cash goes missing." },
  { icon: "pulse", t: "Returns", b: "Returns received, inspected and restocked or resolved." },
];

export default function CouriersPage() {
  const couriers = partnersBy("courier");
  return (
    <>
      <PageHero eyebrow="The Network · Couriers" title="Delivered, tracked, reconciled." highlight={[2]} body="Courier partners across Pakistan, chosen per city and product, and managed for you from booking to cash-on-delivery remittance." crumbs={[{ name: "The Network", href: "/network" }, { name: "Couriers", href: "/network/couriers" }]} />
      <section className="container-x pb-24"><CourierCoverage /></section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="Compare" title="Courier partners at a glance." body="Only confirmed details are shown; “—” means not yet confirmed." />
        <div className="mt-12 overflow-x-auto rounded-[20px] border border-[var(--line)]">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <caption className="sr-only">Courier partner comparison</caption>
            <thead className="bg-[var(--surface)]">
              <tr className="mono text-[10.5px] text-[var(--muted)]">
                {["Partner", "Coverage cities", "COD remittance", "Same-day", "Overnight", "Returns"].map((h) => <th key={h} scope="col" className="p-5 font-normal">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {couriers.map((c) => (
                <tr key={c.id} className="border-t border-[var(--line)]">
                  <th scope="row" className="p-5 font-medium">{partnerDisplayName(c)} {c.placeholder && <Badge tone="ph" className="ml-2">Placeholder</Badge>}</th>
                  <td className="p-5 text-[var(--muted)]">{c.courier?.coverage.join(", ") || "—"}</td>
                  <td className="p-5">{c.courier?.codCycle ?? "—"}</td>
                  <td className="p-5">{yn(c.courier?.sameDay)}</td>
                  <td className="p-5">{yn(c.courier?.overnight)}</td>
                  <td className="p-5">{yn(c.courier?.returns)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="How we manage couriers" title="You sell. We handle the road." />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06} className="card p-6">
              <Icon name={s.icon} className="h-6 w-6 text-[var(--accent-2)]" />
              <h3 className="mt-6 font-display text-[20px] font-semibold">{s.t}</h3>
              <p className="mt-2 text-[14px] text-[var(--muted)]">{s.b}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Delivery holding you back?" body="Let us set up packing, courier selection, tracking and COD reconciliation." primary={{ label: "Talk about fulfilment", href: "/services/fulfilment-courier" }} secondary={{ label: "Join as courier", href: "/network/join?category=courier" }} />
    </>
  );
}
