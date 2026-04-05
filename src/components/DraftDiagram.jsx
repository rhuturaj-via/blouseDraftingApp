function formatMeasurement(label, value, x, y, anchor = 'middle') {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className="fill-sand-900 text-[11px] font-semibold"
    >
      {label}: {value}"
    </text>
  );
}

export default function DraftDiagram({ draft }) {
  const scale = 12;
  const margin = 36;
  const width = draft.quarterBust * scale;
  const height = draft.blouseLength * scale;
  const neckWidth = draft.neckWidth * scale;
  const neckDepth = draft.frontNeckDepth * scale;
  const shoulder = draft.shoulder * scale;
  const armholeY = margin + draft.armholeDepth * scale;
  const shoulderDrop = 9;
  const princessX = margin + draft.princessOffset * scale;
  const waistY = margin + height;
  const sideX = margin + width;

  const outlinePath = [
    `M ${margin} ${margin}`,
    `L ${margin + neckWidth} ${margin}`,
    `Q ${margin + neckWidth * 0.48} ${margin + neckDepth * 0.2} ${margin} ${margin + neckDepth}`,
    `M ${margin + neckWidth} ${margin}`,
    `L ${margin + neckWidth + shoulder} ${margin + shoulderDrop}`,
    `Q ${sideX - 24} ${margin + 30} ${sideX - 10} ${armholeY - 8}`,
    `Q ${sideX + 6} ${armholeY + 14} ${sideX} ${armholeY + 40}`,
    `L ${sideX} ${waistY - 16}`,
    `Q ${sideX - 8} ${waistY} ${sideX - 20} ${waistY}`,
    `L ${margin} ${waistY}`,
    `L ${margin} ${margin + neckDepth}`,
  ].join(' ');

  const princessPath = [
    `M ${princessX} ${margin + neckDepth + 18}`,
    `Q ${princessX + 10} ${armholeY - 18} ${princessX + 8} ${armholeY + 28}`,
    `Q ${princessX + 3} ${waistY - 38} ${princessX - 5} ${waistY}`,
  ].join(' ');

  return (
    <section className="rounded-[28px] bg-white p-5 shadow-panel md:p-7">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-700">
            Pattern Diagram
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-sand-900">
            Front Bodice Draft
          </h3>
        </div>
        <span className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
          Princess Cut
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-[24px] bg-sand-50 p-3 md:p-4">
        <svg
          viewBox={`0 0 ${width + margin * 2 + 90} ${height + margin * 2 + 40}`}
          className="h-auto w-full"
          role="img"
          aria-label="Blouse drafting diagram"
        >
          <defs>
            <pattern id="draft-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#ead7ba" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#draft-grid)" rx="18" />

          <path
            d={outlinePath}
            fill="rgba(223, 100, 52, 0.08)"
            stroke="#9d381d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={princessPath}
            fill="none"
            stroke="#206f6e"
            strokeWidth="3"
            strokeDasharray="8 8"
            strokeLinecap="round"
          />

          <line
            x1={margin}
            y1={armholeY}
            x2={sideX}
            y2={armholeY}
            stroke="#bf8650"
            strokeWidth="2"
            strokeDasharray="6 8"
          />

          <line
            x1={margin}
            y1={waistY}
            x2={sideX}
            y2={waistY}
            stroke="#bf8650"
            strokeWidth="2"
            strokeDasharray="6 8"
          />

          {formatMeasurement('Chest line', draft.armholeDepth, sideX + 18, armholeY + 4, 'start')}
          {formatMeasurement('Body length', draft.blouseLength, sideX + 18, waistY + 4, 'start')}
          {formatMeasurement('Neck width', draft.neckWidth, margin + 12, margin - 10, 'start')}
          {formatMeasurement('Princess line', draft.princessOffset, princessX + 8, waistY - 16)}

          <circle cx={princessX} cy={armholeY + 14} r="4" fill="#206f6e" />
          <text x={margin + 6} y={waistY + 24} className="fill-sand-700 text-[11px]">
            Center front fold
          </text>
          <text x={sideX - 10} y={waistY + 24} textAnchor="end" className="fill-sand-700 text-[11px]">
            Side seam
          </text>
        </svg>
      </div>
    </section>
  );
}
