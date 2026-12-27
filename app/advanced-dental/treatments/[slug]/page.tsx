import Link from "next/link";
import { notFound } from "next/navigation";
import { CallNow } from "@/components/shared/contact";
import { Container } from "@/components/shared/parts";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { TREATMENTS } from "@/lib/treatments";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => TREATMENTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = TREATMENTS.find((x) => x.slug === slug);
  return t ? pageMeta(`${t.name} | Northfield Dental Institute`, t.intro, `/advanced-dental/treatments/${slug}`) : {};
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = TREATMENTS.find((x) => x.slug === slug);
  if (!t) notFound();
  return (
    <article>
      <header className="on-dark bg-foreground py-16 text-background">
        <Container>
          <Link href="/advanced-dental#treatments" className="text-accent underline">All treatments</Link>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{t.name}</h1>
          <p className="mt-4 max-w-2xl text-lg">{t.intro}</p>
        </Container>
      </header>
      <Container className="grid gap-12 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold">Benefits</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {t.benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <h2 className="mt-12 text-2xl font-bold">What usually happens</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            {t.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <h2 className="mt-12 text-2xl font-bold">Questions</h2>
          <div className="mt-4 border-t">
            {t.faqs.map(([q, a]) => (
              <details key={q} className="border-b py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded bg-muted p-6">
          <h2 className="text-xl font-bold">Talk to a dentist</h2>
          <p className="mt-2 text-muted-foreground">General information only. An examination is needed to know what suits you.</p>
          <div className="mt-5 flex flex-col gap-3">
            <Button asChild><Link href="/advanced-dental#book">Book Appointment</Link></Button>
            <CallNow variant="outline" />
          </div>
        </aside>
      </Container>
    </article>
  );
}
