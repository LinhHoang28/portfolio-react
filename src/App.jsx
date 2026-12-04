import { useState } from 'react';
import { projects } from './data/projects.js';
import { series } from './data/measurements.js';
import ContactForm from './components/ContactForm.jsx';
import ProjectList from './components/ProjectList.jsx';
import { ProjectDialog } from './components/ProjectDialog.jsx';
import TagFilter from './components/TagFilter.jsx';
import LineChart from './components/LineChart.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import { ThemeToggle } from './components/ThemeToggle.jsx';
import './index.css';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [seriesIndex, setSeriesIndex] = useState(0);
  const [count, setCount] = useState(series[0].points.length);
  const [selectedPoint, setSelectedPoint] = useState(null);

  const shown =
    activeTag === 'all'
      ? projects
      : projects.filter((p) => p.tags.includes(activeTag));

  const currentSeries = series[seriesIndex] ?? series[0];
  const points = currentSeries.points.slice(0, count);
  const avg = (points.reduce((a, b) => a + b, 0) / points.length).toFixed(1);
  const activePoint =
    selectedPoint !== null && selectedPoint < points.length ? selectedPoint : null;

  function handleSeriesChange(idx) {
    setSeriesIndex(idx);
    setCount(series[idx].points.length);
    setSelectedPoint(null);
  }

  return (
    <main className="container">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <section id="projects">
        <h1>Dự án của mình</h1>
        <TagFilter
          tags={tags}
          activeTag={activeTag}
          onChange={setActiveTag}
        />
        <ProjectList projects={shown} onSelect={setSelectedProject} />
      </section>

      <section id="measurements" style={{ marginTop: '3rem' }}>
        <h2>Dữ liệu cảm biến</h2>
        <div className="filters" style={{ marginTop: '1rem' }}>
          {series.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={idx === seriesIndex ? 'active' : ''}
              onClick={() => handleSeriesChange(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-3 text-sm">
          <span>Số điểm hiển thị: {count}</span>
          <input
            type="range"
            min="3"
            max={currentSeries.points.length}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>

        <LineChart
          points={points}
          unit={currentSeries.unit}
          selected={activePoint}
          onSelect={setSelectedPoint}
        />

        <p className="text-sm">
          Trung bình: <strong>{avg} {currentSeries.unit}</strong>
          {activePoint !== null && (
            <>
              {' · '}Điểm #{activePoint + 1}:{' '}
              <strong>{points[activePoint]} {currentSeries.unit}</strong>
            </>
          )}
        </p>
      </section>

      <section id="github" style={{ marginTop: '3rem' }}>
        <h2>GitHub Repositories</h2>
        <GitHubRepos username="LinhHoang28" />
      </section>

      <section id="contact" style={{ marginTop: '3rem' }}>
        <h2>Liên hệ với mình</h2>
        <ContactForm />
      </section>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
