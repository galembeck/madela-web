export function getPageNumbers(current: number, total: number) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const start = Math.min(Math.max(current - 1, 2), total - 4);
  const end = Math.max(Math.min(current + 1, total - 1), 5);
  const pages = [1];

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  pages.push(total);
  return pages;
}
