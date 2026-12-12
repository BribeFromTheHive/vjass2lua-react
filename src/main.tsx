import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import './index.css';
import 'monaco-editor/min/vs/editor/editor.main.css';

loader.config({ monaco });

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
