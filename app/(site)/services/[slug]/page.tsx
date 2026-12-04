import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { servicePages } from "@/data/service-pages";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return servicePages.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return { title: "Service not found", robots: { index: false } };
  const path = `/services/${service.slug}`;
  return { title: service.title, description: service.description, alternates: { canonical: path }, openGraph: { title: service.title, description: service.description, url: path, type: "website", images: ["/opengraph-image"] }, twitter: { card: "summary_large_image", title: service.title, description: service.description, images: ["/opengraph-image"] } };
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const schema = { "@context": "https://schema.org", "@type": "Service", "@id": `${siteConfig.url}/#service-${service.id}`, url: `${siteConfig.url}${path}`, provider: { "@id": `${siteConfig.url}/#organization` } };
  return <main id="main-content">
    <BreadcrumbSchema items={[{ name: "Services", path: "/services" }, { name: service.name, path }]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="bg-canvas pt-36 pb-20 md:pt-48"><Container>
      <nav aria-label="Breadcrumb" className="text-body mb-10 text-sm"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}</nav>
      <p className="text-brand mb-5 text-sm font-semibold tracking-widest uppercase">Luit Studio · Guwahati, Assam</p>
      <h1 className="text-ink max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[1.02] tracking-tight">{service.title}</h1>
      <p className="text-body mt-8 max-w-2xl text-xl leading-relaxed">{service.intro}</p>
    </Container></section>
    <section className="bg-white py-16 md:py-24"><Container><div className="grid gap-12 md:grid-cols-2">
      <div><h2 className="text-ink text-3xl">Where we can help</h2><p className="text-body mt-5 leading-7">{service.problem}</p><ul className="text-body mt-6 list-disc space-y-3 pl-5">{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div><h2 className="text-ink text-3xl">How we work</h2><p className="text-body mt-5 leading-7">{service.process}</p><h3 className="text-ink mt-8 text-xl">Tools and technology</h3><p className="text-body mt-3 leading-7">{service.technology}</p></div>
    </div></Container></section>
    <section className="bg-surface py-16 md:py-24"><Container><div className="max-w-3xl"><h2 className="text-ink text-3xl">Designed around your business</h2><p className="text-body mt-5 leading-7">{service.benefit}</p><h2 className="text-ink mt-12 text-3xl">A common question</h2><h3 className="text-ink mt-6 text-xl">{service.question}</h3><p className="text-body mt-3 leading-7">{service.answer}</p><h2 className="text-ink mt-12 text-3xl">Related services</h2><ul className="mt-5 space-y-3">{service.related.map((related) => { const item = servicePages.find((page) => page.slug === related); return item ? <li key={related}><Link className="text-brand underline" href={`/services/${item.slug}`}>{item.name}</Link></li> : null; })}</ul><p className="text-body mt-10">Have a project in mind? <Link className="text-brand underline" href="/contact">Talk to Luit Studio</Link>.</p></div></Container></section>
  </main>;
}
