
const VERSION = 'b00ce771cd1b';
const SHELL_CACHE_PREFIX = 'retail-shell-';
const SHELL_CACHE = SHELL_CACHE_PREFIX + VERSION;
const ASSET_CACHE = 'retail-assets-v3';
const LEGACY_CACHE = 'retail-offline-v2';
const META_KEY = '/__lmdz-offline-manifest';
const READY_KEY = '/__lmdz-offline-ready';
const SHELL_READY_KEY = '/__lmdz-shell-ready';
const OFFLINE_HTML = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n  <meta name=\"theme-color\" content=\"#f5f5f7\">\n  <title>门店搭子正在重新连接</title>\n  <style>\n    *{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:28px;background:#f5f5f7;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"PingFang SC\",sans-serif}.card{width:min(100%,420px);text-align:center;background:#fff;border:1px solid #e5e5ea;border-radius:28px;padding:38px 26px;box-shadow:0 18px 50px rgba(0,0,0,.08)}.icon{width:62px;height:62px;margin:0 auto 20px;border-radius:18px;display:grid;place-items:center;background:#eaf3ff;color:#06c;font-size:30px}.card h1{margin:0;font-size:24px;letter-spacing:-.03em}.card p{margin:12px 0 24px;color:#6e6e73;font-size:15px;line-height:1.6}.card button{min-width:132px;min-height:46px;border:0;border-radius:999px;background:#0071e3;color:#fff;font:inherit;font-weight:650;padding:0 24px}.status{margin-top:16px;color:#86868b;font-size:12px}\n  </style>\n</head>\n<body>\n  <main class=\"card\">\n    <div class=\"icon\" aria-hidden=\"true\">↻</div>\n    <h1>正在重新连接门店搭子</h1>\n    <p>当前网络连接不稳定。网络恢复后页面会自动重新打开，无需删除桌面图标。</p>\n    <button type=\"button\" onclick=\"location.reload()\">立即重试</button>\n    <div class=\"status\">每 5 秒自动检查一次</div>\n  </main>\n  <script>\n    let reconnecting = false;\n    setInterval(async () => {\n      if (reconnecting) return;\n      reconnecting = true;\n      try {\n        const response = await fetch('/version.json?reconnect=' + Date.now(), { cache: 'no-store' });\n        if (response.ok) location.reload();\n      } catch {}\n      reconnecting = false;\n    }, 5000);\n  </script>\n</body>\n</html>";
const ASSET_MANIFEST = [{"url":"/","revision":"36d51f49755e3c13"},{"url":"/_headers","revision":"0a72daf2485517c4"},{"url":"/_next/static/6561963f-46b0-45be-84a5-3fd0e7a20ac5/_buildManifest.js","revision":"47f02b34be6dc481"},{"url":"/_next/static/6561963f-46b0-45be-84a5-3fd0e7a20ac5/_ssgManifest.js","revision":"653f3e53e89b4f85"},{"url":"/_next/static/chunks/app-route-prefetch-policy-35c1cb44.js","revision":"ed97cee33a87274c"},{"url":"/_next/static/chunks/esm-Bw9t3AqA.js","revision":"0c02199e7b8c315a"},{"url":"/_next/static/chunks/framework-D_rUT4EX.js","revision":"939d0fabebb3b2f0"},{"url":"/_next/static/chunks/Icon-D0zGVybZ.js","revision":"f3426f714786f25e"},{"url":"/_next/static/chunks/index-16c2bad6.js","revision":"0ba4ab1cec7f4cfa"},{"url":"/_next/static/chunks/layout-segment-context-e0367299.js","revision":"b4d6f38b22ae76d9"},{"url":"/_next/static/chunks/page-89c5bec9.js","revision":"d79b525f0c82918c"},{"url":"/_next/static/chunks/rolldown-runtime-C60lm6uB.js","revision":"5db5ba82eef00d1d"},{"url":"/_next/static/chunks/streamed-icons-Cs-m6aYg.js","revision":"7eb2a6b44b9c0faa"},{"url":"/_next/static/css/index.deea58f6.css","revision":"84b6927c36cc208c"},{"url":"/404.html","revision":"e7d364166e6eaf8e"},{"url":"/accessories/duo-case-v2.webp","revision":"8f84cd039c14aad1"},{"url":"/accessories/optimized/airpods-5-v2.webp","revision":"90b2d7c3330dc362"},{"url":"/accessories/optimized/airpods-pro-3-v2.webp","revision":"c00d96301e31dfdf"},{"url":"/accessories/optimized/apple-pencil-pro.webp","revision":"9707e09f7dd10bb1"},{"url":"/accessories/optimized/belkin-ultraglass-2.webp","revision":"4f46a414bab7a8e0"},{"url":"/accessories/optimized/crossbody-strap-v2.webp","revision":"b3c8ec4c21667039"},{"url":"/accessories/optimized/duo-case-v2.webp","revision":"33916e8d6d1aebe5"},{"url":"/accessories/optimized/duo-stand-clip-v2.webp","revision":"94fe66f5489ab20d"},{"url":"/accessories/optimized/dynamic-power-40-60-v2.webp","revision":"76f3ee79f42ad846"},{"url":"/accessories/optimized/earpods-usbc-v2.webp","revision":"5d1063308d0ada2b"},{"url":"/accessories/optimized/iphone18-clear-v2.webp","revision":"b78770ca2ae912af"},{"url":"/accessories/optimized/iphone18-silicone-lightblue.webp","revision":"c250bd02bd005310"},{"url":"/accessories/optimized/iphone18-techwoven-burgundy.webp","revision":"52617f5e8987a43a"},{"url":"/accessories/optimized/magsafe-charger-v2.webp","revision":"4de39be6a05d1b93"},{"url":"/accessories/optimized/magsafe-wallet-v2.webp","revision":"2e7bc1cf58a1639a"},{"url":"/accessories/optimized/polishing-cloth.webp","revision":"a35fac7180604024"},{"url":"/accessories/optimized/usb-c-60w-cable-v2.webp","revision":"427d122685c658d8"},{"url":"/accessories/optimized/usb-c-to-usb-adapter.webp","revision":"b0f7a80a5e32cf74"},{"url":"/accessories/optimized/wrist-strap-v2.webp","revision":"646ef9147b354a4c"},{"url":"/admin.html","revision":"712f047a764160d0"},{"url":"/admin.rsc","revision":"13a90cdb8df14bd5"},{"url":"/app-icon.svg","revision":"a9f33233eeb5b9f5"},{"url":"/apple-knowledge/index.html","revision":"a08a48197462e1ee"},{"url":"/apple-touch-icon.png","revision":"c3be6f81d5e94231"},{"url":"/favicon-64.png","revision":"75c76ac0abbf7e64"},{"url":"/favicon.svg","revision":"fe3183098630cc47"},{"url":"/force-refresh.html","revision":"aa4ddfedb6c8a4d8"},{"url":"/icon-192.png","revision":"b1254cb69d544491"},{"url":"/icon-512-maskable.png","revision":"a6f743a8c7b50218"},{"url":"/icon-512.png","revision":"a6f743a8c7b50218"},{"url":"/index.rsc","revision":"8b535b698a285173"},{"url":"/logo-header-compact.webp","revision":"8cf36aff86b422d4"},{"url":"/logo-mascot.webp","revision":"46b6848be1d615de"},{"url":"/manifest.webmanifest","revision":"9c905853c9a23ded"},{"url":"/netlify-forms.html","revision":"fc339d4aa8fe3b47"},{"url":"/products/imac-product.jpg","revision":"f08139d30ed86f42"},{"url":"/products/ipad-accessories/air-magic-keyboard-11.jpg","revision":"1e4edf58cc40b4ac"},{"url":"/products/ipad-accessories/air-magic-keyboard-13.jpg","revision":"7043a3b8fb249bd0"},{"url":"/products/ipad-accessories/apple-pencil-pro.webp","revision":"a3ba3bbaa69d55f0"},{"url":"/products/ipad-accessories/apple-pencil-usbc.webp","revision":"e1948f5c7619e020"},{"url":"/products/ipad-accessories/pro-magic-keyboard-11.jpg","revision":"ff81d20076d7b0f2"},{"url":"/products/ipad-accessories/pro-magic-keyboard-13.jpg","revision":"1728275e128d082e"},{"url":"/products/ipad-accessories/smart-keyboard-folio.jpg","revision":"5d9dc1f5ad3f2457"},{"url":"/products/ipad-accessories/smart-keyboard.jpg","revision":"abb7a39a440370ab"},{"url":"/products/mac-mini.png","revision":"fdd42899c99cf698"},{"url":"/products/mac-studio.png","revision":"5e4bb7f28ffc0f34"},{"url":"/products/repair-TAG_1749057563380.webp","revision":"8fe84692941d0df3"},{"url":"/products/repair-TAG_1749057563791.webp","revision":"97b829e5f764d980"},{"url":"/products/repair-TAG_1749057564202.webp","revision":"fc6418c1cb4c564c"},{"url":"/products/repair-TAG_1749057564612.webp","revision":"fe3a4d0be38a5418"},{"url":"/products/repair-TAG_1749057564818.webp","revision":"48de2e7a9a61d621"},{"url":"/products/repair-TAG_1750383122126.webp","revision":"53bb39a20243faca"},{"url":"/products/repair-TAG_1750383122924.webp","revision":"48cb661c6d099453"},{"url":"/products/repair-TAG_1750383123125.webp","revision":"ba44b7d7fef866cf"},{"url":"/products/repair-TAG_1750383123326.webp","revision":"c809deda043d167a"},{"url":"/products/repair-TAG_1750383123525.webp","revision":"442b091e6de221b6"},{"url":"/products/repair-TAG_1750383124125.webp","revision":"3b587c86b5e6cff2"},{"url":"/products/repair-TAG_1750383124326.webp","revision":"edd743f37497b280"},{"url":"/products/repair-TAG_1750383127111.webp","revision":"1c494b54f00cfbb2"},{"url":"/products/repair-TAG_1750383127311.webp","revision":"af0f0ed794a44f83"},{"url":"/products/repair-TAG_1750383127711.webp","revision":"67627e0b73fd20eb"},{"url":"/products/repair-TAG_1750383129709.webp","revision":"b4a05744481f48ea"},{"url":"/products/repair-TAG_1750383129907.webp","revision":"7e421e20452778a5"},{"url":"/products/repair-TAG_1750383130310.webp","revision":"65e4200ed54505cd"},{"url":"/products/repair-TAG_1750383131502.webp","revision":"dba569ec71df8a8a"},{"url":"/products/repair-TAG_1750383131701.webp","revision":"49d22eedad010cab"},{"url":"/products/repair-TAG_1750383131899.webp","revision":"c0ffba19f8c1d03f"},{"url":"/products/repair-TAG_1750383132296.webp","revision":"f1c14c865f955151"},{"url":"/products/repair-TAG_1750383132696.webp","revision":"25430ab6e8f1963b"},{"url":"/products/repair-TAG_1750383133698.webp","revision":"642a016303502bb4"},{"url":"/products/repair-TAG_1750383133899.webp","revision":"1b0c62591aaa3424"},{"url":"/products/repair-TAG_1754519559949.webp","revision":"e846cd51d469d1b6"},{"url":"/products/repair-TAG_1754519560557.webp","revision":"d88f76a60999b215"},{"url":"/products/repair-TAG_1754519560952.webp","revision":"e5e4a70e27e2fe8a"},{"url":"/products/repair-TAG_1754519561350.webp","revision":"6cfbf4eed808733b"},{"url":"/products/repair-TAG_1754519561745.webp","revision":"da338e5db8df15a0"},{"url":"/products/repair-TAG_1754519562140.webp","revision":"61d3ce80a320de4f"},{"url":"/products/repair-TAG_1754519562536.webp","revision":"fb6021dc81a5cd9a"},{"url":"/products/repair-TAG_1754519562929.webp","revision":"df021b6e7a8076ba"},{"url":"/products/repair-TAG_1754519563325.webp","revision":"d949aa5b115cfe98"},{"url":"/products/repair-TAG_1754519563723.webp","revision":"e4242ee9051e2f82"},{"url":"/products/repair-TAG_1754519564124.webp","revision":"b268db6d1a872519"},{"url":"/products/repair-TAG_1754519564518.webp","revision":"f2c2c3fa40872a9d"},{"url":"/products/repair-TAG_1754519567101.webp","revision":"fdce2cec9c955a45"},{"url":"/products/repair-TAG_1754519567299.webp","revision":"bcddcb727ae8c6e0"},{"url":"/products/repair-TAG_1755216184035.webp","revision":"c97260ed9570f48c"},{"url":"/products/repair-TAG_1755216184644.webp","revision":"10521340f5b3daa1"},{"url":"/products/repair-TAG_1755216185250.webp","revision":"a0acc28dd960eb7c"},{"url":"/products/repair-TAG_1755216185855.webp","revision":"e83bc2b34d9692a3"},{"url":"/products/repair-TAG_1755216188278.webp","revision":"cf6e5a4315437649"},{"url":"/products/repair-TAG_1755216189286.webp","revision":"38a8a4c7379310b9"},{"url":"/products/repair-TAG_1755216189484.webp","revision":"125600dcf5b9f806"},{"url":"/products/repair-TAG_1755216189887.webp","revision":"eb2793b30547666a"},{"url":"/products/repair-TAG_1755239088738.webp","revision":"82be7594049bb96b"},{"url":"/products/repair-TAG_1755239089568.webp","revision":"a8206e700bc07d80"},{"url":"/products/repair-TAG_1755239089984.webp","revision":"8d02dc30a21bd261"},{"url":"/products/repair-TAG_1755239090400.webp","revision":"6b8b451742894321"},{"url":"/products/repair-TAG_1755239091233.webp","revision":"c15a66b32f24a3c3"},{"url":"/products/repair-TAG_1755239103747.webp","revision":"33fbbaada0f98d01"},{"url":"/products/repair-TAG_1755239104167.webp","revision":"217012a80c160d0c"},{"url":"/products/repair-TAG_1755239104588.webp","revision":"3bffceb3b8947161"},{"url":"/products/repair-TAG_1755239105427.webp","revision":"703546132a9b7100"},{"url":"/products/repair-TAG_1755239106682.webp","revision":"53ea01b6259a66cb"},{"url":"/products/repair-TAG_1755239107100.webp","revision":"5f219c0e5de03550"},{"url":"/products/repair-TAG_1755239107518.webp","revision":"e2f1265ab02af1c2"},{"url":"/products/repair-TAG_1755239107937.webp","revision":"77a3c085ed2efdf1"},{"url":"/products/repair-TAG_1755239108354.webp","revision":"1f0d533aaa4d2936"},{"url":"/products/repair-TAG_1755239108770.webp","revision":"74b5f3fad0c133bd"},{"url":"/products/repair-TAG_1755239109185.webp","revision":"35e1f2e75c0a9e9f"},{"url":"/products/repair-TAG_1755239109601.webp","revision":"39076d2a383dd194"},{"url":"/products/repair-TAG_1755239110021.webp","revision":"bc8f385b5d263360"},{"url":"/products/repair-TAG_1755239110437.webp","revision":"a9d2a282e3c6938a"},{"url":"/products/repair-TAG_1755239110853.webp","revision":"98a1fcc08e73af13"},{"url":"/products/repair-TAG_1755239111269.webp","revision":"423df82441cd3391"},{"url":"/products/repair-TAG_1755239111685.webp","revision":"347a7be053c2e71b"},{"url":"/products/repair-TAG_1755239112101.webp","revision":"ed925558f51baedb"},{"url":"/products/repair-TAG_1755239112517.webp","revision":"7d1b2504b2b2085f"},{"url":"/products/repair-TAG_1755239112934.webp","revision":"5bc85ceaedf7830a"},{"url":"/products/repair-TAG_1755239113145.webp","revision":"084f9dc527ad353c"},{"url":"/products/repair-TAG_1755239113353.webp","revision":"39f2b2431ea1e9f1"},{"url":"/products/repair-TAG_1759476702251.webp","revision":"85abc8b0922cdf4a"},{"url":"/products/repair-TAG_1760016472465.webp","revision":"0082575c1cbec7af"},{"url":"/products/repair-TAG_1760017610488.webp","revision":"ee12384b00f369c3"},{"url":"/products/repair-TAG_1760017610687.webp","revision":"7ef30ed5322ea58d"},{"url":"/products/repair-TAG_1760017610887.webp","revision":"5f663e6c388bcab4"},{"url":"/products/repair-TAG_1761293719482.webp","revision":"8bab0ce1dfbbc9ef"},{"url":"/products/repair-TAG_1761293739144.webp","revision":"03a88e7c7920e106"},{"url":"/products/repair-TAG_1761842128942.webp","revision":"1c7f0af4608d8541"},{"url":"/products/repair-TAG_1761842155118.webp","revision":"bee4c6e5656922f3"},{"url":"/products/repair-TAG_1761842174642.webp","revision":"1d72bad535cd546f"},{"url":"/products/repair-TAG_1761842277565.webp","revision":"02fdc8e3c919c36f"},{"url":"/products/repair-TAG_1762418360048.webp","revision":"b41921d022748cc5"},{"url":"/products/repair-TAG_1762420508018.webp","revision":"7446a2c36fa53490"},{"url":"/products/repair-TAG_1762420508420.webp","revision":"875d26ce5f49b382"},{"url":"/products/repair-TAG_1772519701558.webp","revision":"4f7ecab2716aff97"},{"url":"/products/repair-TAG_1772602531842.webp","revision":"b8264ede9e6732c6"},{"url":"/products/repair-TAG_1772602625232.webp","revision":"84753ada15a4608c"},{"url":"/products/repair-TAG_1772634311997.webp","revision":"1cf3119d2c245600"},{"url":"/products/repair-TAG_1773729120143.webp","revision":"bada4365978ca279"},{"url":"/products/repair-TAG_1788977499828.webp","revision":"c492215033290a09"},{"url":"/products/repair-TAG_1788977535314.webp","revision":"853a86156b00660e"},{"url":"/products/repair-TAG_1788977562715.webp","revision":"7caacd83155882d2"},{"url":"/products/repair-TAG_1788977588428.webp","revision":"f6e4b3a5e65bf42c"},{"url":"/products/repair-TAG_1788977649258.webp","revision":"02b07b3aaab39e84"},{"url":"/products/repair-TAG_1788977664211.webp","revision":"31b0cfb99802037a"},{"url":"/products/repair-TAG_1789103412101.webp","revision":"e2a13ffba5eaa62e"},{"url":"/products/solution-iphone-duo-cutout.webp","revision":"1989ba7202d388ee"},{"url":"/products/studio-display-xdr.png","revision":"d2336451dbe0463e"},{"url":"/products/studio-display.png","revision":"b3ca08343af146e5"},{"url":"/service-locations-preview.html","revision":"1bda45859041452b"},{"url":"/service-locations.json","revision":"a944b02b08b4f09c"},{"url":"/solution-preview/index.html","revision":"2bf07b7da31becf1"}];
const ASSET_REVISIONS = new Map(ASSET_MANIFEST.map((item) => [item.url, item.revision]));
// Media and large binaries are streamed directly from the network with a
// generous timeout instead of a hard 8s cap. A slow Wi-Fi must never produce
// a broken image, and caching happens in the background without blocking the
// first paint.
const MEDIA_EXT = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|woff2?|ttf|otf)(?:$|\?)/i;
function isMedia(pathname) { return MEDIA_EXT.test(pathname); }
const SHELL_URLS = new Set([
  '/',
  '/manifest.webmanifest',
  '/favicon-64.png',
  '/icon-192.png',
  '/apple-touch-icon.png',
  '/logo-header-compact.webp',
]);
const SHELL_MANIFEST = ASSET_MANIFEST.filter((item) =>
  SHELL_URLS.has(item.url) || item.url.startsWith('/_next/static/')
);

async function fetchWithTimeout(request, timeout = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function notify(message) {
  // A failed postMessage must never abort the caller. Otherwise a failure
  // notification itself throws and the page stays at "100% updating" forever.
  try {
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    clients.forEach((client) => {
      try { client.postMessage(message); } catch {}
    });
  } catch {}
}

async function fetchForCache(url, timeout = 25000, attempts = 2) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      // Hashed application files are immutable, so reuse the copy the browser
      // just downloaded instead of competing for the same bytes again.
      const cacheMode = url.startsWith('/_next/static/') ? 'force-cache' : 'no-cache';
      const response = await fetchWithTimeout(new Request(url, { cache: cacheMode }), timeout);
      if (!response.ok || response.redirected) throw new Error('Unable to cache ' + url);
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < attempts - 1) await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw lastError || new Error('Unable to cache ' + url);
}

let shellPreparationPromise;
async function prepareShell() {
  if (shellPreparationPromise) return shellPreparationPromise;
  shellPreparationPromise = (async () => {
    const cache = await caches.open(SHELL_CACHE);
    const ready = await cache.match(SHELL_READY_KEY);
    if (ready && await ready.text() === VERSION) return true;

    let completed = 0;
    const results = [];
    // Four parallel requests are enough to be quick without overwhelming a
    // weak company Wi-Fi or mobile connection.
    for (let start = 0; start < SHELL_MANIFEST.length; start += 4) {
      const batch = SHELL_MANIFEST.slice(start, start + 4);
      const batchResults = await Promise.all(batch.map(async (item) => {
        const existing = await cache.match(item.url);
        if (existing) {
          completed += 1;
          return true;
        }
        try {
          await cache.put(item.url, await fetchForCache(item.url));
          completed += 1;
          await notify({
            type: 'CACHE_PROGRESS',
            version: VERSION,
            progress: Math.round((completed / SHELL_MANIFEST.length) * 100),
          });
          return true;
        } catch {
          completed += 1;
          return false;
        }
      }));
      results.push(...batchResults);
    }
    const allCached = results.every(Boolean);

    if (!allCached) {
      // Never expose a partially downloaded HTML/CSS/JS set. Keep the last
      // complete shell so existing home-screen shortcuts remain usable.
      await caches.delete(SHELL_CACHE);
      // Tell the page the update aborted, otherwise it stays at "100% updating"
      // forever because progress already reached 100 but CACHE_READY never fires.
      await notify({ type: 'CACHE_FAILED', version: VERSION });
      return false;
    }
    await cache.put(SHELL_READY_KEY, new Response(VERSION));
    return true;
  })();
  try {
    return await shellPreparationPromise;
  } finally {
    shellPreparationPromise = undefined;
  }
}

async function matchShell(cacheKey) {
  const current = await caches.open(SHELL_CACHE);
  const currentMatch = await current.match(cacheKey);
  if (currentMatch) return currentMatch;
  const names = (await caches.keys()).filter((name) =>
    (name.startsWith(SHELL_CACHE_PREFIX) || name === LEGACY_CACHE) && name !== SHELL_CACHE
  ).reverse();
  for (const name of names) {
    // One corrupt or evicted cache must not break navigation. Skip it and
    // keep looking; a healthy older shell is better than a hard failure.
    try {
      const match = await (await caches.open(name)).match(cacheKey);
      if (match) return match;
    } catch {}
  }
  return undefined;
}

async function prunePreviousShells() {
  const names = await caches.keys();
  await Promise.all(names
    .filter((name) => name.startsWith(SHELL_CACHE_PREFIX) && name !== SHELL_CACHE)
    .map((name) => caches.delete(name)));
  const assetCache = await caches.open(ASSET_CACHE);
  const ready = await assetCache.match(READY_KEY);
  if (ready && await ready.text() === VERSION) await caches.delete(LEGACY_CACHE);
}

function offlineFallback() {
  return new Response(OFFLINE_HTML, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function assetCacheKey(pathname) {
  const revision = ASSET_REVISIONS.get(pathname);
  return revision ? pathname + '?__lmdz=' + revision : pathname;
}

async function pruneStaleAssets() {
  const cache = await caches.open(ASSET_CACHE);
  for (const request of await cache.keys()) {
    const url = new URL(request.url);
    if (!url.searchParams.has('__lmdz')) {
      // Legacy entries stored without a revision can never refresh; drop any
      // that duplicate a revisioned asset so stale pages cannot be served.
      if (ASSET_REVISIONS.has(url.pathname)) await cache.delete(request);
      continue;
    }
    if (url.pathname + '?__lmdz=' + ASSET_REVISIONS.get(url.pathname) !== url.pathname + url.search) {
      await cache.delete(request);
    }
  }
}

self.addEventListener('install', (event) => {
  // Install immediately. Shell preparation happens after activation, so a
  // weak connection can never prevent the recovery worker itself installing.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    // Cache cleanup is best-effort. If storage is full or a cache handle is
    // corrupt, log it and continue — never block shell warming or activation.
    try { await pruneStaleAssets(); } catch {}
    // Warm the offline shell in the background WITHOUT blocking activation.
    // The page renders from the normal network immediately; the cache only
    // improves later loads and offline recovery.
    prepareShell().then((ready) => {
      if (ready) notify({ type: 'CACHE_READY', version: VERSION });
      else notify({ type: 'CACHE_FAILED', version: VERSION });
    }).catch(() => notify({ type: 'CACHE_FAILED', version: VERSION }));
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'CLIENT_READY' && event.data.version === VERSION) {
    event.waitUntil((async () => {
      // 老用户再次打开不会触发 activate，页面收不到任何缓存消息，离线条会
      // 永远停在「更新中」。这里主动回一次权威状态，让状态明确收尾。
      // 使用独立的 CACHE_STATUS 而非 CACHE_READY：后者会被页面当作「新版本
      // 已就绪」从而触发自动刷新，刚发版时旧 SW 的版本号与页面不同，误判会
      // 造成反复刷新。prepareShell 命中 ready 标记时立即返回，无网络请求。
      try {
        const ready = await prepareShell();
        if (ready) await prunePreviousShells();
        await notify({ type: 'CACHE_STATUS', ready, version: VERSION });
      } catch {
        await notify({ type: 'CACHE_STATUS', ready: false, version: VERSION });
      }
    })());
  }
  if (event.data?.type === 'CLIENT_READY' && event.data.version !== VERSION) {
    event.waitUntil((async () => {
      try {
        const ready = await prepareShell();
        await notify({ type: 'CACHE_STATUS', ready, version: VERSION });
      } catch {
        await notify({ type: 'CACHE_STATUS', ready: false, version: VERSION });
      }
    })());
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/') || url.pathname.startsWith('/.netlify/')) return;
  if (url.pathname === '/version.json') return;

  const cacheKey = url.pathname === '/index.html' ? '/' : url.pathname;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      // Show the last complete app shell immediately. The client checks the
      // worker in the background; a new worker downloads its complete shell
      // before notifying the page and reloading into the new version.
      if (cacheKey === '/') {
        const shell = await matchShell('/');
        if (shell) return shell;
      } else {
        // Revisioned assets (embedded pages such as the Solution calculator)
        // must only be served from their revision-scoped copy; the plain-key
        // fallback below is only reachable for unrevisioned documents.
        const assetCache = await caches.open(ASSET_CACHE);
        const asset = await assetCache.match(assetCacheKey(cacheKey)) || await assetCache.match(cacheKey);
        if (asset) return asset;
      }
      try {
        const response = await fetchWithTimeout(new Request(event.request, { cache: 'no-store' }), 8000);
        if (response.ok && !response.redirected && ASSET_REVISIONS.has(cacheKey) && !isMedia(url.pathname)) {
          const copy = response.clone();
          event.waitUntil(caches.open(ASSET_CACHE).then((cache) => cache.put(assetCacheKey(cacheKey), copy)));
        }
        return response;
      } catch {
        return offlineFallback();
      }
    })());
    return;
  }

  if (SHELL_URLS.has(cacheKey) || cacheKey.startsWith('/_next/static/')) {
    event.respondWith((async () => {
      const cached = await matchShell(cacheKey);
      return cached || fetchWithTimeout(event.request);
    })());
    return;
  }

  if (isMedia(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSET_CACHE);
      const versionedKey = assetCacheKey(url.pathname);
      const cached = await cache.match(versionedKey);
      if (cached) return cached;
      try {
        const response = await fetchWithTimeout(event.request, 30000);
        if (response.ok && !response.redirected) event.waitUntil(cache.put(versionedKey, response.clone()));
        return response;
      } catch {
        // Never show a broken image: if the network is too slow, fall back to
        // any previously cached copy, otherwise let the browser's own <img>
        // error handling decide.
        const previous = await cache.match(cacheKey);
        if (previous) return previous;
        try { return await fetch(event.request); } catch { throw new Error('Media unavailable: ' + cacheKey); }
      }
    })());
    return;
  }

  if (!ASSET_REVISIONS.has(cacheKey)) return;
  event.respondWith(caches.open(ASSET_CACHE).then(async (cache) => {
    const versionedKey = assetCacheKey(cacheKey);
    const cached = await cache.match(versionedKey);
    if (cached) return cached;
    try {
      const response = await fetchWithTimeout(event.request);
      if (response.ok && !response.redirected) event.waitUntil(cache.put(versionedKey, response.clone()));
      return response;
    } catch {
      // If the current image cannot be reached, an older cached copy is still
      // more useful than a broken placeholder.
      const previous = await cache.match(cacheKey);
      if (previous) return previous;
      const legacy = await caches.open(LEGACY_CACHE);
      const legacyMatch = await legacy.match(cacheKey);
      if (legacyMatch) return legacyMatch;
      throw new Error('Asset unavailable: ' + cacheKey);
    }
  }));
});
