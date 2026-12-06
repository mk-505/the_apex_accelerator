import { ArrowLeft, ArrowRight, BookOpen, Clock3, ExternalLink, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { articles } from '@/content/articles';

const SITE = 'https://apexaccelerator.ca';

const ArticlePage = () => {
  const { slug } = useParams();
  const article = articles.find((entry) => entry.slug === slug);

  if (!article) {
    return (
      <main className="container mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
        <p className="section-eyebrow">Apex Accelerator Guides</p>
        <h1 className="mt-4 text-4xl font-bold text-foreground">This guide could not be found.</h1>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Visit Apex Accelerator
        </Link>
      </main>
    );
  }

  const articleIndex = articles.findIndex((entry) => entry.slug === article.slug);
  const related = [1, 2, 3].map((offset) => articles[(articleIndex + offset) % articles.length]);
  const articleUrl = `${SITE}/articles/${article.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        articleSection: article.category,
        datePublished: `${article.publishedAt}T09:00:00-05:00`,
        dateModified: `${article.publishedAt}T09:00:00-05:00`,
        mainEntityOfPage: articleUrl,
        author: { '@type': 'Organization', name: 'The Apex Accelerator', url: SITE },
        publisher: { '@type': 'Organization', name: 'The Apex Accelerator', url: SITE },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: article.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-section-border bg-section-card/70">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-sm font-bold tracking-wide text-foreground hover:text-primary">
            THE APEX ACCELERATOR
          </a>
          <a href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" /> Main site
          </a>
        </div>
      </header>

      <main>
        <article className="container mx-auto max-w-4xl px-6 pb-16 pt-12 md:pb-24 md:pt-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted-foreground">
            <a href="/" className="hover:text-primary">Home</a>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-foreground/75">{article.title}</span>
          </nav>

          <header className="max-w-3xl">
            <span className="section-eyebrow">{article.category}</span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-foreground md:text-6xl">
              {article.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">{article.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-section-border py-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> By The Apex Accelerator</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-primary" /> {article.readingTime}</span>
              <time dateTime={article.publishedAt}>Published {new Date(`${article.publishedAt}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</time>
            </div>
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-14">
            <div className="min-w-0">
              {article.sections.map((section, index) => (
                <section key={section.heading} className="mb-12 scroll-mt-8" id={`section-${index + 1}`}>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} className="mt-4 text-base leading-8 text-foreground/85">{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-base leading-7 text-foreground/85">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.steps && (
                    <ol className="mt-5 space-y-4">
                      {section.steps.map((step, stepIndex) => (
                        <li key={step.title} className="flex gap-4 rounded-xl border border-section-border bg-section-card/60 p-4 md:p-5">
                          <span className="step-numeral mt-0.5 text-2xl">{String(stepIndex + 1).padStart(2, '0')}</span>
                          <div>
                            <h3 className="font-bold text-foreground">{step.title}</h3>
                            <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{step.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                  {section.callout && (
                    <aside className="mt-6 rounded-xl border-l-2 border-primary bg-primary/5 px-5 py-4">
                      <h3 className="font-bold text-foreground">{section.callout.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.callout.text}</p>
                    </aside>
                  )}
                </section>
              ))}

              {article.sources && (
                <section className="mt-14 border-t border-section-border pt-7" aria-labelledby="sources-heading">
                  <h2 id="sources-heading" className="text-lg font-bold text-foreground">Official resources</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Use these primary sources to confirm current requirements, dates, and program details.</p>
                  <ul className="mt-4 space-y-2">
                    {article.sources.map((source) => (
                      <li key={source.href}>
                        <a href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                          {source.label}<ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <aside className="mt-14 rounded-2xl border border-primary/25 bg-section-card p-6 md:p-8">
                <div className="flex gap-3">
                  <Sparkles className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Want help turning this into a plan?</h2>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      Apex helps Canadian high school students decide what to focus on next, build a personalized roadmap, and get support putting it into action.
                    </p>
                    <a href="/discovery-call" className="btn-luxe-primary mt-5 inline-flex px-5 py-3 text-xs">Book a free 15-minute call</a>
                  </div>
                </div>
              </aside>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-8 rounded-xl border border-section-border bg-section-card/60 p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">In this guide</p>
                <ol className="mt-4 space-y-3">
                  {article.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a href={`#section-${index + 1}`} className="text-xs leading-5 text-muted-foreground hover:text-primary">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>

          <section className="mt-16 border-t border-section-border pt-10" aria-labelledby="related-heading">
            <p className="section-eyebrow">Keep exploring</p>
            <h2 id="related-heading" className="mt-3 text-2xl font-bold text-foreground">More guides for students and families</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((entry) => (
                <a key={entry.slug} href={`/articles/${entry.slug}`} className="group rounded-xl border border-section-border bg-section-card/60 p-5 transition-colors hover:border-primary/40">
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-primary">{entry.category}</span>
                  <h3 className="mt-2 font-bold leading-snug text-foreground group-hover:text-primary">{entry.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-primary">Read guide <ArrowRight className="h-3.5 w-3.5" /></span>
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-section-border py-7">
        <div className="container mx-auto flex max-w-6xl flex-col gap-3 px-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} The Apex Accelerator</span>
          <a href="/" className="font-semibold hover:text-primary">Explore Apex Accelerator <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></a>
        </div>
      </footer>
    </div>
  );
};

export default ArticlePage;
