import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Reset CSS minimal
const style = document.createElement('style');
style.textContent = `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f1f5f9; }
a { color: #1e40af; }
button:focus, input:focus, select:focus, textarea:focus { outline: 2px solid #1e40af; outline-offset: 1px; }`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
