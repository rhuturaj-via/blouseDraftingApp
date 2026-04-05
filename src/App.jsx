import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Shirt, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import MeasurementForm from './components/MeasurementForm';
import DraftSummary from './components/DraftSummary';
import DraftingSteps from './components/DraftingSteps';
import DraftDiagram from './components/DraftDiagram';
import { calculateDraft } from './lib/drafting';

const heroCards = [
  {
    icon: Shirt,
    title: 'Workshop Ready',
    text: 'Quick blouse draft for a fitted princess-cut front.',
  },
  {
    icon: BookOpen,
    title: 'Clear Formula',
    text: 'Uses chest and neck to generate a practical starting block.',
  },
  {
    icon: Sparkles,
    title: 'Live Diagram',
    text: 'Pattern shape updates immediately as measurements change.',
  },
];

export default function App() {
  const [chest, setChest] = useState('36');
  const [neck, setNeck] = useState('14');

  const safeChest = Math.max(Number(chest) || 0, 24);
  const safeNeck = Math.max(Number(neck) || 0, 10);
  const draft = calculateDraft(safeChest, safeNeck);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,232,216,0.9),_rgba(253,250,245,1)_45%,_rgba(245,237,223,0.9)_100%)] text-sand-900">
      <section className="px-4 py-6 md:px-6 md:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-[32px] bg-sand-900 px-5 py-6 text-white shadow-panel md:px-8 md:py-8"
          >
            <div className="grid gap-6 md:grid-cols-[1.25fr_0.95fr] md:items-end">
              <div>
                <span className="inline-flex min-h-[44px] items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-sand-100">
                  Tailor Drafting Assistant
                </span>
                <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-white md:text-6xl">
                  Draft a princess-cut blouse with only chest and neck size.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-200 md:text-lg">
                  Built for fast tailoring work: enter the measurements, get the
                  key drafting numbers, and follow the diagram for the front
                  bodice pattern.
                </p>
              </div>

              <div className="grid gap-3">
                {heroCards.map(({ icon: Icon, title, text }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className={clsx(
                      'rounded-2xl p-4 shadow-panel',
                      index === 1 ? 'bg-brand-600/85' : 'bg-white/10'
                    )}
                  >
                    <Icon className="h-6 w-6 text-brand-100" />
                    <h2 className="mt-3 text-lg font-semibold">{title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-sand-100">{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="space-y-6"
            >
              <MeasurementForm
                chest={chest}
                neck={neck}
                onChestChange={(event) => setChest(event.target.value)}
                onNeckChange={(event) => setNeck(event.target.value)}
              />
              <DraftingSteps draft={draft} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="space-y-6"
            >
              <DraftDiagram draft={draft} />
              <DraftSummary draft={draft} />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
