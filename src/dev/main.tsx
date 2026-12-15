import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Foundations from './foundations';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Foundations />
  </StrictMode>,
);
