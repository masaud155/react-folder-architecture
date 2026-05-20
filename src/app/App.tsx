import { RootLayout } from './layouts';
import { routes } from './router';

export function App() {
  const homeRoute = routes.find((route) => route.path === '/');

  return <RootLayout>{homeRoute?.element}</RootLayout>;
}
