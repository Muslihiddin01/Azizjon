import Catalog from '@/components/Catalog';

export const metadata = { title: 'Каталог — уют' };

export default async function CatalogPage({ searchParams }) {
  const { cat } = await searchParams;
  return <Catalog key={cat || 'all'} initialCat={cat} />;
}
