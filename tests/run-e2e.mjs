import { spawn, spawnSync } from 'node:child_process';

const PORT = 4173;
const URL = `http://127.0.0.1:${PORT}`;

const build = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const server = spawn(
  process.execPath,
  ['./node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--host', '127.0.0.1'],
  { stdio: 'ignore' }
);

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(URL);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${URL}`);
}

let exitCode = 1;
try {
  await waitForServer();
  const pw = spawnSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['playwright', 'test'],
    { stdio: 'inherit', shell: process.platform === 'win32' }
  );
  exitCode = pw.status ?? 1;
} finally {
  server.kill('SIGKILL');
  process.exit(exitCode);
}
