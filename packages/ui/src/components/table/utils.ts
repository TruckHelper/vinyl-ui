export function calculateColumnWidths(columnWidthRatios: readonly number[]) {
  const ratios = columnWidthRatios.map((ratio) => (
    Number.isFinite(ratio) && ratio > 0 ? ratio : 1
  ));
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);

  return ratios.map((ratio) => `${(ratio / total) * 100}%`);
}
