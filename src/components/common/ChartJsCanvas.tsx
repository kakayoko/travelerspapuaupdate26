import { useEffect, useRef } from 'react';
import Chart, { type ChartConfiguration, type ChartType } from 'chart.js/auto';

interface ChartJsCanvasProps {
  type: ChartType;
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderRadius?: number;
    tension?: number;
    fill?: boolean;
  }[];
  heightClass?: string;
  currencyPrefix?: boolean;
  testId?: string;
}

export function ChartJsCanvas({
  type,
  labels,
  datasets,
  heightClass = 'h-56',
  currencyPrefix = false,
  testId,
}: ChartJsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const safeLabels = labels.length > 0 ? labels : ['Belum ada data'];
    const safeDatasets = datasets.map((d) => ({
      ...d,
      data: d.data.length > 0 ? d.data : [0],
    }));

    const isDoughnut = type === 'doughnut' || type === 'pie';

    const config: ChartConfiguration = {
      type,
      data: {
        labels: safeLabels,
        datasets: safeDatasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 450 },
        plugins: {
          legend: {
            display: datasets.length > 1 || isDoughnut,
            position: isDoughnut ? 'bottom' : 'top',
            labels: {
              color: '#334155',
              font: { size: 11, family: 'Inter, system-ui, sans-serif' },
              boxWidth: 10,
              padding: 12,
            },
          },
          tooltip: {
            backgroundColor: '#0B1526',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            padding: 10,
            cornerRadius: 8,
            callbacks: currencyPrefix
              ? {
                  label: (ctx) => {
                    const val = Number(ctx.parsed?.y ?? ctx.parsed ?? 0);
                    return `${ctx.dataset.label || ''}: Rp${new Intl.NumberFormat('id-ID').format(val)}`;
                  },
                }
              : undefined,
          },
        },
        scales: isDoughnut
          ? undefined
          : {
              x: {
                grid: { display: false },
                ticks: { color: '#64748B', font: { size: 10 } },
              },
              y: {
                beginAtZero: true,
                grid: { color: '#F1F5F9' },
                ticks: {
                  color: '#64748B',
                  font: { size: 10 },
                  precision: currencyPrefix ? undefined : 0,
                  callback: currencyPrefix
                    ? (v) => `Rp${new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(Number(v))}`
                    : undefined,
                },
              },
            },
      },
    };

    chartRef.current = new Chart(canvas, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [type, labels, datasets, currencyPrefix]);

  return (
    <div className={`relative w-full ${heightClass}`} data-testid={testId}>
      <canvas ref={canvasRef} />
    </div>
  );
}
