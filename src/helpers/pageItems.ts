export const ELLIPSIS = '…';

/** Longest page list shown in full; also how many pages stay visible at either end. */
const MAX_UNTRUNCATED_PAGES = 6;
const EDGE_PAGES = 4;

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

/** Page numbers to display, with gaps collapsed: 1 2 3 4 … 20. */
const getPageItems = (currentPage: number, pageCount: number): (number | typeof ELLIPSIS)[] => {
    if (pageCount <= MAX_UNTRUNCATED_PAGES) {
        return range(1, pageCount);
    }
    if (currentPage < EDGE_PAGES) {
        return [...range(1, EDGE_PAGES), ELLIPSIS, pageCount];
    }
    if (currentPage > pageCount - EDGE_PAGES + 1) {
        return [1, ELLIPSIS, ...range(pageCount - EDGE_PAGES + 1, pageCount)];
    }
    return [1, ELLIPSIS, ...range(currentPage - 1, currentPage + 1), ELLIPSIS, pageCount];
};

export default getPageItems;
