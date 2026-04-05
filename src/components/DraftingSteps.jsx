const createSteps = (draft) => [
  `Draw a rectangle ${draft.quarterBust}" wide and ${draft.blouseLength}" long for the front bodice block.`,
  `Mark the neck width as ${draft.neckWidth}" on the top line. Drop the front neck depth by ${draft.frontNeckDepth}" and shape the neckline curve.`,
  `From the neck point, mark the shoulder length ${draft.shoulder}" and lower the shoulder tip by 0.75" for the slope.`,
  `Drop the armhole depth by ${draft.armholeDepth}" from the top and square across to get the chest line.`,
  `On the waist line, take in ${draft.waistSuppression}" total shaping. Keep about half on the side seam and direct the rest into the princess seam.`,
  `Mark the princess line ${draft.princessOffset}" away from the center front on the chest line, then blend it through the bust area and into the waist shaping.`,
  `Add ${draft.seamAllowance}" seam allowance around all cutting edges after checking fit, style depth and lining requirements.`,
];

export default function DraftingSteps({ draft }) {
  const steps = createSteps(draft);

  return (
    <section className="rounded-[28px] bg-white p-5 shadow-panel md:p-7">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
        Drafting Guide
      </p>
      <h3 className="mt-2 text-2xl font-bold tracking-tight text-sand-900">
        Cut the Front Princess Panel
      </h3>

      <div className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <div
            key={step}
            className="flex gap-4 rounded-2xl bg-gradient-to-r from-sand-50 to-brand-50 p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-base font-bold text-white">
              {index + 1}
            </div>
            <p className="pt-1 text-base leading-relaxed text-sand-800">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
