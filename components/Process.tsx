const steps = [
  { title: "Discovery", text: "We understand your business, objectives, challenges and project requirements." },
  { title: "Strategy and Planning", text: "We develop a project strategy, establish the scope and prepare a quotation." },
  { title: "Design", text: "We create the visual experience and structure of your digital solution." },
  { title: "Development", text: "We transform the approved design into a working digital product." },
  { title: "Launch and Support", text: "We test, deploy and hand over the completed project, with agreed post-launch support." },
];

export default function Process() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-16">
      <h2 className="max-w-[20ch] text-[clamp(28px,4vw,42px)] font-bold">How every project works.</h2>
      <ol className="relative mt-12 grid gap-5 md:grid-cols-5">
        <div aria-hidden="true" className="absolute left-[20px] top-5 hidden h-px w-[calc(100%-40px)] bg-line md:block" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:block">
            <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand2/50 bg-navy font-display font-semibold text-brand2">{i + 1}</span>
            <div className="md:mt-5">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
