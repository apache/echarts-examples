/*
title: Distinguish Survey Results from Estimates
titleCN: 区分调查结果与估算值
category: scatter
difficulty: 1
*/

// A survey every two years leaves gaps in the annual series.
// The values here are fictional.
const surveys = [
  [2017, 47],
  [2019, 55],
  [2021, 67],
  [2023, 79]
];

const estimates = surveys.slice(1).map(([year, share], i) => {
  const [previousYear, previousShare] = surveys[i];
  return [(previousYear + year) / 2, (previousShare + share) / 2];
});

const [lastYear, lastShare] = surveys[surveys.length - 1];

option = {
  title: {
    text: 'Households with internet access',
    subtext: 'Illustrative data, 2017–2025',
    left: 'center'
  },
  legend: { bottom: 8 },
  grid: { top: 84, right: 32, bottom: 88, left: 58 },
  tooltip: {
    trigger: 'item',
    formatter(
      params: import('echarts').TooltipComponentFormatterCallbackParams
    ) {
      const point = Array.isArray(params) ? params[0] : params;
      const [year, share] = point.value as number[];
      return year + ' · ' + point.seriesName + '<br/>' + share + '%';
    }
  },
  xAxis: {
    type: 'value',
    min: 2016,
    max: 2026,
    interval: 1,
    axisLabel: {
      showMinLabel: false,
      showMaxLabel: false,
      formatter: (year) => String(year)
    }
  },
  yAxis: {
    type: 'value',
    min: 40,
    max: 90,
    axisLabel: { formatter: '{value}%' }
  },
  series: [
    {
      name: 'Survey',
      type: 'scatter',
      symbol: 'circle',
      symbolSize: 16,
      data: surveys
    },
    {
      name: 'Interpolated',
      type: 'scatter',
      symbol: 'diamond',
      symbolSize: 19,
      data: estimates
    },
    {
      name: 'Carried forward',
      type: 'scatter',
      symbol: 'triangle',
      symbolSize: 17,
      data: [
        [lastYear + 1, lastShare],
        [lastYear + 2, lastShare]
      ]
    }
  ]
};
