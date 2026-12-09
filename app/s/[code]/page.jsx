import SharedView from '@/components/SharedView';
import { decode } from '@/lib/selection';

export const metadata = { title: 'Подборка — уют' };

export default async function SharedPage({ params }) {
  const { code } = await params;
  return <SharedView items={decode(decodeURIComponent(code))} />;
}
