import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { NetworkExplorer } from "@/components/sections/NetworkExplorer";
import { partners } from "@/content/partners";

export function NetworkPreview() {
  const anyPlaceholder = partners.some((p) => p.placeholder);
  return (
    <section className="container-x section-y">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="The Network"
            title="Our edge is who we know."
            body="A curated, pre-vetted community of manufacturers, suppliers, packaging vendors and courier companies across Pakistan, organised by niche and connected to our in-house digital team."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/network">Explore the Network</ButtonLink>
            <ButtonLink href="/network/join" variant="secondary">Join as a partner</ButtonLink>
          </div>
          {anyPlaceholder && <p className="mono mt-6 text-[10px] text-[var(--gold)]">Nodes shown are placeholder entries until partners are added.</p>}
        </div>
        <div className="lg:col-span-7">
          <NetworkExplorer className="mx-auto max-w-[640px]" />
        </div>
      </div>
    </section>
  );
}
