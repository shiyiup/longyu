import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/workbench.css';
import './styles/modules.css';
import './styles/viewports.css';

// 挂载龙御（LongYu）秩序工坊根应用
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
