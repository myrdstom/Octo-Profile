import { expect, test } from 'vitest';
import barChart from '../helpers/barChart';
import pieChart from '../helpers/pieChart';
import getLanguageShares from '../helpers/languageShares';
import { chartPalette } from '../helpers/chartTheme';

const reposIn = (...languages: (string | null)[]) => languages.map(language => ({ language }));

test('orders languages by how many repositories use them', () => {
    expect(getLanguageShares(reposIn('Go', 'Ruby', 'Ruby', null))).toEqual([
        { name: 'Ruby', y: 2 },
        { name: 'Go', y: 1 }
    ]);
});

test('groups the smallest languages into Other so slice colours never repeat', () => {
    const shares = getLanguageShares(reposIn('A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', 'E', 'E', 'F', 'G'));

    expect(shares).toHaveLength(chartPalette.length);
    expect(shares[shares.length - 1]).toEqual({ name: 'Other', y: 2 });
});

test('returns no languages when there are no repositories', () => {
    expect(getLanguageShares(null)).toEqual([]);
});

test('charts use the theme palette and describe their data correctly', () => {
    expect(pieChart([]).colors).toBe(chartPalette);
    expect(barChart(['a'], [1]).series[0]).toMatchObject({ name: 'Stars', data: [1] });
    expect(barChart().tooltip.pointFormat).not.toContain('mm');
});
