// Builds a test copy that works in a subfolder, such as https://dev.example.com/b/
// Usage: npm run build:subfolder -- /b/
// The copy goes to dist-subfolder/ and asks search engines not to index it.
import { execSync } from 'node:child_process';
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.argv[2] ?? '';
if (!/^\/([\w-]+\/)+$/.test(base)) {
  console.error('Give the folder with a slash at both ends, for example /b/');
  process.exit(1);
}
const out = 'dist-subfolder';
execSync('npm run build', { stdio: 'inherit' });
rmSync(out, { recursive: true, force: true });
cpSync('dist', out, { recursive: true });
// These only make sense at the root of the real domain.
for (const f of ['_headers', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml']) rmSync(join(out, f), { force: true });

for (const name of readdirSync(out, { recursive: true }).map(String)) {
  const file = join(out, name);
  if (name.endsWith('.html')) {
    const html = readFileSync(file, 'utf8')
      .replace(/(\s(?:href|src|action)=")\/(?!\/)/g, `$1${base}`)
      .replace(/(\ssrcset=")([^"]+)/g, (_, a, set) => a + set.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}`))
      .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex, nofollow">');
    writeFileSync(file, html);
  } else if (name.endsWith('.css')) {
    writeFileSync(file, readFileSync(file, 'utf8').replace(/url\((["']?)\/(?!\/)/g, `url($1${base}`));
  }
}
// The HTTPS-only rule would apply to the whole test domain, so the copy leaves it out.
writeFileSync(join(out, '.htaccess'), readFileSync('public/.htaccess', 'utf8')
  .replace('ErrorDocument 404 /404.html', `ErrorDocument 404 ${base}404.html`)
  .replace(/^.*Strict-Transport-Security.*\n/m, ''));
console.log(`Ready: upload the contents of ${out}/ to the folder served at ${base}`);
