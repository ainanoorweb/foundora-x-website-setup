import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { JoinFromQuery } from "./JoinFromQuery";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMeta({ title: "Join the Network", description: "Apply to join the Foundora X Network as a manufacturer, supplier, packaging vendor or courier partner.", path: "/network/join" });

export default function JoinPage() {
  return (
    <>
      <PageHero eyebrow="The Network · Join" title="Join the Network." body="Five short steps. We review every application, visit in person and check samples before anyone joins." crumbs={[{ name: "The Network", href: "/network" }, { name: "Join", href: "/network/join" }]} />
      <section className="container-x pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            {site.partnerBenefits.map((b) => (
              <div key={b.title} className="card flex gap-4 p-5">
                <Icon name="check" className="mt-1 text-[var(--accent-2)]" />
                <div><p className="font-medium">{b.title}</p><p className="mt-1 text-[14px] text-[var(--muted)]">{b.body}</p></div>
              </div>
            ))}
          </aside>
          <div className="card p-6 md:p-10 lg:col-span-8">
            <Suspense fallback={null}><JoinFromQuery /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
