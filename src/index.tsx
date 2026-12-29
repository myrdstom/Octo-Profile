import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import { applyTheme, getPreferredTheme } from './helpers/theme';

applyTheme(getPreferredTheme());

ReactDOM.render(<App />, document.getElementById('root'));
