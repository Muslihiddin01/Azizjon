import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap page">
      <h1 className="page-title">Такой страницы нет</h1>
      <p className="lead">Возможно, ссылка устарела. Загляните в каталог.</p>
      <Link className="btn" href="/catalog">Перейти в каталог</Link>
    </main>
  );
}
