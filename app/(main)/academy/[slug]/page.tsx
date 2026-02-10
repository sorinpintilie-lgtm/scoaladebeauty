import { lessons } from '@/data/lessons';
import { products } from '@/data/products';
import LessonDetailClient from '@/components/LessonDetailClient';

export default async function LessonDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessons.find((l) => l.slug === slug);
  const timelineComments = [
    {
      id: 'c1',
      author: 'Iasmina Popescu',
      timeSec: 8,
      text: 'Intro-ul e foarte clar, explică exact pregătirea tenului înainte de mască.',
    },
    {
      id: 'c2',
      author: 'Andreea M.',
      timeSec: 12,
      text: 'Super util cum dozezi produsul. În salon, asta face diferența la rezultate.',
    },
    {
      id: 'c3',
      author: 'Bianca Studio',
      timeSec: 18,
      text: 'Am testat combinația cu crema reparatoare, se vede finish premium.',
    },
    {
      id: 'c4',
      author: 'Elena R.',
      timeSec: 24,
      text: 'Mi-a plăcut ritmul lecției, poți aplica protocolul imediat pe clientă.',
    },
    {
      id: 'c5',
      author: 'Diana Pro Skin',
      timeSec: 31,
      text: 'Partea de layering m-a ajutat să reduc iritațiile după tratament.',
    },
  ];

  if (!lesson) {
    return <section className="section-main"><div className="container-main">Lecția nu a fost găsită.</div></section>;
  }

  return (
    <section className="section-main">
      <div className="container-main">
        <LessonDetailClient lesson={lesson} timelineComments={timelineComments} products={products} />
      </div>
    </section>
  );
}

