import { Questionnaire } from "@/components/sections/start/Questionnaire";
import { CoreMode } from "@/components/three/CoreMode";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Start your brand", description: "Answer a few questions about your interests, budget and goals. Get niche suggestions and a recommended starting package.", path: "/start" });

export default function StartPage() {
  return (
    <>
      <CoreMode mode="start" />
      <h1 className="sr-only">Start your brand: questionnaire</h1>
      <section className="container-x pb-20 pt-32 md:pt-40">
        <div className="md:max-w-[58%]">
          <Questionnaire />
        </div>
      </section>
    </>
  );
}
