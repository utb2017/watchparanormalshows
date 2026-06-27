const urls = [
  'https://sparktv.ai',
  'https://www.discoveryplus.com',
  'https://www.hbomax.com',
  'https://www.hulu.com',
  'https://www.gaia.com',
  'https://tubitv.com',
  'https://pluto.tv',
  'https://www.discoveryplus.com/shows/ghost-adventures/74a0b187-22a7-47ee-8132-bf9fd15f86cc',
  'https://www.hulu.com/series/ghost-hunters-60a99479-f35e-40c6-a291-d64370864aa1',
  'https://www.discoveryplus.com/shows/dead-files/c95b000f-1b00-40fe-a272-6a2037005f40',
  'https://www.discoveryplus.com/shows/kindred-spirits/75a11bec-06f0-41ec-8800-25ca6570c796',
  'https://www.discoveryplus.com/shows/destination-fear/7a95bff1-e83e-48f6-98c9-58f7cc5e3c46',
  'https://www.discoveryplus.com/shows/expedition-x/34737423-1246-4a5e-b681-e68547ae4559',
  'https://www.discoveryplus.com/shows/ghost-nation/f6f51ca8-9a22-4c3d-81ec-14354a2931af',
  'https://www.hulu.com/series/ghost-adventures-house-calls-22742f72-e8be-40d0-84b9-557b5261c03a',
  'https://www.hulu.com/series/the-secret-of-skinwalker-ranch',
  'https://www.hulu.com/series/mystery-at-blind-frog-ranch',
  'https://tubitv.com/series/300017684/ghost-files',
  'https://tubitv.com/series/300021644/paraverse',
  'https://tubitv.com/series/300017846/twin-paranormal',
  'https://pluto.tv/en/on-demand/series/ghost-adventures',
  'https://www.gaia.com/series/ancient-civilizations',
  'https://www.gaia.com/films-docs/all-films',
  'https://www.hbomax.com/shows/dead-files/c95b000f-1b00-40fe-a272-6a2037005f40',
];

const headers = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
};

async function checkUrl(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        headers,
        signal: AbortSignal.timeout(20000),
      });
      if (res.status >= 200 && res.status < 400) {
        return { ok: true, status: res.status, method };
      }
      if (method === 'HEAD' && res.status === 406) continue;
      return { ok: false, status: res.status, method };
    } catch (err) {
      if (method === 'GET') return { ok: false, error: err.message };
    }
  }
  return { ok: false, error: 'unreachable' };
}

let failed = 0;

for (const url of urls) {
  const result = await checkUrl(url);
  if (result.ok) {
    console.log(`✓ ${result.status} (${result.method}) ${url}`);
  } else {
    console.log(`✗ ${result.status ?? 'ERR'} ${url}${result.error ? ` — ${result.error}` : ''}`);
    failed++;
  }
}

console.log(`\n${urls.length} URLs checked, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
