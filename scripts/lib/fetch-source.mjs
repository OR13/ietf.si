import { createHash } from 'node:crypto';

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
export function approvedURL(value, hosts) {
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443') || !hosts.includes(u.hostname)) {
    throw new Error('URL is outside the approved HTTPS hosts');
  }
  return u;
}
export async function fetchSource(source, policy, fetcher = fetch) {
  const allowed = source.allowedHosts;
  let error;
  for (let attempt = 1; attempt <= policy.maxAttempts; attempt++) {
    try {
      let url = approvedURL(source.url, allowed);
      const signal = AbortSignal.timeout(policy.timeoutMs);
      let response;
      for (let redirects = 0; ; redirects++) {
        response = await fetcher(url.href, { redirect: 'manual', signal, headers: { 'User-Agent': policy.userAgent, Accept: source.format === 'json' ? 'application/json' : '*/*' } });
        if (![301,302,303,307,308].includes(response.status)) break;
        await response.body?.cancel();
        if (redirects >= policy.maxRedirects) throw new Error('Redirect limit reached');
        const location = response.headers.get('location');
        if (!location) throw new Error('Redirect has no location');
        url = approvedURL(new URL(location, url).href, allowed);
      }
      if (!response.ok) { await response.body?.cancel(); throw new Error(`HTTP ${response.status}`); }
      if (Number(response.headers.get('content-length')) > policy.maxBytesPerSource) {
        await response.body?.cancel(); throw new Error('Source exceeds byte limit');
      }
      if (!response.body) throw new Error('Empty source body');
      const reader = response.body.getReader();
      const chunks = []; let total = 0;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          total += value.byteLength;
          if (total > policy.maxBytesPerSource) throw new Error('Source exceeds byte limit');
          chunks.push(value);
        }
      } catch (e) { await reader.cancel(); throw e; }
      const bytes = Buffer.concat(chunks);
      if (!bytes.length) throw new Error('Empty source body');
      const contentType = response.headers.get('content-type') || '';
      let coverage = 'single-resource';
      let nextPage = null;
      if (source.format === 'json') {
        const json = JSON.parse(bytes.toString('utf8'));
        nextPage = json.meta?.next || json.next_page_url || null;
        coverage = nextPage ? 'partial-collection' : (Array.isArray(json.objects) || Array.isArray(json.results) ? 'complete-response-collection' : 'single-resource');
        if (!contentType.includes('json')) throw new Error('Expected JSON content type');
      }
      if (source.format === 'pdf' && !bytes.subarray(0,5).equals(Buffer.from('%PDF-'))) throw new Error('Expected PDF');
      if (source.format === 'html' && !contentType.includes('html')) throw new Error('Expected HTML content type');
      return { bytes, metadata: { url: url.href, sha256: sha256(bytes), bytes: bytes.length, contentType, coverage, nextPage, etag: response.headers.get('etag'), lastModified: response.headers.get('last-modified'), attempts: attempt } };
    } catch (e) { error = e; }
  }
  throw new Error(`Source failed after ${policy.maxAttempts} attempts: ${error.message}`);
}

export function observe(previous, result, at) {
  if (result.error) return { ...previous, lastAttempt: at, confirmed: false, error: result.error };
  return { ...result.metadata, checkedAt: at, lastAttempt: at, confirmed: true,
    changed: !previous || previous.sha256 !== result.metadata.sha256 };
}
