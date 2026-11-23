import { useEffect, useRef } from 'react';
import {
  Chart,
  Filler,
  LineElement,
  PointElement,
  RadarController,
  RadialLinearScale,
  Tooltip,
  type ChartConfiguration,
} from 'chart.js';
import { ScoredDimension } from '../types/quiz';

Chart.register(
  RadarController,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

interface RadarChartCanvasProps {
  dimensions: ScoredDimension[];
  isDark?: boolean;
  blurred?: boolean;
  compact?: boolean;
}

export function RadarChartCanvas({
  dimensions,
  isDark = false,
  blurred = false,
  compact = false,
}: RadarChartCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart<'radar'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const labels = dimensions.map((d) => d.meta.shortName);
    const values = dimensions.map((d) => d.percentage);

    const gridColor = isDark ? 'rgba(161, 161, 170, 0.2)' : 'rgba(113, 113, 122, 0.16)';
    const angleLineColor = isDark ? 'rgba(161, 161, 170, 0.16)' : 'rgba(113, 113, 122, 0.14)';
    const pointLabelColor = isDark ? '#e4e4e7' : '#3f3f46';
    const strokeColor = isDark ? '#34d399' : '#059669';
    const fillColor = isDark ? 'rgba(52, 211, 153, 0.22)' : 'rgba(5, 150, 105, 0.16)';
    const pointBorder = isDark ? '#09090b' : '#ffffff';

    const config: ChartConfiguration<'radar'> = {
      type: 'radar',
      data: {
        labels,
        datasets: [
          {
            label: 'Chỉ số năng lực',
            data: values,
            backgroundColor: fillColor,
            borderColor: strokeColor,
            borderWidth: 2.25,
            pointBackgroundColor: strokeColor,
            pointBorderColor: pointBorder,
            pointBorderWidth: 2,
            pointRadius: compact ? 3.5 : 4.5,
            pointHoverRadius: 6,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        animation: {
          duration: 500,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: !blurred,
            backgroundColor: isDark ? '#18181b' : '#27272a',
            titleColor: '#fafafa',
            bodyColor: '#d4d4d8',
            padding: 10,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: (ctx) => `Chỉ số: ${ctx.parsed.r}/100`,
            },
          },
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 25,
              display: false,
            },
            grid: {
              color: gridColor,
              circular: false,
            },
            angleLines: {
              color: angleLineColor,
            },
            pointLabels: {
              color: pointLabelColor,
              font: {
                family: '"Be Vietnam Pro", system-ui, sans-serif',
                size: compact ? 11 : 12.5,
                weight: 600,
              },
              padding: compact ? 6 : 10,
            },
          },
        },
      },
    };

    chartInstanceRef.current = new Chart(canvas, config);

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [dimensions, isDark, blurred, compact]);

  return (
    <div
      className={`relative w-full mx-auto ${
        compact ? 'max-w-[260px]' : 'max-w-[360px]'
      } aspect-square flex items-center justify-center`}
    >
      <canvas
        ref={canvasRef}
        aria-label="Biểu đồ Radar 6 chiều năng lực cá nhân"
        className={blurred ? 'blur-[6px] opacity-65 select-none pointer-events-none' : ''}
      />
    </div>
  );
}
