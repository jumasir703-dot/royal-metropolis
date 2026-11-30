import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminPortalPage from './AdminPortalPage.tsx';
import './index.css';

createRoot(document.getElementById('admin-root')!).render(
  <StrictMode>
    <AdminPortalPage />
  </StrictMode>
);
