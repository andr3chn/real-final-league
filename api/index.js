import * as webpush from 'web-push';
import { connect } from '../lib/db.js';
import { makeApp } from '../lib/app.js';
import { FILMS_KEY } from '../lib/videos.js';
import { NAMES } from '../lib/league.js';
export const config = { maxDuration: 300 };
let app, lastTick = 0;
const cookie = (req, n) => (req.headers.cookie || '').split(/;\s*/).map(c => c.split('=')).find(c => c[0] === n)?.slice(1).join('=');
export default async function handler(req, res, injected) {
  const send = (code, o) => { res.statusCode = code; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(o)); };
  try {
    const u = new URL(req.url, 'http://x'), what = u.searchParams.get('do') || 'state', host = req.headers.host;
    const a = injected || (app ||= makeApp({ q: connect(), push: webpush }));
    // Safe to leave open: it only does work that is already due, at most every 15 seconds
    if (what === 'tick') {
      const t0 = Date.now(), timer = /vercel-cron/.test(req.headers['user-agent'] || '');
      const beat = async () => { if (Date.now() - lastTick > 12e3) { lastTick = Date.now(); await a.tick(); } return a.nextEvent(); };
      await a.ensure(); if (timer) await a.put('timer', 1);
      let next = await beat(), stayed = false;
      // Woken by Vercel's timer close to a wheel night moment: stay up and see it through
      while (timer && next && next < t0 + 285e3 && next > Date.now() - 36e5 && Date.now() - t0 < 265e3) { await new Promise(r => setTimeout(r, 15e3)); next = await beat(); stayed = true; }
      // The last result of the night still has its alert to send, once the wheel has stopped
      if (stayed && Date.now() - t0 < 270e3) { await new Promise(r => setTimeout(r, 15e3)); next = await beat(); }
      return send(200, { ok: 1, next, timer: (await a.kv('timer'))?.at || null });
    }
    if (what === 'films') return req.headers['x-films'] === FILMS_KEY ? send(200, { trades: await a.filmList(), owed: await a.owedList(), names: NAMES }) : send(401, { error: 'key' });
    const body = async () => { let b = req.body; if (b === undefined) { b = ''; for await (const c of req) { b += c; if (b.length > 2e4) throw Object.assign(new Error('Too long'), { code: 413 }); } } return typeof b === 'string' ? (b ? JSON.parse(b) : {}) : b || {}; };
    if (what === 'enter' && req.method === 'POST' && /application\/json/.test(req.headers['content-type'] || '')) {
      const m = await a.enter((await body()).code, req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '');
      res.setHeader('set-cookie', `rfl=${encodeURIComponent(await a.tokenFor(m.id, m.ver))}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${/^(localhost|127)/.test(host) ? '' : '; Secure'}`);
      await a.tick().catch(e => console.error('tick', e)); await a.seen(m);
      return send(200, await a.state(m));
    }
    const token = req.headers['x-k'] || u.searchParams.get('k') || decodeURIComponent(cookie(req, 'rfl') || '');
    let me = await a.auth(token); if (!me && cookie(req, 'rfl')) me = await a.auth(decodeURIComponent(cookie(req, 'rfl')));
    if (what === 'manifest') {
      res.setHeader('content-type', 'application/manifest+json'); res.setHeader('cache-control', 'private, no-store');
      return res.end(JSON.stringify({ name: 'Real Final League', short_name: 'Real Final', start_url: me ? '/?k=' + encodeURIComponent(await a.tokenFor(me.id, me.ver)) : '/', scope: '/', display: 'standalone', background_color: '#d9dee2', theme_color: '#d9dee2', icons: [192, 512].map(s => ({ src: `/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' })) }));
    }
    if (!me) return send(401, { error: process.env.SETUP_CODE || injected ? "link" : "setup" });
    if (token !== decodeURIComponent(cookie(req, 'rfl') || '')) res.setHeader('set-cookie', `rfl=${encodeURIComponent(await a.tokenFor(me.id, me.ver))}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${/^(localhost|127)/.test(host) ? '' : '; Secure'}`);
    if (req.method === 'POST') {
      if (!/application\/json/.test(req.headers['content-type'] || '')) return send(415, { error: 'json' });
      const extra = await a.act(me, what, await body());
      if (extra) { const m = extra.links?.find(l => l.id === me.id); if (what === 'newlink' && m) res.setHeader('set-cookie', `rfl=${encodeURIComponent(m.k)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${/^(localhost|127)/.test(host) ? '' : '; Secure'}`); return send(200, extra); }
    } else if (what !== 'state') return send(405, { error: 'method' });
    await a.tick().catch(e => { if (e.setup) throw e; console.error('tick', e); }); await a.seen(me);
    if (!injected && process.env.VERCEL_PROJECT_PRODUCTION_URL && process.env.VERCEL_ENV === 'production' && /supabase/.test(process.env.POSTGRES_URL || '')) await a.installClock(process.env.VERCEL_PROJECT_PRODUCTION_URL);
    send(200, await a.state(me));
  } catch (e) {
    if (e.code >= 400 && e.code < 500) return send(e.code, { error: e.message });
    console.error(e); send(500, { error: e.setup || 'Something broke. Try again in a minute.' });
  }
}
