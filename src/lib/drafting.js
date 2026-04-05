const round = (value) => Number(value.toFixed(2));

export function calculateDraft(chest, neck) {
  const bustEase = 2;
  const quarterBust = (chest + bustEase) / 4;
  const halfBust = (chest + bustEase) / 2;
  const neckWidth = neck / 6 + 0.5;
  const frontNeckDepth = neck / 6 + 2;
  const backNeckDepth = 1;
  const shoulder = neck / 2 + 1.5;
  const armholeDepth = chest / 4 + 1.5;
  const blouseLength = chest / 4 + 7;
  const waistSuppression = chest / 12;
  const princessOffset = quarterBust * 0.38;
  const sideWaistDrop = 0.75;
  const seamAllowance = 0.5;

  return {
    chest: round(chest),
    neck: round(neck),
    ease: round(bustEase),
    quarterBust: round(quarterBust),
    halfBust: round(halfBust),
    neckWidth: round(neckWidth),
    frontNeckDepth: round(frontNeckDepth),
    backNeckDepth: round(backNeckDepth),
    shoulder: round(shoulder),
    armholeDepth: round(armholeDepth),
    blouseLength: round(blouseLength),
    waistSuppression: round(waistSuppression),
    princessOffset: round(princessOffset),
    sideWaistDrop: round(sideWaistDrop),
    seamAllowance: round(seamAllowance),
  };
}

export const draftingNotes = [
  'This quick draft uses standard tailoring proportions so you can start with only chest and neck measurements.',
  'For a final cutting pattern, confirm shoulder length, blouse length, waist and bust point on the client before cutting fabric.',
  'All values are in inches. Add lining, sleeve and closure allowances separately based on your style choice.',
];
