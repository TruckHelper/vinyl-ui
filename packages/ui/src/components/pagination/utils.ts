export function toValidPaginationCount(count: number) {
  return Number.isSafeInteger(count) ? Math.max(0, count) : 0;
}

export function toValidPaginationSize(size: number) {
  return Number.isSafeInteger(size) && size > 0 ? size : 10;
}

export function toValidPageNumber(page: number, totalPageCount: number) {
  return Math.max(1, Math.min(Math.trunc(page) || 1, totalPageCount));
}

export function calculatePageGroup(currentPage: number, totalPageCount: number, groupSize: number) {
  const start = Math.floor((currentPage - 1) / groupSize) * groupSize + 1;
  const end = Math.min(start + groupSize - 1, totalPageCount);
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  return { start, end, pages };
}
