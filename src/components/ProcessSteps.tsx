import { process as defaultSteps } from "@/content/services";

type Step = { step: string; time: string; text: string };

export function ProcessSteps({ steps = defaultSteps }: { steps?: Step[] }) {
  return (
    <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.step} className="flex flex-col rounded-3xl bg-surface p-6 md:p-7">
          <span className="font-display text-7xl leading-none font-semibold text-accent-text">{i + 1}</span>
          <h3 className="mt-10 text-xl md:mt-16">{s.step}</h3>
          <p className="mt-2 text-xs font-semibold text-muted uppercase">{s.time}</p>
          <p className="mt-4 leading-snug text-ink-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
