import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const port = Number(process.env.JOJO_DEV_PORT ?? 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('JOJO_DEV_PORT must be an integer from 1 to 65535.');
}
const host = '127.0.0.1';
const origin = 'http://' + host + ':' + port;

const testSetup = `<script>
const localFetch = window.fetch.bind(window);
window.fetch = (input, options) => {
  const url = new URL(input, location.href);
  if (url.origin === location.origin) return localFetch(url, options);
  if (url.origin === 'https://docs.google.com' &&
      url.pathname.startsWith('/spreadsheets/d/e/') && url.searchParams.get('output') === 'csv') {
    const fixture = { '533524573': 'products', '180007': 'categories' }[url.searchParams.get('gid')];
    if (fixture === 'products' || fixture === 'categories') {
      return localFetch('/fixtures/' + fixture + '.csv', options);
    }
  }
  return Promise.reject(new Error('External fetch blocked in local test mode'));
};
window.open = () => null;
</script>`;

const fixtures = new Map([
  ['/fixtures/products.csv', 'dev/fixtures/products.csv'],
  ['/fixtures/categories.csv', 'dev/fixtures/categories.csv'],
]);

createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'");
  try {
    if (request.headers.host !== host + ':' + port || request.method !== 'GET') {
      response.writeHead(403).end();
      return;
    }

    const path = decodeURIComponent(new URL(request.url, origin).pathname);
    if (path === '/' || path === '/index.html') {
      const html = await readFile(new URL('index.html', root), 'utf8');
      const scriptStart = html.indexOf('<script>');
      if (scriptStart === -1) throw new Error('Cannot install local fetch interception');
      const page = html.slice(0, scriptStart) + testSetup + html.slice(scriptStart);
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
      return;
    }

    if (fixtures.has(path)) {
      const csv = await readFile(new URL(fixtures.get(path), root));
      response.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8' }).end(csv);
      return;
    }

    if (/^\/(?:photos\/|categories\/)?[\w -]+\.png$/.test(path)) {
      const image = await readFile(new URL('.' + path, root));
      response.writeHead(200, { 'Content-Type': 'image/png' }).end(image);
      return;
    }

    response.writeHead(404).end();
  } catch (error) {
    if (error.code === 'ENOENT') response.writeHead(404).end();
    else {
      console.error(error);
      response.writeHead(500).end();
    }
  }
}).listen(port, host, () => console.log('JoJo Mart fixture mode: ' + origin));
