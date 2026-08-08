import { ApplicationForm, ApplicationPromises } from "./ApplicationForm";
import { Reveal } from "./Reveal";

export function ApplicationSection() {
  return (
    <section id="apply" className="bg-navy-900 py-20 md:py-28">
      <div className="container-xl grid lg:grid-cols-2 gap-14 items-start">
        <Reveal>
          <p className="text-teal-400 font-mono text-sm tracking-widest uppercase">Apply now</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-white max-w-md">
            Get a free, no-obligation quote in minutes.
          </h2>
          <p className="mt-4 text-navy-200 max-w-md leading-relaxed">
            Tell us a bit about your business and the invoice you'd like to factor. A funding specialist will
            follow up with real terms — not a generic rate sheet.
          </p>
          <ApplicationPromises />
        </Reveal>

        <Reveal>
          <ApplicationForm />
        </Reveal>
      </div>
    </section>
  );
}
