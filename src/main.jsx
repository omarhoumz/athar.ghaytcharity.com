import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App url={window.location.pathname} />
  </StrictMode>
)

// The production build ships prerendered HTML per locale (scripts/prerender.js);
// the dev server doesn't, so LayoutDefault syncs lang/dir/title there.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
