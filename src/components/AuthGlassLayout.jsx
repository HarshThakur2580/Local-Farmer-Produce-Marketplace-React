import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageWrapper from '@/components/PageWrapper';
import AmbientBokeh from '@/components/AmbientBokeh';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';

const SWAP_EXIT_MS = 200;

export default function AuthGlassLayout() {
  const { pathname } = useLocation();
  const [displayPath, setDisplayPath] = useState(pathname);
  const [phase, setPhase] = useState('initial');
  const [direction, setDirection] = useState(pathname === '/register' ? 'to-register' : 'to-login');

  useEffect(() => {
    if (pathname === displayPath) {
      setPhase((current) => (current === 'exiting' ? 'entering' : current));
      return undefined;
    }

    const nextDirection = pathname === '/register' ? 'to-register' : 'to-login';
    setDirection(nextDirection);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayPath(pathname);
      setPhase('entering');
      return undefined;
    }

    setPhase('exiting');
    const timer = window.setTimeout(() => {
      if (window.scrollY > 24) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setDisplayPath(pathname);
      setPhase('entering');
    }, SWAP_EXIT_MS);

    return () => window.clearTimeout(timer);
  }, [pathname, displayPath]);

  const stageExitClass =
    phase === 'exiting'
      ? direction === 'to-register'
        ? 'auth-stage-exit-forward'
        : 'auth-stage-exit-backward'
      : '';

  return (
    <PageWrapper variant="glass" backgroundLayer={<AmbientBokeh />}>
      <section className="flex-1 grid place-items-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className={`w-full max-w-6xl ${stageExitClass}`}>
          {displayPath === '/register' ? (
            <RegisterPage
              key="register"
              embedded
              transitionPhase={phase}
              transitionDirection={direction}
            />
          ) : (
            <LoginPage
              key="login"
              embedded
              transitionPhase={phase}
              transitionDirection={direction}
            />
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
