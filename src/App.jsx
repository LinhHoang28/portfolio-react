import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { ProjectsSection } from './components/ProjectsSection.jsx';
import { MeasurementsSection } from './components/MeasurementsSection.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import ContactForm from './components/ContactForm.jsx';
import './index.css';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-700 transition-colors dark:bg-slate-950 dark:text-slate-300">
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-16">
        <Hero />
        <ProjectsSection />
        <MeasurementsSection />
        <section id="github" className="mt-14 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Repo GitHub
          </h2>
          <GitHubRepos username="LinhHoang28" />
        </section>
        <section id="contact" className="mt-14 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Liên hệ với mình
          </h2>
          <ContactForm />
        </section>
      </main>
    </div>
  );
}
