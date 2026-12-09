import { useMemo, useState } from 'react';
import { sensorSource, series } from '../data/measurements.js';
import { useLanguage } from '../hooks/useLanguage.js';
import LineChart from './LineChart.jsx';

export function MeasurementsSection() {
  const [seriesIndex, setSeriesIndex] = useState(0);
  const [count, setCount] = useState(series[0]?.points?.length ?? 0);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const { t, pick } = useLanguage();

  const currentSeries = series[seriesIndex] ?? series[0];
  const totalPoints = currentSeries?.points?.length ?? 0;
  const minPoints = Math.min(3, Math.max(1, totalPoints));
  const safeCount =
    totalPoints === 0 ? 0 : Math.min(Math.max(count, minPoints), totalPoints);

  // Cắt lát dữ liệu theo số điểm trượt để truyền xuống biểu đồ
  const points = useMemo(
    () => (currentSeries?.points ?? []).slice(0, safeCount),
    [currentSeries, safeCount],
  );

  // Tính Min, Trung bình, Max từ đúng các điểm đang hiển thị
  const stats = useMemo(() => {
    if (points.length === 0) return { min: null, avg: '0.0', max: null };
    const min = Math.min(...points);
    const max = Math.max(...points);
    const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
    return { min, avg, max };
  }, [points]);

  if (series.length === 0) {
    return (
      <section
        id="measurements"
        className="mt-12 border-t border-slate-200/80 pt-12 text-left dark:border-slate-800"
      >
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
          {t('sensor.heading')}
        </h2>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{t('sensor.emptySeries')}</p>
      </section>
    );
  }

  const activePoint =
    selectedPoint !== null && selectedPoint < points.length ? selectedPoint : null;

  function handleSeriesChange(idx) {
    setSeriesIndex(idx);
    setCount(series[idx]?.points?.length ?? 0);
    setSelectedPoint(null);
  }

  return (
    <section
      id="measurements"
      className="mt-12 border-t border-slate-200/80 pt-12 text-left dark:border-slate-800"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
          {t('sensor.heading')}
        </h2>
        {sensorSource && (
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {t('sensor.sourceLabel', { source: pick(sensorSource) })}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700/80 dark:bg-slate-800/90">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700/60">
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-1 dark:border-slate-700 dark:bg-slate-900/70">
            {series.map((item, idx) => {
              const isActive = idx === seriesIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSeriesChange(idx)}
                  className={
                    isActive
                      ? 'cursor-pointer rounded-lg bg-brand-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-sm'
                      : 'cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium text-slate-600 transition duration-150 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-sm dark:text-slate-300 dark:hover:text-brand-500'
                  }
                >
                  {pick(item.label)}
                </button>
              );
            })}
          </div>

          {totalPoints > 0 && (
            <label className="inline-flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
              <span className="font-mono text-xs">{t('sensor.pointsCount', { count: safeCount })}</span>
              {totalPoints > minPoints && (
                <input
                  type="range"
                  min={minPoints}
                  max={totalPoints}
                  value={safeCount}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-32 cursor-pointer accent-brand-700 sm:w-36"
                />
              )}
            </label>
          )}
        </div>

        <LineChart
          points={points}
          unit={currentSeries.unit}
          label={pick(currentSeries.label)}
          selected={activePoint}
          onSelect={setSelectedPoint}
        />

        {points.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-700/70 dark:bg-slate-900/60">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('sensor.min')}
              </p>
              <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 sm:text-lg dark:text-slate-100">
                {stats.min}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {currentSeries.unit}
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-brand-500/25 bg-brand-50/50 p-3.5 dark:border-brand-500/30 dark:bg-brand-500/10">
              <p className="font-mono text-[11px] uppercase tracking-wider text-brand-700 dark:text-brand-500">
                {t('sensor.avg')}
              </p>
              <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 sm:text-lg dark:text-slate-100">
                {stats.avg}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {currentSeries.unit}
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-700/70 dark:bg-slate-900/60">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('sensor.max')}
              </p>
              <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 sm:text-lg dark:text-slate-100">
                {stats.max}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {currentSeries.unit}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
