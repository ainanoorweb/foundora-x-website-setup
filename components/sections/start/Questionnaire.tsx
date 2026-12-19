"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { questions, scoreNiches, recommendPackage, type Answers } from "@/content/questionnaire";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { setStore } from "@/lib/store";
import { submitLead } from "@/lib/submit";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Field";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { CHAPTERS } from "@/components/sections/home/Chapters";
import { cn } from "@/lib/utils";

const KEY = "fx-start-v1";

function JourneyProgress({ step, total }: { step: number; total: number }) {
  const pct = step / total;
  return (
    <div className="w-full" aria-hidden>
      <div className="relative h-px bg-[var(--line-strong)]">
        <motion.div className="absolute inset-y-0 left-0 bg-[var(--accent-2)]" animate={{ width: `${pct * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
        {CHAPTERS.map((c, i) => {
          const at = i / (CHAPTERS.length - 1);
          const on = pct >= at - 0.001;
          return (
            <span key={c} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${at * 100}%` }}>
              <span className={cn("block h-2.5 w-2.5 rounded-full border transition-colors duration-500", on ? "border-[var(--accent-2)] bg-[var(--accent-2)]" : "border-[var(--line-strong)] bg-[var(--bg)]")} />
              <span className={cn("mono absolute left-1/2 top-4 hidden -translate-x-1/2 whitespace-nowrap text-[9.5px] md:block", on ? "text-[var(--text)]" : "text-[var(--muted)]")}>{c}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function Questionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<{ method: string; value: string }>({ method: "whatsapp", value: "" });
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [sent, setSent] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [sendError, setSendError] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const done = step >= total;

  // Restore progress.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAnswers(saved.answers ?? {});
        setContact(saved.contact ?? { method: "whatsapp", value: "" });
        setStep(Math.min(saved.step ?? 0, total));
      }
    } catch {}
    setLoaded(true);
  }, [total]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEY, JSON.stringify({ step, answers, contact }));
    heading.current?.focus({ preventScroll: true });
  }, [step, answers, contact, loaded]);

  const q = questions[step];

  const react = () => setStore({ hue: (Object.keys(answers).length % 7) / 7, pulse: 1 });

  const setAnswer = (id: string, v: string | string[]) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    setError(null);
    react();
  };

  function next() {
    if (!q) return;
    const a = answers[q.id];
    if (q.type === "contact") {
      const v = contact.value.trim();
      if (contact.method === "email" ? !/^\S+@\S+\.\S+$/.test(v) : v.replace(/\D/g, "").length < 10) {
        setError(contact.method === "email" ? "Please enter a valid email" : "Please enter a valid phone / WhatsApp number");
        return;
      }
    } else if (q.required && (!a || (Array.isArray(a) ? a.length === 0 : !String(a).trim()))) {
      setError(q.type === "text" ? "Please fill this in" : "Please choose an option");
      return;
    }
    setError(null);
    setStep((s) => s + 1);
    react();
  }
  const back = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };
  const restart = () => {
    localStorage.removeItem(KEY);
    setAnswers({});
    setContact({ method: "whatsapp", value: "" });
    setStep(0);
    setSent("idle");
  };

  const niches = done ? scoreNiches(answers) : [];
  const pkg = done ? packages.find((p) => p.id === recommendPackage(answers)) : undefined;
  const labelFor = (id: string, v: string | string[] | undefined) => {
    const qq = questions.find((x) => x.id === id);
    if (!qq || v === undefined) return "—";
    if (qq.type === "single" || qq.type === "multi") {
      const vals = Array.isArray(v) ? v : [v];
      return vals.map((x) => qq.options.find((o) => o.value === x)?.label ?? x).join(", ");
    }
    return String(v);
  };

  async function book() {
    setSent("sending");
    const res = await submitLead({
      type: "start",
      name: String(answers.name ?? "Founder"),
      email: contact.method === "email" ? contact.value : "",
      phone: contact.method !== "email" ? contact.value : "",
      data: {
        preferred: contact.method,
        answers: Object.fromEntries(questions.filter((x) => x.type !== "contact").map((x) => [x.id, labelFor(x.id, answers[x.id])])),
        suggestedNiches: niches.map((n) => n.niche),
        recommendedPackage: pkg?.name,
      },
    });
    if (res.ok) setSent("ok");
    else {
      setSent("error");
      setSendError(res.error ?? "Something went wrong.");
    }
  }

  if (!loaded) return <div className="min-h-[70vh]" />;

  return (
    <div className="flex min-h-[calc(100svh-8rem)] flex-col">
      <div className="mb-14 px-2 pb-6 md:mb-20">
        <JourneyProgress step={Math.min(step, total)} total={total} />
      </div>

      <AnimatePresence mode="wait">
        {!done && q ? (
          <motion.form
            key={q.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            noValidate
            className="flex flex-1 flex-col"
          >
            <p className="mono mb-5 text-[var(--muted)]">Question {step + 1} / {total}</p>
            <h2 ref={heading} tabIndex={-1} id="q-title" className="type-2 max-w-3xl text-balance outline-none">{q.title}</h2>
            {q.help && <p className="mt-4 text-[var(--muted)]">{q.help}</p>}

            <div className="mt-10 max-w-3xl">
              {q.type === "text" && (
                <Input
                  autoFocus
                  aria-labelledby="q-title"
                  placeholder={q.placeholder}
                  value={String(answers[q.id] ?? "")}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  aria-invalid={!!error}
                  aria-describedby={error ? "q-err" : undefined}
                  className="min-h-16 text-[22px]"
                />
              )}
              {(q.type === "single" || q.type === "multi") && (
                <div role={q.type === "single" ? "radiogroup" : "group"} aria-labelledby="q-title" className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((o, i) => {
                    const cur = answers[q.id];
                    const on = Array.isArray(cur) ? cur.includes(o.value) : cur === o.value;
                    return (
                      <button
                        key={o.value}
                        type="button"
                        role={q.type === "single" ? "radio" : "checkbox"}
                        aria-checked={on}
                        onClick={() => {
                          if (q.type === "single") setAnswer(q.id, o.value);
                          else {
                            const arr = Array.isArray(cur) ? cur : [];
                            setAnswer(q.id, on ? arr.filter((x) => x !== o.value) : [...arr, o.value]);
                          }
                        }}
                        className={cn(
                          "card flex min-h-16 items-center gap-4 px-5 text-left text-[17px] transition-colors",
                          on ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_14%,var(--surface))]" : "hover:border-[var(--line-strong)]",
                        )}
                      >
                        <span className={cn("mono flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-[11px]", on ? "border-[var(--accent)] bg-[var(--accent-strong)] text-white" : "border-[var(--line-strong)] text-[var(--muted)]")}>
                          {on ? <Icon name="check" className="h-4 w-4" /> : String.fromCharCode(65 + i)}
                        </span>
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              )}
              {q.type === "contact" && (
                <div className="space-y-4">
                  <div role="radiogroup" aria-label="Preferred contact method" className="flex flex-wrap gap-2">
                    {(["whatsapp", "call", "email"] as const).map((m) => (
                      <button key={m} type="button" role="radio" aria-checked={contact.method === m} onClick={() => setContact((c) => ({ ...c, method: m }))} className={cn("card flex min-h-14 items-center gap-3 px-5", contact.method === m && "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_14%,var(--surface))]")}>
                        <Icon name={m === "call" ? "phone" : m === "email" ? "mail" : "whatsapp"} />
                        {m === "whatsapp" ? "WhatsApp" : m === "call" ? "Call" : "Email"}
                      </button>
                    ))}
                  </div>
                  <Input
                    aria-label={contact.method === "email" ? "Email address" : "Phone number"}
                    type={contact.method === "email" ? "email" : "tel"}
                    autoComplete={contact.method === "email" ? "email" : "tel"}
                    placeholder={contact.method === "email" ? "you@email.com" : "+92 3xx xxxxxxx"}
                    value={contact.value}
                    onChange={(e) => setContact((c) => ({ ...c, value: e.target.value }))}
                    aria-invalid={!!error}
                    aria-describedby={error ? "q-err" : undefined}
                    className="min-h-16 text-[20px]"
                  />
                </div>
              )}
              {error && <p id="q-err" role="alert" className="mt-4 text-[var(--danger)]">{error}</p>}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 pt-14">
              <Button type="button" variant="secondary" onClick={back} disabled={step === 0}>Back</Button>
              <p className="mono hidden text-[10.5px] text-[var(--muted)] sm:block">Press Enter ↵ to continue · progress is saved</p>
              <Button type="submit" icon="arrow">{step === total - 1 ? "See my results" : "Continue"}</Button>
            </div>
          </motion.form>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} id="print-summary">
            {sent === "ok" ? (
              <SuccessCheck title="Your discovery call request is in." body={site.replyPromise}>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button variant="secondary" onClick={() => window.print()} icon="download">Download my summary</Button>
                  <Link href="/" className="inline-flex min-h-12 items-center rounded-full px-5 text-[var(--muted)] hover:text-[var(--text)]">Back to the journey</Link>
                </div>
              </SuccessCheck>
            ) : (
              <>
                <p className="mono text-[var(--muted)]">Your starting point</p>
                <h2 ref={heading} tabIndex={-1} className="type-1 mt-4 max-w-4xl outline-none">
                  {answers.name ? `${String(answers.name).split(" ")[0]}, here's where your journey could start.` : "Here's where your journey could start."}
                </h2>
                <div className="mt-12 grid gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    {niches.map((n, i) => (
                      <div key={n.niche} className="card p-6">
                        <p className="mono text-[var(--accent-2)]">Suggestion {i + 1}</p>
                        <p className="type-3 mt-2">{n.niche}</p>
                        <p className="mt-2 text-[var(--muted)]">{n.why}</p>
                      </div>
                    ))}
                    <p className="text-[14px] text-[var(--muted)]">These suggestions are a starting point; we finalise them with you on a discovery call. They come from simple, transparent rules based on your answers, not AI.</p>
                  </div>
                  <div className="space-y-4 lg:col-span-5">
                    {pkg && (
                      <div className="card border-[var(--accent)] p-6">
                        <p className="mono text-[var(--muted)]">Recommended package</p>
                        <p className="type-3 mt-2">{pkg.name}</p>
                        <p className="mt-2 text-[var(--muted)]">{pkg.forWho}</p>
                      </div>
                    )}
                    <div className="card p-6">
                      <p className="mono mb-4 text-[var(--muted)]">Your answers</p>
                      <dl className="space-y-2 text-[14px]">
                        {questions.filter((x) => x.type !== "contact").map((x) => (
                          <div key={x.id} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2">
                            <dt className="text-[var(--muted)]">{x.title.replace(/\?$/, "")}</dt>
                            <dd className="text-right">{labelFor(x.id, answers[x.id])}</dd>
                          </div>
                        ))}
                        <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Contact</dt><dd className="text-right">{contact.method}: {contact.value}</dd></div>
                      </dl>
                    </div>
                  </div>
                </div>
                {sent === "error" && <p role="alert" className="mt-6 text-[var(--danger)]">{sendError}</p>}
                <div className="mt-10 flex flex-wrap gap-3 print:hidden">
                  <Button size="lg" onClick={book} disabled={sent === "sending"} icon="arrow">{sent === "sending" ? "Sending…" : "Book my discovery call"}</Button>
                  <Button size="lg" variant="secondary" onClick={() => window.print()} icon="download">Download my summary</Button>
                  <Button size="lg" variant="ghost" onClick={back} className="px-4">Edit answers</Button>
                  <Button size="lg" variant="ghost" onClick={restart} className="px-4">Start over</Button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
