import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Refund Policy", path: "/refund-policy" });

export default function Page() {
  return <LegalPage slug="refund-policy" title="Refund Policy" />;
}
