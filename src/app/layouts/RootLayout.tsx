import type { PropsWithChildren } from 'react';

import { env } from '@/config/env';

export function RootLayout({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Starter template</p>
          <h1>{env.appName}</h1>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
