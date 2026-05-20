import type { PropsWithChildren } from 'react';

export function RootLayout({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <main className="app-main">{children}</main>
    </div>
  );
}
