import Link from 'next/link';
import type { Lesson } from '@/data/lessons';
import type { Product } from '@/data/products';
import type { Resource } from '@/data/resources';
import { formatPrice } from '@/lib/format';

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Link href={`/academy/${lesson.slug}`} className="card p-5 block hover:shadow-lg transition-shadow">
      <span className="pill">{lesson.level.toUpperCase()}</span>
      <h3 className="mt-3 text-xl font-semibold">{lesson.title}</h3>
      <p className="text-muted mt-2">{lesson.description}</p>
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.id}`} className="card p-5 block hover:shadow-lg transition-shadow">
      <span className="pill">{product.tag}</span>
      <h3 className="mt-3 text-xl font-semibold">{product.name}</h3>
      <p className="text-muted mt-2">{product.shortDesc}</p>
      <p className="mt-4 font-semibold">{formatPrice(product.price)}</p>
    </Link>
  );
}

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="card p-5">
      <span className="pill">{resource.level.toUpperCase()}</span>
      <h3 className="mt-3 text-xl font-semibold">{resource.title}</h3>
      <p className="text-muted mt-2">{resource.summary}</p>
    </article>
  );
}

