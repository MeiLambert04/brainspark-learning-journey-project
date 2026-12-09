import { createFileRoute } from '@tanstack/react-router';
import { AdventureArt } from '@/components/sparkquest/shared';
import questCss from '@/components/sparkquest/sparkquest.css?url';
import { ADVENTURES, phrase as p } from '@/lib/sparkquest';
import { useProgress } from '@/lib/progress';

export const Route = createFileRoute('/sparkquest')({
  head: () => ({
    meta: [
      { title: 'SparkQuest Adventures — BrainSpark' },
      { name: 'description', content: 'Explore BrainSpark’s upcoming business, island, invention, community and history adventures.' },
      { property: 'og:title', content: 'SparkQuest Adventures — BrainSpark' },
      { property: 'og:description', content: 'Five educational adventures for curious minds, in English and Spanish.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'stylesheet', href: questCss }],
  }),
  component: SparkQuest,
});

function SparkQuest() {
  const { t } = useProgress();
  return <div className="sparkquest min-h-screen">
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-bold text-secondary">BrainSpark · Learn · Play · Explore · Grow</p>
      <h1 className="mt-3 text-4xl font-bold">SparkQuest Adventures</h1>
      <p className="mt-4 max-w-2xl text-lg text-night-foreground/80">{t(p('Explore new worlds. Create something meaningful. Find your next adventure.', 'Explora nuevos mundos. Crea algo significativo. Encuentra tu próxima aventura.'))}</p>
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ADVENTURES.map(a => <article key={a.id} className="sq-card">
          <AdventureArt id={a.id}/>
          <div className="sq-card-body">
            <h2>{t(a.title)}</h2>
            <p className="text-night-foreground/80">{t(a.description)}</p>
            <p className="text-sm font-bold text-secondary">{t(a.skill)}</p>
            <p className="mt-auto pt-3 font-bold text-gold">{t(p('Coming soon', 'Próximamente'))}</p>
          </div>
        </article>)}
      </div>
    </div>
  </div>;
}
