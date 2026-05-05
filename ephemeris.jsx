// ephemeris.jsx — wraps the Astronomy Engine library (cosinekitty/astronomy)
// with the small surface Kosuyu actually needs: zodiac placements + upcoming
// astrological timings, computed from real ephemeris.

(function () {
  const A = window.Astronomy;
  if (!A) {
    console.warn('Astronomy library not loaded yet — ephemeris will return placeholders.');
  }

  const SIGNS = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
  ];

  // 0..360 ecliptic longitude → { sign, deg } where deg is 0..29 within sign
  const lonToSign = (lon) => {
    const l = ((lon % 360) + 360) % 360;
    const idx = Math.floor(l / 30);
    return { sign: SIGNS[idx], deg: Math.floor(l - idx * 30), lon: l };
  };

  // Compute ecliptic longitude of a planet (geocentric, of date) at a given Date.
  // Uses Astronomy.EclipticLongitude for planets and EclipticGeoMoon for Moon.
  // For Sun we use the Earth's heliocentric longitude + 180°.
  const eclipticLon = (body, when) => {
    if (!A) return 0;
    if (body === 'moon') {
      const sph = A.EclipticGeoMoon(when);
      return sph.lon;
    }
    if (body === 'sun') {
      // Geocentric Sun longitude = Earth heliocentric + 180°.
      const earth = A.EclipticLongitude(A.Body.Earth, when);
      return (earth + 180) % 360;
    }
    const map = {
      mercury: A.Body.Mercury, venus: A.Body.Venus, mars: A.Body.Mars,
      jupiter: A.Body.Jupiter, saturn: A.Body.Saturn,
      uranus: A.Body.Uranus, neptune: A.Body.Neptune, pluto: A.Body.Pluto,
    };
    return A.EclipticLongitude(map[body], when);
  };

  // Compute placements for a list of bodies at the given Date.
  // Returns: [{ p, sign, deg, lon, hue }, ...]
  const HUES = {
    sun: '#ffc56b', moon: '#cdb4ff', mercury: '#4bb8f9', venus: '#f215e9',
    mars: '#ff5fa8', jupiter: '#ffaa5c', saturn: '#7e25ef',
  };

  const placements = (when, bodies) => {
    const list = bodies || ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
    return list.map((p) => {
      try {
        const lon = eclipticLon(p, when);
        const { sign, deg, lon: lon2 } = lonToSign(lon);
        return { p, sign, deg, lon: lon2, hue: HUES[p] || '#cdb4ff' };
      } catch (e) {
        return { p, sign: 'aries', deg: 0, lon: 0, hue: HUES[p] || '#cdb4ff', error: true };
      }
    });
  };

  // Current moon phase — name + illumination 0..1
  const PHASE_NAMES = [
    [0,    'new moon'],
    [45,   'waxing crescent'],
    [90,   'first quarter'],
    [135,  'waxing gibbous'],
    [180,  'full moon'],
    [225,  'waning gibbous'],
    [270,  'last quarter'],
    [315,  'waning crescent'],
  ];

  const moonPhase = (when) => {
    if (!A) return { name: 'full moon', angle: 180, illumination: 1 };
    const angle = A.MoonPhase(when); // 0..360, 0=new, 180=full
    let name = 'new moon';
    for (let i = PHASE_NAMES.length - 1; i >= 0; i--) {
      const [a, n] = PHASE_NAMES[i];
      if (angle >= a - 22.5) { name = n; break; }
    }
    if (angle < 22.5 || angle >= 337.5) name = 'new moon';
    // illumination 0..1 from phase angle
    const illum = (1 - Math.cos(angle * Math.PI / 180)) / 2;
    return { name, angle, illumination: illum };
  };

  // Find the next quarter moon after a date
  const nextMoonQuarter = (when) => {
    if (!A) return null;
    try {
      const q = A.SearchMoonQuarter(when);
      const QUARTER_NAMES = ['new moon', 'first quarter', 'full moon', 'last quarter'];
      return { name: QUARTER_NAMES[q.quarter], date: q.time.date };
    } catch (e) { return null; }
  };

  // Find the next ingress (sign change) for a body within the next ~40 days.
  // Returns { date, fromSign, toSign } or null.
  const nextIngress = (body, when, maxDays = 40) => {
    if (!A) return null;
    const start = new Date(when);
    const startLon = eclipticLon(body, start);
    const startSignIdx = Math.floor(((startLon % 360) + 360) % 360 / 30);
    // Step forward and find the day on which the sign index changes.
    const stepHours = 6;
    let prevIdx = startSignIdx;
    let prevDate = start;
    for (let h = stepHours; h <= maxDays * 24; h += stepHours) {
      const t = new Date(start.getTime() + h * 3600 * 1000);
      const lon = eclipticLon(body, t);
      const idx = Math.floor(((lon % 360) + 360) % 360 / 30);
      if (idx !== prevIdx) {
        // bisect to ~minute precision
        let lo = prevDate.getTime(), hi = t.getTime();
        for (let i = 0; i < 24; i++) {
          const mid = (lo + hi) / 2;
          const midLon = eclipticLon(body, new Date(mid));
          const midIdx = Math.floor(((midLon % 360) + 360) % 360 / 30);
          if (midIdx === prevIdx) lo = mid; else hi = mid;
        }
        return {
          date: new Date(hi),
          fromSign: SIGNS[prevIdx],
          toSign: SIGNS[idx],
        };
      }
      prevIdx = idx; prevDate = t;
    }
    return null;
  };

  // Build a small list of upcoming "timings" — moon phase, moon ingress,
  // a planet ingress if one falls within the window.
  const upcomingTimings = (when, days = 14) => {
    if (!A) return [];
    const out = [];
    const now = new Date(when);
    // 1) Next moon quarter
    const q = nextMoonQuarter(now);
    if (q) {
      const days = (q.date - now) / 86400000;
      if (days <= 30) {
        out.push({
          when: q.date,
          title: q.name.replace(/\b\w/g, c => c.toUpperCase()),
          mood: q.name.includes('full') ? 'bold' : q.name.includes('new') ? 'soft' : 'deep',
          blurb: q.name === 'full moon'
            ? 'Something hidden becomes loud. Witness, do not fix.'
            : q.name === 'new moon'
            ? 'A clean page. Plant the seed you have been turning over.'
            : q.name === 'first quarter'
            ? 'Tension between intention and action. Pick one.'
            : 'Release what no longer fits the body you are now.',
        });
      }
    }
    // 2) Next moon sign change
    const moonIn = nextIngress('moon', now, 7);
    if (moonIn) {
      out.push({
        when: moonIn.date,
        title: `Moon enters ${cap(moonIn.toSign)}`,
        mood: 'deep',
        blurb: `Two and a half days under ${cap(moonIn.toSign)}'s tide.`,
      });
    }
    // 3) Next inner-planet sign change
    for (const b of ['mercury', 'venus', 'mars']) {
      const ing = nextIngress(b, now, days);
      if (ing) {
        out.push({
          when: ing.date,
          title: `${cap(b)} enters ${cap(ing.toSign)}`,
          mood: b === 'venus' ? 'soft' : b === 'mars' ? 'bold' : 'wary',
          blurb: ingressBlurb(b, ing.toSign),
        });
        break;
      }
    }
    return out.sort((a, b) => a.when - b.when).slice(0, 4);
  };

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const ingressBlurb = (body, sign) => {
    if (body === 'mercury') return 'How you say things shifts. Listen for the new pitch in your own voice.';
    if (body === 'venus') return 'The texture of pleasure changes. Notice what suddenly tastes different.';
    if (body === 'mars') return 'A new front opens. Where you push, push there.';
    return '';
  };

  // Format a Date as "Today / Tomorrow / Day name" + h:mm A
  const fmtRelative = (d, base = new Date()) => {
    const dayMs = 86400000;
    const startOfDay = new Date(base); startOfDay.setHours(0,0,0,0);
    const dDay = new Date(d); dDay.setHours(0,0,0,0);
    const days = Math.round((dDay - startOfDay) / dayMs);
    let label;
    if (days === 0) label = 'Today';
    else if (days === 1) label = 'Tomorrow';
    else if (days < 7) label = d.toLocaleDateString('en-US', { weekday: 'short' });
    else label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return { label, time };
  };

  window.Ephemeris = {
    SIGNS, HUES,
    placements, eclipticLon, lonToSign,
    moonPhase, nextMoonQuarter, nextIngress,
    upcomingTimings, fmtRelative,
  };
})();
