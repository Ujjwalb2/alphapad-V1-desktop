/* AlphaPad V1 · desktop shell: left nav, ticker on top, wide content, right rail with the morning, brief player at the bottom */
var SHELL = (function () {
  var I = function (p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; };
  var NAV = [
    ['today', 'Today', '#today', '<path d="M4 11l8-7 8 7v9H4z"/>'],
    ['markets', 'Markets', '#markets/indices', '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'],
    ['funds', 'Mutual funds', '#invest/mf', '<circle cx="12" cy="12" r="8"/><path d="M12 4v8l6 4"/>'],
    ['ipos', 'IPOs', '#invest/ipo', '<path d="M5 20V9l7-5 7 5v11zM9 20v-6h6v6"/>'],
    ['ideas', 'Ideas', '#ideas/calls', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],
    ['journal', 'Journal', '#journal', '<path d="M6 3h11a1 1 0 0 1 1 1v17H7a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6"/>'],
    ['rewards', 'Rewards', '#rewards', '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'],
    ['you', 'You', '#you', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>']];
  var EXT = [['Trade Calls', AP.dev.calls], ['Baskets', AP.dev.baskets], ['Option Studio', AP.dev.option], ['Risk Studio', AP.dev.risk], ['LMS', AP.dev.lms]];
  function rail() {
    return APV1.morningCard() + '<section class="card"><div class="hd"><h2>Season</h2><span class="sp"></span><a class="lk" href="#rewards">Rewards →</a></div><div class="kv">' +
      '<div><small>Points</small><b>' + APV1.season() + '</b></div><div><small>Free days</small><b>' + APV1.freeDays() + ' of 7</b></div><div><small>Rank</small><b>#' + APV1.rank() + '</b></div></div></section>' +
      '<p class="fine">Data: NSE, BSE, MCX, SEBI, RBI, MoSPI, AMFI. <a href="#sources">All sources</a></p>';
  }
  function mount(html, nav, inApp) {
    var app = document.getElementById('app');
    if (!inApp) { document.body.className = 'pub'; app.innerHTML = html; return; }
    document.body.className = 'in';
    var u = APV1.user() || {};
    var side = '<aside class="dnav"><a class="brand" href="#today">' + APV1.WORD + '</a><nav aria-label="Main">' +
      NAV.map(function (n) { return '<a href="' + n[2] + '" class="' + (n[0] === nav ? 'on' : '') + '"' + (n[0] === nav ? ' aria-current="page"' : '') + '>' + I(n[3]) + '<span>' + n[1] + '</span></a>'; }).join('') +
      '</nav><div class="ext"><span class="eyebrow">On AlphaPad</span>' + EXT.map(function (e) { return '<a href="' + e[1] + '" target="_blank" rel="noopener">' + e[0] + ' ↗</a>'; }).join('') + '</div>' +
      '<a class="me" href="#you"><span class="av">' + APV1.esc((u.name || 'T').charAt(0).toUpperCase()) + '</span><span>' + APV1.esc(u.name || 'Trader') + '<small>🔥 ' + APV1.streak() + '-day streak</small></span></a></aside>';
    var wide = nav === 'today', r = APV1.route().a;
    app.innerHTML = side + '<div class="dwrap">' + APV1.ticker() + '<main class="dmain' + (wide ? ' today' : '') + '"><div class="dcol">' + html + '</div>' + (wide ? '' : '<aside class="drail" id="rail">' + rail() + '</aside>') + '</main>' +
      (r === 'listen' ? '' : '<div class="dmini">' + APV1.miniPlayer() + '</div>') + '</div>';
  }
  function refreshRail() { var r = document.getElementById('rail'); if (r) r.innerHTML = rail(); }
  function tabs(sec, list, sub) {
    return '<div class="ttabs" role="tablist">' + list.map(function (t) { return '<a role="tab" href="#' + sec + '/' + t[0] + '" aria-selected="' + (t[0] === sub) + '">' + t[1] + '</a>'; }).join('') + '</div>';
  }
  function todayLayout(p) {
    return '<div class="tgrid"><div class="ta">' + p.brief + p.tiles + p.stories + p.hits + '</div><div class="tb">' + p.morning + p.calls + p.learn + p.invest + p.day + '</div></div>';
  }
  return { app: 'idea-b.html', mount: mount, tabs: tabs, todayLayout: todayLayout, refreshRail: refreshRail };
})();
