import GlassCard from "./ui/GlassCard";

const values = ["Innovation", "Integrity", "Excellence", "Reliability", "Customer success"];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1160px] scroll-mt-20 px-6 py-16">
      <h2 className="max-w-[22ch] text-[clamp(28px,4vw,42px)] font-bold">Innovation with purpose. Technology with impact.</h2>
      <div className="mt-6 grid max-w-[70ch] gap-4 text-muted">
        <p>Ultimate Technologies is an independent digital technology company dedicated to helping businesses unlock their potential through innovative digital solutions.</p>
        <p>We believe that every business deserves access to technology that makes operations easier, improves customer experiences and creates opportunities for sustainable growth.</p>
        <p>Our approach combines creativity, technical development and business understanding to transform ideas into meaningful digital solutions.</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <GlassCard><h3 className="mb-2 text-lg font-semibold">Our Mission</h3><p className="text-muted">To empower businesses through innovative, accessible and effective technology solutions.</p></GlassCard>
        <GlassCard><h3 className="mb-2 text-lg font-semibold">Our Vision</h3><p className="text-muted">To become a trusted technology partner recognised for delivering impactful digital solutions locally and internationally.</p></GlassCard>
        <GlassCard><h3 className="mb-2 text-lg font-semibold">Our Values</h3><ul className="grid gap-1.5 text-muted">{values.map((v) => <li key={v}>{v}</li>)}</ul></GlassCard>
      </div>
    </section>
  );
}
