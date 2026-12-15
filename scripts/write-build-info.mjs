import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const timestamp = execFileSync('git', ['log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim();
writeFileSync(
    new URL('../src/buildInfo.ts', import.meta.url),
    `// Generated before npm run dev and npm run build. Do not edit by hand.\nexport const BUILD_TIMESTAMP = ${JSON.stringify(timestamp)};\n`,
);
