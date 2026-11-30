/* AlphaPad V1 · desktop shell: left nav, wide content, right rail with the morning */
var SHELL = (function () {
  var NAV = [['today', 'Today', '#today'], ['markets', 'Markets', '#markets/indices'], ['ideas', 'Ideas', '#ideas/calls'], ['journal', 'Journal', '#journal'], ['you', 'You', '#you']];
  var EXT = [['Trade Calls', AP.dev.calls], ['Baskets', AP.dev.baskets], ['Option Studio', AP.dev.option], ['Risk Studio', AP.dev.risk], ['LMS', AP.dev.lms]];
  function rail() {
    return APV1.morningCard() + '<section class="card"><div class="hd"><h2>Season</h2><span class="sp"></span><a class="lk" href="#rewards">Rewards →</a></div><div class="kv">' +
      '<div><small>Points</small><b>' + APV1.season() + '</b></div><div><small>Free days</small><b>' + APV1.freeDays() + ' of 7</b></div></div></section>' +
      '<p class="fine">Data: NSE, BSE, MCX, SEBI, RBI, MoSPI, AMFI. <a href="#sources">All sources</a></p>';
  }
  function mount(html, nav, inApp) {
    var app = document.getElementById('app');
    if (!inApp) { document.body.className = 'pub'; app.innerHTML = html; return; }
    document.body.className = 'in';
    var u = APV1.user() || {};
    var side = '<aside class="dnav"><a class="brand" href="#today">' + APV1.LOGO + '<span>AlphaPad</span></a><nav aria-label="Main">' +
      NAV.map(function (n) { return '<a href="' + n[2] + '" class="' + (n[0] === nav ? 'on' : '') + '"' + (n[0] === nav ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '</nav><div class="ext"><span class="eyebrow">On AlphaPad</span>' + EXT.map(function (e) { return '<a href="' + e[1] + '" target="_blank" rel="noopener">' + e[0] + ' ↗</a>'; }).join('') + '</div>' +
      '<a class="me" href="#you"><span class="av">' + APV1.esc((u.name || 'T').charAt(0).toUpperCase()) + '</span><span>' + APV1.esc(u.name || 'Trader') + '<small>🔥 ' + APV1.streak() + '-day streak</small></span></a></aside>';
    var wide = nav === 'today';
    app.innerHTML = side + '<main class="dmain' + (wide ? ' today' : '') + '"><div class="dcol">' + html + '</div>' + (wide ? '' : '<aside class="drail" id="rail">' + rail() + '</aside>') + '</main>';
  }
  function refreshRail() { var r = document.getElementById('rail'); if (r) r.innerHTML = rail(); }
  function tabs(sec, list, sub) {
    return '<div class="ttabs" role="tablist">' + list.map(function (t) { return '<a role="tab" href="#' + sec + '/' + t[0] + '" aria-selected="' + (t[0] === sub) + '">' + t[1] + '</a>'; }).join('') + '</div>';
  }
  function todayLayout(p) {
    return '<div class="tgrid"><div class="ta">' + p.brief + p.tiles + p.stories + p.hits + '</div><div class="tb">' + p.morning + p.learn + p.calls + p.invest + p.day + '</div></div>';
  }
  return { mount: mount, tabs: tabs, todayLayout: todayLayout, refreshRail: refreshRail };
})();
