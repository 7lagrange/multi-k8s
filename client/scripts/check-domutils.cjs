const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { parseFeed } = require('htmlparser2');
const PrettyError = require('pretty-error');
const SVGO = require('svgo');

async function main() {
  const feed = parseFeed(
    '<rss version="2.0"><channel><title>Example</title>' +
    '<item><title>Hello</title><link>https://example.test/</link></item></channel></rss>'
  );
  assert.equal(feed.items[0].title, 'Hello');

  // PrettyError uses CSS selectors to format webpack build errors.
  assert.match(new PrettyError().render(new Error('webpack smoke check')), /webpack smoke check/);

  // CRA uses different SVGO versions for SVG assets and CSS data URLs.
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4">' +
    '<style>.mark{fill:red}</style><rect class="mark" width="4" height="4"/></svg>';
  const fromPostcss = createRequire(require.resolve('postcss-svgo'));
  assert.match((await new SVGO().optimize(svg)).data, /<svg/);
  assert.match(fromPostcss('svgo').optimize(svg).data, /<svg/);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
