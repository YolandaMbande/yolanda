/* =========================================
   /api/geo
   Vercel adds the visitor's approximate
   location to every request. This sends just
   the latitude and longitude back to the page.
   (It only works once deployed on Vercel.
   On your own computer the headers are empty.)
========================================= */
export function GET(request) {
  const lat = parseFloat(request.headers.get('x-vercel-ip-latitude'));
  const lon = parseFloat(request.headers.get('x-vercel-ip-longitude'));

  const ok = Number.isFinite(lat) && Number.isFinite(lon);

  return new Response(
    JSON.stringify(ok ? { lat: lat, lon: lon } : { lat: null, lon: null }),
    {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'no-store'
      }
    }
  );
}