import type { TableColumnWidth } from './Table';

function toValidColumnWidth(width: TableColumnWidth) {
  if (typeof width === 'number') {
    return Number.isFinite(width) && width > 0 ? width : 1;
  }

  if (width === 'auto') {
    return 1;
  }

  return /^(?:\d+|\d*\.\d+)(?:px|rem)$/.test(width) && parseFloat(width) > 0 ? width : 1;
}

export function calculateColumnWidths(columnWidths: readonly TableColumnWidth[]) {
  const widths = columnWidths.map(toValidColumnWidth);
  const fixed = widths.filter((width) => typeof width === 'string');
  const ratios = widths.filter((width) => typeof width === 'number');
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);

  if (!fixed.length) {
    return {
      widths: ratios.map((ratio) => `${(ratio / total) * 100}%`),
      allFixed: false,
    };
  }

  if (!ratios.length) {
    return { widths: fixed, allFixed: true };
  }

  const remaining = `100cqw - ${fixed.join(' - ')}`;

  const columns = widths.map((width) => {
    if (typeof width === 'string') {
      return width;
    }

    return `calc((${remaining}) * ${width} / ${total})`;
  });

  return { widths: columns, allFixed: false };
}
