import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import { PRODUCTS } from '@/lib/data';
import { byId } from '@/lib/selection';

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const p = byId((await params).id);
  return { title: p ? `${p.type} ${p.name} — уют` : 'уют' };
}

export default async function ProductPage({ params, searchParams }) {
  const p = byId((await params).id);
  if (!p) notFound();
  const c = Number((await searchParams).c);
  const color = Number.isInteger(c) && c >= 0 && c < p.colors.length ? c : 0;
  return <ProductView key={p.id} p={p} initialColor={color} />;
}
