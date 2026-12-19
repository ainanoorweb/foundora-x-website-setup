import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms of Service", path: "/terms" });

export default function Page() {
  return <LegalPage slug="terms" title="Terms of Service" />;
}
