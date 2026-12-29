/**
 * CSS variables, so charts follow the light and dark themes without redrawing.
 * Blues and purples with warm accents, ordered so neighbouring slices stay distinguishable with colour-blind vision.
 * The last, neutral colour is reserved for the "Other" group.
 */
export const chartPalette = [
    'var(--chart-1)',
    'var(--chart-2)',
    'var(--chart-3)',
    'var(--chart-4)',
    'var(--chart-5)',
    'var(--chart-other)'
];

export const chartInk = { text: 'var(--text)', muted: 'var(--text-muted)', grid: 'var(--chart-grid)' };

/** Highcharts cannot brighten CSS variables, so marks keep their colour on hover. */
export const chartHoverStates = { hover: { brightness: 0 } };

export const chartFrame = { backgroundColor: 'transparent', style: { fontFamily: 'Rubik, helvetica, sans-serif' } };

export const chartTitle = (text: string) => ({
    text,
    align: 'left' as const,
    style: { color: chartInk.text, fontFamily: 'Poppins, helvetica, sans-serif', fontSize: '20px', fontWeight: '600' }
});

export const chartTooltip = {
    backgroundColor: 'var(--background)',
    borderWidth: 0,
    borderRadius: 10,
    style: { color: '#fff' }
};
