import { chartPalette } from './chartTheme';

export interface LanguageShare {
    name: string;
    y: number;
}

/** Counts repositories per language, largest first, folding the long tail into "Other". */
const getLanguageShares = (repos: { language: string | null }[] | null): LanguageShare[] => {
    const counts: { [language: string]: number } = {};
    (repos || []).forEach(({ language }) => {
        if (language) {
            counts[language] = (counts[language] || 0) + 1;
        }
    });

    const shares = Object.entries(counts)
        .map(([name, y]) => ({ name, y }))
        .sort((a, b) => b.y - a.y);

    if (shares.length <= chartPalette.length) {
        return shares;
    }

    const namedCount = chartPalette.length - 1;
    const otherTotal = shares.slice(namedCount).reduce((total, { y }) => total + y, 0);
    return [...shares.slice(0, namedCount), { name: 'Other', y: otherTotal }];
};

export default getLanguageShares;
