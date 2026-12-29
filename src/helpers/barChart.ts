import { chartFrame, chartHoverStates, chartInk, chartPalette, chartTitle, chartTooltip } from './chartTheme';

const barChart = (names: Array<string> = [], stars: Array<number> = []) => {
    const labels = { style: { color: chartInk.muted } };

    return {
        chart: { ...chartFrame, type: 'column' },
        colors: chartPalette,
        title: chartTitle('Most starred'),
        legend: { enabled: false },
        xAxis: {
            categories: names,
            lineColor: chartInk.grid,
            tickLength: 0,
            labels
        },
        yAxis: {
            min: 0,
            allowDecimals: false,
            gridLineColor: chartInk.grid,
            title: { text: undefined },
            labels
        },
        tooltip: {
            ...chartTooltip,
            pointFormat: '{series.name}: <b>{point.y}</b>'
        },
        plotOptions: {
            column: {
                borderRadius: 4,
                borderWidth: 0,
                states: chartHoverStates,
                maxPointWidth: 44,
                dataLabels: {
                    enabled: true,
                    style: { color: chartInk.text, fontWeight: '500', textOutline: 'none' }
                }
            }
        },
        series: [
            {
                name: 'Stars',
                data: stars
            }
        ]
    };
};

export default barChart;
