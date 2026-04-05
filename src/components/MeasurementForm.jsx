import { Ruler, Scissors, Sparkles } from 'lucide-react';

function MeasurementField({ id, label, value, onChange, hint }) {
  return (
    <label className="space-y-2" htmlFor={id}>
      <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-800">
        {label}
      </span>
      <div className="rounded-2xl bg-white/90 p-1 shadow-panel">
        <input
          id={id}
          type="number"
          min="0"
          step="0.25"
          value={value}
          onChange={onChange}
          className="min-h-[52px] w-full rounded-[18px] border-none bg-sand-50 px-4 text-base font-medium text-sand-900 outline-none ring-2 ring-transparent transition focus:ring-brand-300"
        />
      </div>
      <p className="text-sm leading-relaxed text-sand-700">{hint}</p>
    </label>
  );
}

export default function MeasurementForm({
  chest,
  neck,
  onChestChange,
  onNeckChange,
}) {
  return (
    <section className="rounded-[28px] bg-gradient-to-br from-brand-600 via-brand-700 to-accent-700 p-5 text-white shadow-panel md:p-7">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <Scissors className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100">
            Draft Inputs
          </p>
          <h2 className="text-2xl font-bold tracking-tight">Princess-Cut Blouse</h2>
        </div>
      </div>

      <p className="mt-4 text-base leading-relaxed text-brand-50">
        Enter the body chest and neck measurements. The app calculates a quick
        front draft and redraws the cutting guide instantly.
      </p>

      <div className="mt-6 space-y-5">
        <MeasurementField
          id="chest"
          label="Chest Size"
          value={chest}
          onChange={onChestChange}
          hint="Measure around the fullest part of the bust or chest."
        />
        <MeasurementField
          id="neck"
          label="Neck Size"
          value={neck}
          onChange={onNeckChange}
          hint="Measure around the base of the neck where the collar sits."
        />
      </div>

      <div className="mt-6 grid gap-3 text-sm text-brand-50 md:grid-cols-3">
        <div className="rounded-2xl bg-white/10 p-4">
          <Ruler className="mb-2 h-5 w-5" />
          Drafting values are rounded for fast workshop use.
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          <Sparkles className="mb-2 h-5 w-5" />
          Formula includes light bust ease for fitted blouses.
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          Add sleeve and seam styling according to your design.
        </div>
      </div>
    </section>
  );
}
