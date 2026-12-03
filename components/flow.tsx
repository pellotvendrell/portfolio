export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-3">
      {steps.map((step, index) => (
        <li key={`${step}-${index}`} className="flex items-center gap-3">
          <span className="border border-bone/20 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-bone">
            {step}
          </span>
          {index < steps.length - 1 ? (
            <span aria-hidden className="text-signal">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
