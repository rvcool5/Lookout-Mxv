/* Lookout-Mxv v2.0.0 Static Interactive Demo (100% synthetic data, zero server required). */
(() => {
const SNAP = 1797964826921;
const RealDate = Date, realFetch = window.fetch.bind(window);
const off = SNAP - RealDate.now();
class DemoDate extends RealDate {
  constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + off); }
  static now() { return RealDate.now() + off; }
}
window.Date = DemoDate;

const SCRIPT_URL = document.currentScript ? document.currentScript.src : location.href;
const DATA_URL = new URL('demo-data.json', SCRIPT_URL).href;
const PREFS_KEY = 'lk_v2_demo_prefs';

let data = null, n = 0;
let demoBlocks = {
  global: {},
  devices: {
    '02:11:22:33:44:01': {
      'reddit.com': true, 'redd.it': true, 'i.redd.it': true, 'v.redd.it': true,
      'preview.redd.it': true, 'redditmedia.com': true, 'redditstatic.com': true,
      'gateway.reddit.com': true, 'gql-realtime.reddit.com': true, 'oauth.reddit.com': true
    }
  },
  strict_blocking: true,
  conf_dir: '/tmp/dnsmasq.demo.d',
  block_mode: 'nftset',
  offload_sw: true,
  offload_hw: false,
  global_count: 0,
  dev_dom_count: 10,
  nft_stats: { sets: { d4_1: 12, d6_1: 6 }, drop_packets: 148, drop_bytes: 94210, app_drop_packets: 148, app_drop_bytes: 94210, strict_drop_packets: 24, strict_nat_packets: 51 }
};
let demoWifi = {
  repeater_mode: 'nat',
  internet_paused: false,
  guest_timer: null,
  radios: [
    { id: 'radio0', band: '2.4G', channel: 6, live_channel: 6, disabled: false, htmode: 'HE20' },
    { id: 'radio1', band: '5G',   channel: 36, live_channel: 36, disabled: false, htmode: 'HE80' },
  ],
  uplink: null,
  ifaces: [
    { id: 'ap0', ssid: 'Lookout-Demo-5G',   band: '5G',   channel: 36, live_channel: 36, encryption: 'psk2', key: 'DemoWiFiPass123', disabled: false, clients: 3, is_guest: false },
    { id: 'ap1', ssid: 'Lookout-Demo-2.4G', band: '2.4G', channel: 6,  live_channel: 6,  encryption: 'psk2', key: 'DemoWiFiPass123', disabled: false, clients: 3, is_guest: false },
  ]
};
const nowSec = () => Math.floor(Date.now() / 1000);
const load = () => data || (data = realFetch(DATA_URL, { credentials: 'same-origin' }).then(r => r.json()));
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const readPrefs = () => { try { return JSON.parse(sessionStorage.getItem(PREFS_KEY) || 'null'); } catch (_) { return null; } };

function appDomains(app) {
  const m = {
    YouTube: ['youtube.com','googlevideo.com','ytimg.com','youtu.be','youtube-nocookie.com','ggpht.com','youtube.googleapis.com','youtubei.googleapis.com'],
    Reddit: ['reddit.com','redd.it','i.redd.it','v.redd.it','preview.redd.it','redditmedia.com','redditstatic.com','gateway.reddit.com','gql-realtime.reddit.com','oauth.reddit.com'],
    Instagram: ['instagram.com','cdninstagram.com'],
    TikTok: ['tiktok.com','tiktokcdn.com'],
    Facebook: ['facebook.com','fbcdn.net'],
    Netflix: ['netflix.com','nflxvideo.net'],
    Discord: ['discord.com','discordapp.com','discord.gg'],
    WhatsApp: ['whatsapp.com','whatsapp.net','wa.me'],
    Telegram: ['telegram.org','t.me'],
    X: ['x.com','twitter.com','twimg.com'],
    Spotify: ['spotify.com','scdn.co','spotifycdn.com'],
    Twitch: ['twitch.tv','ttvnw.net','jtvnw.net'],
  };
  return m[app] || [String(app || 'example.com').toLowerCase().replace(/\s+/g, '') + '.com'];
}

function mockV2Get(op, u) {
  if (op === 'device_blocks') return demoBlocks;
  if (op === 'ui_prefs') return readPrefs() || { version: 0 };
  if (op === 'v2_metrics') return { cpu_pct: 14, mem_used_kb: 54200, mem_cached_kb: 24800, mem_total_kb: 119240, conns: 412, temp_c: 47, ts: nowSec(), storage: { used_kb: 531200, total_kb: 29045000 } };
  if (op === 'speedtest') return { down_mbps: 284.6, up_mbps: 192.3, ping_idle_ms: 8.4, ping_loaded_ms: 19.2, running: false, source: 'cloudflare-demo', ts: nowSec() - 940 };
  if (op === 'v2_map_preview') return { countries: [{ cc: 'IN', label: 'India', pct: 86 }, { cc: 'US', label: 'United States', pct: 9 }, { cc: 'SG', label: 'Singapore', pct: 5 }] };
  if (op === 'wifi_ifaces' || op === 'v2_wifi') return demoWifi;
  if (op === 'v2_wifi_scan') return {
    errors: {}, radio_status: { radio0: '5 networks found', radio1: '4 networks found' },
    networks: [
      { ssid: 'Neighbor-5G', band: '5G', radio: 'radio1', channel: 36, signal: -61, encryption: 'WPA2/CCMP', bssid: '02:aa:bb:cc:01:01' },
      { ssid: 'Office-Mesh-5G', band: '5G', radio: 'radio1', channel: 44, signal: -68, encryption: 'WPA2/WPA3 CCMP', bssid: '02:aa:bb:cc:01:02' },
      { ssid: 'HomeNet-24', band: '2.4G', radio: 'radio0', channel: 1, signal: -58, encryption: 'WPA2/CCMP', bssid: '02:aa:bb:cc:01:03' },
      { ssid: 'Cafe-Guest', band: '2.4G', radio: 'radio0', channel: 6, signal: -74, encryption: 'Open', bssid: '02:aa:bb:cc:01:04' },
      { ssid: 'Studio-AP', band: '2.4G', radio: 'radio0', channel: 11, signal: -65, encryption: 'WPA2/CCMP', bssid: '02:aa:bb:cc:01:05' },
      { ssid: 'Loft-5G', band: '5G', radio: 'radio1', channel: 149, signal: -70, encryption: 'WPA2/CCMP', bssid: '02:aa:bb:cc:01:06' },
    ]
  };
  if (op === 'v2_interfaces' || op === 'v2_ifaces_roles') return {
    interfaces: [
      { name: 'wan', dev: 'eth0.2', up: true, ip: '198.51.100.42', role: 'wan', label: 'Primary WAN' },
      { name: 'lan', dev: 'br-lan', up: true, ip: '192.0.2.1', role: 'lan', label: 'Home LAN' },
      { name: 'guest', dev: 'br-guest', up: false, ip: '', role: 'guest', label: 'Guest Wi-Fi' },
    ]
  };
  if (op === 'v2_lan') return {
    interfaces: [
      { name: 'wan', up: true, ip: '198.51.100.42', ip6: '2001:db8::42', mac: '02:00:00:00:00:01', gateway: '198.51.100.1', mtu: 1500, rx_bytes: 18421000000, tx_bytes: 4920000000 },
      { name: 'lan', up: true, ip: '192.0.2.1', ip6: 'fd00::1', mac: '02:00:00:00:00:02', gateway: '', mtu: 1500, rx_bytes: 4920000000, tx_bytes: 18421000000 },
    ],
    dhcp: { start: 100, limit: 150, leasetime: '12h' },
    dns: { servers: ['1.1.1.1', '9.9.9.9'], rebind_protection: true },
    ipv6: { enabled: true, mode: 'slaac+dhcpv6' },
    static_leases: [],
    active_leases: [
      { name: 'Living Room TV', ip: '192.0.2.11', mac: '02:11:22:33:44:01', expires: nowSec() + 28400 },
      { name: 'Studio Laptop', ip: '192.0.2.12', mac: '02:11:22:33:44:02', expires: nowSec() + 31200 },
    ]
  };
  if (op === 'v2_firewall') return { flow_offloading: true, flow_offloading_hw: false, redirects: [], zones: [{ name: 'lan', input: 'ACCEPT', output: 'ACCEPT', forward: 'ACCEPT', masq: false }, { name: 'wan', input: 'REJECT', output: 'ACCEPT', forward: 'REJECT', masq: true }] };
  if (op === 'v2_routes') return { v4: 'default via 198.51.100.1 dev eth0.2 proto static\n192.0.2.0/24 dev br-lan proto kernel scope link src 192.0.2.1\n198.51.100.0/24 dev eth0.2 proto kernel scope link src 198.51.100.42\n', v6: 'fd00::/64 dev br-lan proto kernel metric 256\n' };
  if (op === 'v2_storage' || op === 'storage_info') return {
    swap_total_kb: 524288, swap_used_kb: 18432,
    partitions: {
      overlay: { used_kb: 4120, avail_kb: 4180, total_kb: 8300 },
      lookout: { used_kb: 531200, avail_kb: 28513800, total_kb: 29045000 }
    },
    mounts: []
  };
  if (op === 'v2_procs') return { text: "Mem: 54200K used, 65040K free, 1400K shrd, 4200K buff, 20600K cached\nLoad average: 0.42 0.38 0.35\n  PID  PPID USER     STAT   VSZ %VSZ %CPU COMMAND\n 1012     1 root     S    12400  10%   6% /usr/bin/lua /usr/lib/lookout/lookoutd.lua\n 1140     1 dnsmasq  S     6800   6%   2% /usr/sbin/dnsmasq -C /var/etc/dnsmasq.conf\n 1290     1 lookout  S     5200   4%   2% /usr/bin/lua /usr/lib/lookout/httpd.lua\n  980     1 root     S     4100   3%   1% /usr/sbin/hostapd -g /var/run/hostapd/global\n" };
  if (op === 'v2_doctor') return { checks: [
    { id: 'pkg.dnsmasq-full', status: 'ok', label: 'dnsmasq-full (nftset)', detail: '2.93 installed' },
    { id: 'pkg.ca-bundle', status: 'ok', label: 'ca-bundle', detail: 'installed' },
    { id: 'pkg.conntrack', status: 'ok', label: 'conntrack', detail: 'installed' },
    { id: 'pkg.curl', status: 'warn', label: 'curl (optional upload speedtest)', detail: 'missing', fix: 'apk add curl / opkg install curl' },
    { id: 'dns.log', status: 'ok', label: 'DNS log stream', detail: '/tmp/lookout/dns.log writable' },
  ] };
  if (op === 'v2_diag_probe') return { model: 'OpenWrt AX6000 (Demo)', firmware: 'OpenWrt 24.10.5', kernel: '6.6.110', pkg_mgr: 'opkg', dnsmasq_nftset: true, offload_hw: false, offload_sw: true };
  if (op === 'v2_syslog') return { lines: ['Mon Jan  1 12:00:01 2027 daemon.info lookoutd: heartbeat ok (7 devices)', 'Mon Jan  1 12:00:05 2027 daemon.notice hostapd: phy1-ap0: AP-STA-CONNECTED 02:11:22:33:44:02', 'Mon Jan  1 12:00:12 2027 daemon.info dnsmasq: started, version 2.93 cachesize 1000'] };
  if (op === 'v2_services') return { services: [
    { name: 'lookout', enabled: true, running: true },
    { name: 'lookout-prep', enabled: true, running: true },
    { name: 'dnsmasq', enabled: true, running: true },
    { name: 'dropbear', enabled: true, running: true },
  ] };
  if (op === 'v2_opkg') return { pkg_mgr: 'opkg', pkgs: [
    { name: 'dnsmasq-full', version: '2.93-r1', installed: true, locked: true },
    { name: 'lookout', version: '2.0.0-r1', installed: true, locked: true },
    { name: 'curl', version: '8.12.1', installed: false, locked: false },
  ] };
  if (op === 'v2_cron') return { text: '# Demo cron schedule\n0 4 * * * /usr/lib/lookout/cli.lua adblock\n', speedtest_hourly: false, adblock_daily: true };
  if (op === 'v2_ssh') return { enabled: true, port: 22, password_auth: true };
  if (op === 'v2_led') return { night_mode: false };
  if (op === 'v2_sys_info') return { hostname: 'lookout-demo', model: 'OpenWrt AX6000 (Demo)', firmware: 'OpenWrt 24.10.5', kernel: '6.6.110', arch: 'ramips/mt7621', uptime_s: 8863, zonename: 'Asia/Kolkata', version: '2.0.0' };
  if (op === 'dhcp_static') return {};
  if (op === 'vpn') return { check: { installed: true, adopt_ok: true }, tunnels: [], ts: { nodes: [] } };
  if (op === 'update') return { current: '2.0.0', latest: '2.0.0', available: false, checked_at: nowSec() };
  return null;
}

window.fetch = async (input, init) => {
  const u = new URL(typeof input === 'string' ? input : input.url, location.href);
  if (u.origin !== location.origin || !/(^|\/)(api|lt)\//.test(u.pathname)) return realFetch(input, init);
  const d = await load(), op = u.searchParams.get('op') || '';
  const method = (init && init.method || 'GET').toUpperCase();
  if (method === 'POST') {
    let body = {};
    try { body = init && init.body ? JSON.parse(init.body) : {}; } catch (_) {}
    if (op === 'v2_ui_prefs_save') {
      try { sessionStorage.setItem(PREFS_KEY, JSON.stringify(body)); } catch (_) {}
      return reply(200, { ok: true });
    }
    if (op === 'v2_app_block') {
      const doms = body.domain ? [body.domain] : appDomains(body.app || body.category);
      const tgt = body.scope === 'global' ? demoBlocks.global : (demoBlocks.devices[String(body.mac || '').toLowerCase()] = demoBlocks.devices[String(body.mac || '').toLowerCase()] || {});
      doms.forEach(dm => { if (body.block) tgt[dm] = true; else delete tgt[dm]; });
      demoBlocks.global_count = Object.keys(demoBlocks.global).length;
      demoBlocks.dev_dom_count = Object.values(demoBlocks.devices).reduce((s, o) => s + Object.keys(o || {}).length, 0);
      return reply(200, { ok: true, blocks: demoBlocks });
    }
    if (op === 'v2_strict_blocking') {
      demoBlocks.strict_blocking = !!body.enabled;
      return reply(200, { ok: true, blocks: demoBlocks });
    }
    if (op === 'v2_quick') {
      if (body.kind === 'pause_internet') demoWifi.internet_paused = !!body.on;
      if (body.kind === 'wifi_toggle') demoWifi.radios.forEach(r => r.disabled = !body.on);
      if (body.kind === 'guest_wifi') demoWifi.guest_timer = body.on ? { remaining_s: (body.minutes || 120) * 60 } : null;
      return reply(200, { ok: true });
    }
    if (op === 'vpn_conn' || op === 'vpn_device') return reply(200, { ok: true, devices: {} });
    return reply(200, { ok: true });
  }
  if (/(^|\/)api\/x$/.test(u.pathname) && (op === '' || op === 'state')) {
    const base = d.s[n++ % d.s.length];
    return reply(200, base);
  }
  const mv = mockV2Get(op, u);
  if (mv !== null) return reply(200, mv);
  // Match snapshot endpoints ignoring any subpath prefix
  const suffix = '/' + u.pathname.replace(/^.*?\/(api|lt)\//, '$1/') + u.search;
  const hit = d.a[suffix] || Object.entries(d.a).find(([k]) => {
    const v = new URL(k, location.origin);
    return v.pathname === '/' + u.pathname.replace(/^.*?\/(api|lt)\//, '$1/') && v.searchParams.get('op') === op;
  })?.[1];
  return hit ? reply(hit[0], hit[1]) : reply(200, { ok: true });
};

// Floating Version Switcher pill (non-intrusive, clear of dock & header icons)
addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('header .tright');
  if (bar) {
    const st = document.createElement('style');
    st.textContent = `.ghbtn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px 0 10px;border-radius:999px;border:1px solid var(--line);color:var(--t1);text-decoration:none;font-size:12.5px;font-weight:500;flex:none;background:var(--v2-glass,var(--card))}
    .ghbtn:hover{background:var(--hover)} .ghbtn svg{width:15px;height:15px;fill:currentColor;flex:none}
    @media (max-width:600px){.ghbtn{width:34px;height:34px;padding:0;justify-content:center}.ghbtn span{display:none}}`;
    document.head.appendChild(st);
    const a = document.createElement('a');
    a.className = 'ghbtn'; a.href = 'https://github.com/rvcool5/Lookout-Mxv'; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Lookout-Mxv on GitHub');
    const p = window.LOOKOUT_APPS && window.LOOKOUT_APPS.GitHub && window.LOOKOUT_APPS.GitHub.p;
    a.innerHTML = (p ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>` : '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 9v6M18 9a9 9 0 0 1-9 9"/></svg>') + '<span aria-hidden="true">GitHub</span>';
    bar.insertBefore(a, bar.firstChild);
  }
  const vst = document.createElement('style');
  vst.textContent = `.lk-demo-ver{margin:14px auto 20px;width:fit-content;max-width:calc(100% - 24px);box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;padding:6px 12px;border-radius:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(15,23,42,.11);box-shadow:0 2px 10px rgba(15,23,42,.06);font:500 11px/1.35 system-ui,-apple-system,sans-serif;color:#334155;text-align:center}
  :root[data-theme="dark"] .lk-demo-ver{background:rgba(20,26,38,.88);border-color:rgba(255,255,255,.14);color:#cbd5e1}
  .lk-demo-ver .lk-demo-sw{color:var(--v2-accent,#2563eb);font-weight:600;text-decoration:none;padding:3px 8px;border-radius:999px;background:rgba(37,99,235,.1);white-space:nowrap}
  .lk-demo-ver .lk-demo-sw:hover{background:rgba(37,99,235,.18)}
  .lk-demo-ver .lk-demo-link{color:inherit;text-decoration:underline;text-underline-offset:2px}
  .lk-demo-ver .lk-demo-sep{opacity:.45}
  @media (max-width:767px){.lk-demo-ver{margin:12px auto 96px;font-size:10.5px;padding:6px 10px}}`;
  document.head.appendChild(vst);
  const pill = document.createElement('footer');
  pill.className = 'lk-demo-ver';
  pill.setAttribute('aria-label', 'Demo version and attribution');
  pill.innerHTML = '<span><b>Demo: v2.0.0</b></span><a class="lk-demo-sw" href="./v1.0.6/">Switch to v1.0.6</a><span class="lk-demo-sep" aria-hidden="true">·</span><span>Modified fork · Based on <a class="lk-demo-link" href="https://github.com/TheRohit/lookout" target="_blank" rel="noopener">lookout by Rohit Meshram</a> · <a class="lk-demo-link" href="./LICENSE" target="_blank" rel="noopener">LICENSE</a></span>';
  (document.querySelector('.app') || document.body).appendChild(pill);
});
})();
