import { log } from 'node:console';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { env } from 'node:process';
import { launch, Launcher } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { preview } from 'vite';

const chromePath =
  env.CHROME_PATH ||
  Launcher.getFirstInstallation() ||
  [env['ProgramFiles(x86)'], env.ProgramFiles, env.LOCALAPPDATA]
    .filter(Boolean)
    .map(root => join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))
    .find(existsSync);

if (!chromePath || !existsSync(chromePath)) {
  throw new Error(
    'Install Chrome or set CHROME_PATH to a Chromium browser executable.'
  );
}

const server = await preview({
  preview: { host: '127.0.0.1', port: 0, open: false },
});

let browser;
try {
  const url = server.resolvedUrls.local[0];
  log(`Running Lighthouse on ${url}`);
  browser = await launch({ chromePath, chromeFlags: ['--headless'] });
  const result = await lighthouse(url, {
    port: browser.port,
    output: 'html',
    logLevel: 'error',
  });
  const score = result?.lhr.categories.performance?.score;
  if (result?.lhr.runtimeError || score == null) {
    throw new Error(
      result?.lhr.runtimeError?.message ||
        'Lighthouse could not score the page.'
    );
  }

  await mkdir('build', { recursive: true });
  await writeFile('build/lighthouse-report.html', result.report);
  log(
    `Performance score ${Math.round(score * 100)}/100. Open build/lighthouse-report.html for details.`
  );
} finally {
  await Promise.all([server.close(), browser?.kill()]);
}
