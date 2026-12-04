const W = 520;
const H = 220;
const PAD = 32;

export default function LineChart({ points = [], unit = '', selected = null, onSelect }) {
  if (points.length === 0) {
    return (
      <p className="py-4 text-sm text-slate-500 dark:text-slate-400">
        Chưa có dữ liệu.
      </p>
    );
  }

  const min = Math.min(...points);
  const max = Math.max(...points);

  const x = (i) => {
    if (points.length <= 1) return W / 2;
    return PAD + (i / (points.length - 1)) * (W - 2 * PAD);
  };

  const y = (v) => {
    if (max === min) return H / 2;
    return H - PAD - ((v - min) / (max - min)) * (H - 2 * PAD);
  };

  const path = points
    .map((v, i) => `${x(i)},${y(v)}`)
    .join(' ');

  function handlePointKeyDown(e, index) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(index);
    }
  }

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Biểu đồ đường dữ liệu đo">
      <line className="axis" x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} />
      <line className="axis" x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} />
      <polyline className="line" points={path} />
      <text className="label" x={PAD} y={PAD - 10}>
        {max} {unit}
      </text>
      <text className="label" x={PAD} y={H - 10}>
        {min} {unit}
      </text>
      {points.map((v, i) => (
        <circle
          key={i}
          cx={x(i)}
          cy={y(v)}
          r={selected === i ? 6 : 3.5}
          tabIndex={0}
          role="button"
          aria-label={`Điểm ${i + 1}: ${v} ${unit}`}
          aria-pressed={selected === i}
          className={selected === i ? 'dot dot-on' : 'dot'}
          onClick={() => onSelect?.(i)}
          onKeyDown={(e) => handlePointKeyDown(e, i)}
        >
          <title>{`${v} ${unit}`}</title>
        </circle>
      ))}
    </svg>
  );
}
