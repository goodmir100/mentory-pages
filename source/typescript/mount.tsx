import { createRoot } from 'react-dom/client';
import type { ReactNode } from 'react';
import './style.css';
export function mount(title:string, content:ReactNode) {
  const root = document.getElementById('root');
  if (!root) throw new Error('Missing root');
  createRoot(root).render(<main><a href="../">← TypeScript</a><h1>{title}</h1>{content}</main>);
}
