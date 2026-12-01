/* =========================================
   VISITOR NOTE
   "You're viewing this on an iPhone, about
    9,640 km away from me."
   - device: read from the browser
   - distance: approximate, from the visitor's IP address
========================================= */
(function () {
  const note = document.getElementById('visitorNote');
  if (!note) return;

  // WHERE YOU ARE (latitude, longitude). This is Cape Town. Change it if you like.
  const HOME = { lat: -33.9249, lon: 18.4241 };

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ---------- 1. which device? ---------- */
  function device() {
    const ua = navigator.userAgent;
    const touch = navigator.maxTouchPoints || 0;

    if (/iPhone/i.test(ua)) return 'an iPhone';
    if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1)) return 'an iPad';
    if (/Android/i.test(ua)) return /Mobile/i.test(ua) ? 'an Android phone' : 'an Android tablet';
    if (/CrOS/i.test(ua)) return 'a Chromebook';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'a Mac';
    if (/Windows/i.test(ua)) return 'a Windows computer';
    if (/Linux/i.test(ua)) return 'a Linux computer';

    return 'a device';
  }


  /* ---------- 2. how far away? (straight-line distance) ---------- */
  function distanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const rad = Math.PI / 180;

    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.asin(Math.sqrt(a));
  }


  /* ---------- 3. where is the visitor? (approximate, from IP) ---------- */

  // fetch JSON with a time limit
  async function getJSON(url) {
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 5000);

    try {
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;           // blocked, offline or too slow
    } finally {
      clearTimeout(timer);
    }
  }

  async function locate() {
    // only ask once per visit
    try {
      const saved = sessionStorage.getItem('visitorGeo');
      if (saved) return JSON.parse(saved);
    } catch (e) {}

    let geo = null;

    // A. your own site (Vercel). Not blocked by ad blockers. Works once deployed.
    const own = await getJSON('/api/geo');

    if (own && typeof own.lat === 'number' && typeof own.lon === 'number') {
      geo = { lat: own.lat, lon: own.lon };
    }

    // B. backup: a free lookup service (used when testing on your own computer)
    if (!geo) {
      const ext = await getJSON('https://ipwho.is/');

      if (ext && ext.success !== false &&
          typeof ext.latitude === 'number' && typeof ext.longitude === 'number') {
        geo = { lat: ext.latitude, lon: ext.longitude };
      }
    }

    if (geo) {
      try { sessionStorage.setItem('visitorGeo', JSON.stringify(geo)); } catch (e) {}
    }

    return geo;
  }


  /* ---------- 4. show it ---------- */
  const dev = device();

  // tell the loading screen this line is finished
  function ready() {
    window.dispatchEvent(new Event('visitor:ready'));
  }

  function show(text) {
    note.textContent = text;
    note.classList.add('show');
  }

  function sentence(km) {
    return 'You’re viewing this on ' + dev + ', about ' +
      km.toLocaleString('en') + ' km away from me.';
  }

  (async function () {
    const geo = await locate();

    // no location? still show the device
    if (!geo) {
      show('You’re viewing this on ' + dev + '.');
      ready();
      return;
    }

    let km = distanceKm(HOME.lat, HOME.lon, geo.lat, geo.lon);

    // really close: no number to count up to
    if (km < 5) {
      show('You’re viewing this on ' + dev + ', less than 5 km away from me.');
      ready();
      return;
    }

    km = km >= 100 ? Math.round(km / 10) * 10 : Math.round(km);

    if (reduce) {
      show(sentence(km));
      ready();
      return;
    }

    // count up from 0 to the distance
    const duration = 1600;
    const t0 = performance.now();

    show(sentence(0));

    requestAnimationFrame(function loop(now) {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);

      note.textContent = sentence(Math.round(km * eased));

      if (t < 1) {
        requestAnimationFrame(loop);
      } else {
        ready();
      }
    });
  })();
})();