const sections = [
  { title: 'Snapshot', copy: 'Your targets, your one-line positioning, and the three things that matter most.' },
  { title: 'Where you stand', copy: 'Your marks against target averages, your activities ranked, strengths and gaps.' },
  { title: 'Goal and positioning', copy: 'Your reach / match / safe list and what your application should make readers remember.' },
  { title: 'Habits', copy: 'The two or three habits to fix first, with a system to track each one.' },
  { title: 'Academic plan', copy: 'Course selection, prerequisite check and grade targets.' },
  { title: 'The big moves', copy: 'Step-by-step playbooks for research, an internship, a passion project or competitions.' },
  { title: 'Extracurricular edits', copy: 'What to keep, deepen or cut, and how to turn involvement into leadership.' },
  { title: 'Scholarship plan', copy: 'A shortlist matched to you, what each one values, and what to build now.' },
  { title: 'Your week', copy: 'An actual weekly schedule, for the school year and for the summer.' },
  { title: 'Timeline', copy: 'Month by month, with OUAC, scholarship and summer program deadlines.' },
  { title: 'Next 30 days', copy: 'A dated checklist of specific tasks. The page you will use most.' },
];

export const Roadmap = () => {
  return (
    <section id="roadmap" className="relative overflow-hidden border-t border-primary/10 bg-section py-20 md:py-28">
      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <span className="section-eyebrow">What You Get</span>
          <h2 className="section-heading mt-5">
            What&apos;s in your <span className="text-primary">Apex Roadmap</span>
          </h2>
          <p className="section-sub mx-auto mt-5 max-w-2xl">
            Every package includes a written, personalized plan for the rest of high school and beyond, tailored to
            where you are now. It lays out what to focus on next and how to move forward, in order, and is delivered
            within 3 business days of your session.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div data-reveal="left">
            <ol className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {sections.map((section, index) => (
                <li key={section.title} className="flex gap-3">
                  <span className="mt-0.5 w-6 shrink-0 text-xs font-bold tabular-nums text-primary">
                    {String(index).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{section.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{section.copy}</p>
                  </div>
                </li>
              ))}
            </ol>

            <blockquote className="mt-10 border-l-2 border-primary/60 pl-5 text-base italic text-foreground/85">
              Every action item has to pass one test: could you do it tomorrow without needing to ask us a question?
            </blockquote>
          </div>

        </div>

      </div>
    </section>
  );
};
