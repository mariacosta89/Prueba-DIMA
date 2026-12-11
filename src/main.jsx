import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Si la página ya viene con HTML (generado con npm run build) se "hidrata"; si no, se pinta de cero.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
