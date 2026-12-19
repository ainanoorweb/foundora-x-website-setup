import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", path: "/privacy" });

export default function Page() {
  return <LegalPage slug="privacy" title="Privacy Policy" />;
}
