import type { ReactNode } from 'react';

export function FerramentaLayout({ children }: { children: ReactNode }) {
  return <main className="tool-page">{children}</main>;
}
