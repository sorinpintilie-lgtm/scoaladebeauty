export type Resource = {
  id: string;
  title: string;
  summary: string;
  level: 'entry' | 'pro';
  updatedAt: string;
  items: string[];
};

export const resources: Resource[] = [
  {
    id: 'r1',
    title: 'Checklist deschidere salon de cosmetică',
    summary: 'Pași esențiali pentru lansare: legal, operațional, experiență client.',
    level: 'entry',
    updatedAt: '02.2026',
    items: ['Autorizații și avize', 'Protocol igienă & sterilizare', 'Kit produse de start', 'Flux client în recepție'],
  },
  {
    id: 'r2',
    title: 'Protocol post-tratament avansat',
    summary: 'Mesaje, follow-up și prevenție reacții pentru retenție mai bună.',
    level: 'pro',
    updatedAt: '02.2026',
    items: ['Mesaj 24h', 'Mesaj 72h', 'Semne de alarmă', 'Ajustare produse', 'Script recomandări'],
  },
  {
    id: 'r3',
    title: 'Checklist filmare content Instagram pentru salon',
    summary: 'Template rapid pentru reel-uri educative care împing abonările în platformă.',
    level: 'entry',
    updatedAt: '02.2026',
    items: ['Cadru înainte/după', 'Hook în primele 3 secunde', 'CTA spre lecția completă', 'Tag produse folosite'],
  },
];

