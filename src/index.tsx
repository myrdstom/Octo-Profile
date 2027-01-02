import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { applyTheme, getPreferredTheme } from './helpers/theme';

applyTheme(getPreferredTheme());

createRoot(document.getElementById('root') as HTMLElement).render(<App />);
