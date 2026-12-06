import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductPageTemplate } from '@/components/ref/ProductPageTemplate';
import { getRefCategory, productPageSlugs } from '@/lib/ref-catalog';
import { pageMetadata } from '@/lib/ref-seo';
import '@/styles/ref/product.css';

export const dynamicParams = false;

/** Every product, hub and collection page of the reference, from one data-driven template. */
export function generateStaticParams() {
  return productPageSlugs().map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getRefCategory(slug);
  if (!c) return {};
  // The catalogue's per-page title and description replace the reference's generic
  // "Explore our … collection" tags; the share image and canonical still come from pageMetadata.
  const copy = { title: c.title, description: c.description };
  return pageMetadata(c.legacySource ?? slug, `/${slug}`, {
    ...copy,
    ogTitle: copy.title,
    ogDescription: copy.description,
  });
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const c = getRefCategory(slug);
  if (!c) notFound();
  return <ProductPageTemplate category={c} />;
}
