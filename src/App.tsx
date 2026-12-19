import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Crafts } from './components/Crafts';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PageLoader } from './components/PageLoader';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <PageLoader />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto max-w-[680px] px-4 sm:px-6">
        <Hero />
        <Projects />
        <Crafts />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
