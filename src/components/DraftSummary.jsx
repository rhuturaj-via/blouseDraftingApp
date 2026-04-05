import { draftingNotes } from '../lib/drafting';

const summaryItems = [
  ['Quarter chest with ease', 'quarterBust'],
  ['Half chest with ease', 'halfBust'],
  ['Neck width', 'neckWidth'],
  ['Front neck depth', 'frontNeckDepth'],
  ['Shoulder length', 'shoulder'],
  ['Armhole depth', 'armholeDepth'],
  ['Blouse length', 'blouseLength'],
  ['Princess line from center front', 'princessOffset'],
  ['Waist shaping to remove', 'waistSuppression'],
  ['Seam allowance to add', 'seamAllowance'],
];

export default function DraftSummary({ draft }) {
  return (
    <section className="space-y-5">
      <div className="rounded-[28px] bg-white p-5 shadow-panel md:p-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700">
              Draft Sheet
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-sand-900">
              Working Measurements
            </h3>
          </div>
          <span className="rounded-full bg-accent-100 px-4 py-2 text-sm font-semibold text-accent-800">
            Inches
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {summaryItems.map(([label, key]) => (
            <div
              key={key}
              className="rounded-2xl bg-sand-50 p-4 shadow-sm transition hover:-translate-y-1"
            >
              <p className="text-sm leading-relaxed text-sand-700">{label}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-brand-700">
                {draft[key]}"
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[28px] bg-sand-900 p-5 text-sand-50 shadow-panel md:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-200">
          Tailor Notes
        </p>
        <div className="mt-4 space-y-3 text-base leading-relaxed text-sand-100">
          {draftingNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
