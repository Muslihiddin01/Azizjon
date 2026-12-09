import { artFor, sceneFor } from '@/lib/art';

export function Art({ p, c = 0, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 300"
      role="img"
      aria-label={`${p.type} ${p.name}`}
      dangerouslySetInnerHTML={{ __html: artFor(p, c) }}
    />
  );
}

export function Scene({ set }) {
  return (
    <svg
      className="scene"
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: sceneFor(set) }}
    />
  );
}
