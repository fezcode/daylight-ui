import * as React from 'react';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const PAGES = 12;

/** The first and last page, the current page and its neighbours, with gaps between. */
function visiblePages(current: number, total: number) {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
  const items: Array<{ type: 'page'; page: number } | { type: 'gap'; key: string }> = [];
  pages.forEach((page, index) => {
    const previous = pages[index - 1];
    if (previous !== undefined && page - previous > 1) items.push({ type: 'gap', key: `gap-${page}` });
    items.push({ type: 'page', page });
  });
  return items;
}

export default function PaginationDemo() {
  const [page, setPage] = React.useState(4);

  const go = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    setPage(Math.min(Math.max(next, 1), PAGES));
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-soft">
        Drops history, page {page} of {PAGES}
      </p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href={`#page-${page - 1}`} disabled={page === 1} onClick={go(page - 1)} />
          </PaginationItem>
          {visiblePages(page, PAGES).map((item) =>
            item.type === 'gap' ? (
              <PaginationItem key={item.key}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={item.page}>
                <PaginationLink
                  href={`#page-${item.page}`}
                  aria-label={`Page ${item.page}`}
                  isActive={item.page === page}
                  onClick={go(item.page)}
                >
                  {item.page}
                </PaginationLink>
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext href={`#page-${page + 1}`} disabled={page === PAGES} onClick={go(page + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
