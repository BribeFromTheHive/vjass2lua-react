import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { loader } from '@monaco-editor/react';
// editor.api leaves editor contributions out. Restore Monaco's native suggest,
// inline completion, and snippet features without loading unrelated language
// definitions or editor contributions.
import 'monaco-editor/esm/vs/editor/contrib/suggest/browser/suggestController';
import 'monaco-editor/esm/vs/editor/contrib/suggest/browser/suggestInlineCompletions';
import 'monaco-editor/esm/vs/editor/contrib/snippet/browser/snippetController2';
import 'monaco-editor/esm/vs/editor/contrib/find/browser/findController';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import './index.css';
import 'monaco-editor/min/vs/editor/editor.main.css';

loader.config({ monaco });

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
