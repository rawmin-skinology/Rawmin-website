import openNextWorker, {
  DurableObjectQueueHandler,
  DOShardedTagCache,
} from "./.open-next/worker.js";

export { DurableObjectQueueHandler, DOShardedTagCache };

function withStagingRobotsHeader(response, env) {
  if (env?.STAGING_NOINDEX !== "true") {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env, ctx) {
    if (
      env?.STAGING_NOINDEX === "true" &&
      env?.ASSETS &&
      (request.method === "GET" || request.method === "HEAD")
    ) {
      const { pathname } = new URL(request.url);
      const isStaticAssetCandidate =
        pathname.startsWith("/_next/static/") ||
        (pathname !== "/robots.txt" &&
          pathname !== "/sitemap.xml" &&
          /\.[a-z0-9]{1,8}$/i.test(pathname));

      if (isStaticAssetCandidate && !pathname.startsWith("/cdn-cgi/_next_cache")) {
        const assetResponse = await env.ASSETS.fetch(request);
        if (
          (assetResponse.status >= 200 && assetResponse.status < 300) ||
          assetResponse.status === 304
        ) {
          return withStagingRobotsHeader(assetResponse, env);
        }
      }
    }

    const response = await openNextWorker.fetch(request, env, ctx);
    return withStagingRobotsHeader(response, env);
  },
};
