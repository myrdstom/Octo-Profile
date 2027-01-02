import { expect, test } from 'vitest';
import getPageItems, { ELLIPSIS } from '../helpers/pageItems';

test('lists every page when there are only a few', () => {
    expect(getPageItems(1, 6)).toEqual([1, 2, 3, 4, 5, 6]);
});

test('shows the first four pages and the last page at the start', () => {
    [1, 2, 3].forEach(page => expect(getPageItems(page, 20)).toEqual([1, 2, 3, 4, ELLIPSIS, 20]));
});

test('keeps the current page and its neighbours visible in the middle', () => {
    expect(getPageItems(4, 20)).toEqual([1, ELLIPSIS, 3, 4, 5, ELLIPSIS, 20]);
    expect(getPageItems(9, 20)).toEqual([1, ELLIPSIS, 8, 9, 10, ELLIPSIS, 20]);
});

test('shows the last four pages at the end', () => {
    [18, 19, 20].forEach(page => expect(getPageItems(page, 20)).toEqual([1, ELLIPSIS, 17, 18, 19, 20]));
});
