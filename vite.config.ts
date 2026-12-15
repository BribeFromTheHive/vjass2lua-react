import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vitejs.dev/config/
const prefix = `monaco-editor/esm/vs`;
const buildTimestamp = execFileSync('git', ['log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim();
export default defineConfig({
    base: './',
    define: {
        __BUILD_TIMESTAMP__: JSON.stringify(buildTimestamp),
    },
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    jsonWorker: [`${prefix}/language/json/json.worker`],
                    cssWorker: [`${prefix}/language/css/css.worker`],
                    htmlWorker: [`${prefix}/language/html/html.worker`],
                    tsWorker: [`${prefix}/language/typescript/ts.worker`],
                    editorWorker: [`${prefix}/editor/editor.worker`],
                },
            },
        },
    },
});
