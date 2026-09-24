import { CANONICAL_HOST, canonicalLocation, canonicalRedirectResponse } from './canonical';

/**
 * Canonical host / path enforcement for static assets.
 * Runs before assets (run_worker_first) so www/http/index.html variants 301 to
 * https://tesorocrypto.com/ instead of serving duplicate HTML that GSC reports as
 * "Alternate page with proper canonical tag" or "Page with redirect".
 */
const NOT_FOUND_PATHS = new Set(['/404', '/404/', '/404.html']);

/** Host-level aliases so legacy/shared sitemap URLs resolve without a second hop. */
const PATH_ALIASES: Record<string, string> = {
  '/sitemap.xml': '/sitemap-index.xml',
};

interface Env {
  ASSETS: Fetcher;
}

async function notFoundResponse(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const assetResponse = await env.ASSETS.fetch(new Request(new URL('/404.html', url.origin), request));
  return new Response(assetResponse.body, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store',
    },
  });
}

/** Dotfiles are not always served from the asset store — expose /.well-known/security.txt explicitly. */
async function securityTxtResponse(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const assetResponse = await env.ASSETS.fetch(new Request(new URL('/security.txt', url.origin), request));
  if (!assetResponse.ok) return assetResponse;
  return new Response(assetResponse.body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (NOT_FOUND_PATHS.has(url.pathname)) {
      return notFoundResponse(request, env);
    }

    if (url.pathname === '/.well-known/security.txt') {
      return securityTxtResponse(request, env);
    }

    const alias = PATH_ALIASES[url.pathname];
    if (alias) {
      return canonicalRedirectResponse(new URL(alias + url.search, `https://${CANONICAL_HOST}`).toString());
    }

    const location = canonicalLocation(url);
    if (location) return canonicalRedirectResponse(location);

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

    // Never noindex successful HTML — Search Console treats X-Robots-Tag: noindex as an exclusion.
    if (response.status === 200 && headers.get('content-type')?.includes('text/html')) {
      headers.delete('X-Robots-Tag');
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
} satisfies ExportedHandler<Env>;
