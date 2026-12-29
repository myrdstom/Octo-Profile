import { chartFrame, chartHoverStates, chartInk, chartPalette, chartTitle, chartTooltip } from './chartTheme';
import { LanguageShare } from './languageShares';

const pieChart = (languages: LanguageShare[] = []) => {
    return {
        chart: { ...chartFrame, type: 'pie' },
        colors: chartPalette,
        title: chartTitle('Top Languages'),
        tooltip: {
            ...chartTooltip,
            pointFormat: '{series.name}: <b>{point.y}</b> ({point.percentage:.1f}%)'
        },
        accessibility: {
            point: {
                valueSuffix: '%'
            }
        },
        legend: {
            labelFormat: '{name} ({y})',
            itemStyle: { color: chartInk.muted, fontWeight: '400' },
            itemHoverStyle: { color: chartInk.text }
        },
        plotOptions: {
            pie: {
                allowPointSelect: true,
                cursor: 'pointer',
                innerSize: '64%',
                borderWidth: 3,
                borderColor: 'var(--surface)',
                states: chartHoverStates,
                dataLabels: {
                    enabled: false
                },
                showInLegend: true
            }
        },
        series: [
            {
                name: 'Repositories',
                colorByPoint: true,
                data: languages
            }
        ]
    };
};

export default pieChart;
