/* AlphaPad V1 · Option Studio (Nifty chain + strategies) and Risk Studio inside the app.
   Full-screen panel: Back and Close stay fixed at the top, only the middle scrolls. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AP = { dev: { option: 'https://dev.alphapad.in/option-studio', risk: 'https://dev.alphapad.in/risk-calculator' } };
  var OCH={u:'NIFTY',exp:'23 Nov 2026',spot:25514.30,chg:'+286.35 (+1.14%)',lot:65,asof:'19 Nov 2026',rows:[[24500,1054.00,40.98,19.57,4.20,-58.42,33,228],[24550,985.95,39.94,9.78,4.80,-59.66,1,36],[24600,950.75,44.94,9.41,4.95,-65.26,11,92],[24650,900.60,48.69,9.01,5.05,-71.23,1,53],[24700,855.75,53.57,17.34,5.90,-72.69,8,116],[24750,805.45,54.66,16.49,6.35,-75.99,1,37],[24800,750.65,59.64,8.22,7.10,-78.25,10,130],[24850,706.05,64.01,15.22,7.90,-80.20,2,58],[24900,660.90,69.96,15.52,9.30,-80.98,13,120],[24950,609.45,75.23,14.60,11.10,-81.36,2,58],[25000,563.00,80.30,14.53,13.80,-80.90,53,270],[25050,515.15,84.77,14.10,16.55,-80.98,5,51],[25100,465.30,90.07,13.44,20.40,-80.42,25,142],[25150,425.55,97.98,13.72,24.75,-79.95,12,82],[25200,380.05,104.00,13.41,31.35,-78.42,57,197],[25250,338.95,109.94,13.30,39.00,-77.06,24,92],[25300,298.40,115.92,13.12,48.50,-75.42,87,210],[25350,260.10,121.74,12.94,59.45,-73.59,25,116],[25400,225.00,126.81,12.85,73.60,-71.47,82,143],[25450,192.50,131.51,12.79,90.60,-68.97,36,47],[25500,162.00,135.29,12.70,110.65,-66.28,165,135],[25550,135.85,137.92,12.72,134.35,-63.28,53,16],[25600,111.70,136.90,12.64,160.00,-60.73,102,23],[25650,91.00,136.67,12.57,188.10,-57.77,36,4],[25700,72.35,128.96,12.54,220.80,-55.04,103,10],[25750,57.10,122.61,12.49,255.00,-52.23,32,2],[25800,45.35,114.93,12.56,292.90,-49.57,96,8],[25850,35.00,100.57,12.57,332.75,-46.91,30,1],[25900,26.25,82.29,12.80,377.75,-43.64,79,1],[25950,19.95,64.20,12.72,419.45,-42.71,51,0],[26000,15.20,50.50,12.68,463.10,-39.94,283,26],[26050,11.40,31.79,14.70,527.90,-35.60,35,0],[26100,8.65,14.57,13.39,559.85,-35.77,75,1],[26150,6.80,5.43,16.02,627.95,-32.05,21,0],[26200,5.30,-6.19,14.28,658.00,-32.23,85,0],[26250,3.75,-24.24,17.00,725.90,-27.56,21,0],[26300,3.40,-23.60,17.15,770.00,-27.84,65,1],[26350,2.95,-25.32,24.49,900.00,-10.09,17,0],[26400,2.50,-29.58,15.13,851.40,-23.28,85,0],[26450,1.90,-37.70,35.92,1165.40,0.00,16,0],[26500,1.85,-36.21,17.37,955.00,-24.49,191,4]]};
  var OSTR = [
    { n: 'Bull Call Spread', tag: 'Bullish pick', d: 'Defined-risk debit spread · Hedged upside', sc: 84, legs: [['B', 'ATM CE'], ['S', 'OTM CE']], mp: '₹11,450', ml: '₹7,300', pr: 54, why: ['Every short leg is covered by a protective long leg', 'Rolls to the next expiry when 4 or fewer days are left, to avoid gamma traps'] },
    { n: 'Iron Condor', tag: 'Range-bound pick', d: '4-leg credit spread · Positive theta decay', sc: 88, legs: [['B', 'OTM PE'], ['S', 'PE'], ['S', 'CE'], ['B', 'OTM CE']], mp: '₹9,200', ml: '₹9,550', pr: 66, why: ['Collects net credit while the outer wings cap the maximum loss', 'Earns daily time decay inside the expected ±1 SD zone'] },
    { n: 'Bear Put Spread', tag: 'Downside hedge', d: 'Defined-risk bearish spread · Capped cost', sc: 81, legs: [['B', 'ATM PE'], ['S', 'OTM PE']], mp: '₹13,125', ml: '₹5,625', pr: 51, why: ['The short OTM put offsets time decay and lowers the breakeven', '1 : 2.33 risk-to-reward on a pullback target'] }];
  var OTPL = [['NIFTY', '+2.5%', 'Nifty Upside Spread', 'Defined risk', 'u'], ['NIFTY', 'Flat', 'Nifty Range-Bound Decay', 'Short-premium wings', ''], ['BANKNIFTY', '−2.5%', 'BankNifty Pullback Hedge', 'Bearish spread', 'd'], ['RELIANCE', '+4%', 'Reliance Breakout Setup', 'Rising IV', 'u']];

  /* ---------- the full-screen panel ---------- */
  var last = null;
  function openFS(title, sub, seg, body, foot, after) {
    closeFS(true); last = document.activeElement;
    var w = document.createElement('div'); w.className = 'fsw'; w.id = 'fs';
    w.innerHTML = '<div class="fsp" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header class="fsh"><button type="button" class="fsb" data-fsx aria-label="Back">‹</button><div class="fst"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><button type="button" class="fsb" data-fsx aria-label="Close">✕</button></header>' +
      (seg ? '<div class="seg fsseg" role="group" aria-label="View">' + seg + '</div>' : '') + '<div class="fsm" id="fsM">' + body + '</div>' + (foot ? '<a class="fsf" href="' + foot[0] + '" target="_blank" rel="noopener">' + esc(foot[1]) + '</a>' : '') + '</div>';
    document.body.appendChild(w); document.body.classList.add('noscroll');
    requestAnimationFrame(function () { w.classList.add('on'); });
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('[data-fsx]')) closeFS(); });
    if (after) after($('#fsM', w), w);
    setTimeout(function () { var b = $('[data-fsx]', w); if (b) b.focus(); }, 60);
  }
  function closeFS(now) {
    var w = $('#fs'); if (!w) return;
    document.body.classList.remove('noscroll');
    if (now) { w.remove(); return; }
    w.classList.remove('on'); setTimeout(function () { w.remove(); }, 260);
    if (last && last.focus) last.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeFS(); });
  window.addEventListener('hashchange', function () { closeFS(true); });

  /* ---------- Option Studio: chain and strategies ---------- */
  var f2 = function (v) { return v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  function chain() {
    var R = OCH.rows, mc = Math.max.apply(null, R.map(function (r) { return r[6]; })), mpo = Math.max.apply(null, R.map(function (r) { return r[7]; })), sp = OCH.spot;
    var pc = function (v) { return '<small>' + (v > 0 ? '▲ +' : v < 0 ? '▼ −' : '') + Math.abs(v).toFixed(2) + '%</small>'; };
    var put = false, out = '';
    R.forEach(function (r) {
      if (!put && r[0] > sp) { put = true; out += '<div class="ocs" id="ocSpot"><span>' + OCH.u + ' ' + f2(sp) + '</span><em>' + OCH.chg + '</em></div>'; }
      out += '<div class="ocr' + (r[0] < sp ? ' citm' : ' pitm') + (Math.abs(r[0] - sp) < 50 ? ' atm' : '') + '"><div class="occ"><span class="ocv"><b>' + f2(r[1]) + '</b>' + pc(r[2]) + '</span><i class="ocb c" style="width:' + (r[6] / mc * 100).toFixed(0) + '%"></i></div>' +
        '<div class="ock"><b>' + r[0] + '</b><small>IV ' + r[3].toFixed(1) + '</small></div><div class="ocp"><i class="ocb p" style="width:' + (r[7] / mpo * 100).toFixed(0) + '%"></i><span class="ocv"><b>' + f2(r[4]) + '</b>' + pc(r[5]) + '</span></div></div>';
    });
    return '<div class="och"><span>Call LTP · OI</span><span>Strike</span><span>OI · Put LTP</span></div><div class="ocl">' + out + '</div>' +
      '<p class="ocn">Expiry ' + OCH.exp + ' · lot ' + OCH.lot + '. Shaded cells are in the money; bars show open interest, longest = most (calls grey, puts teal). Snapshot from AlphaPad Option Studio on ' + OCH.asof + ', priced from the NSE option chain.</p>';
  }
  function strats() {
    return '<p class="ocn" style="margin-top:4px">Ranked, defined-risk setups. Every short leg is hedged with a long one.</p>' +
      OSTR.map(function (x) {
        return '<div class="osc"><div class="osh"><span><small>' + x.tag + '</small><b>' + x.n + '</b><em>' + x.d + '</em></span><span class="oss" aria-label="Score ' + x.sc + ' of 100"><b>' + x.sc + '</b><small>score</small></span></div>' +
          '<div class="osl">' + x.legs.map(function (l) { return '<span class="' + (l[0] === 'B' ? 'b' : 's') + '"><i>' + l[0] + '</i>' + l[1] + '</span>'; }).join('') + '</div>' +
          '<div class="osm"><span><small>Max profit</small><b>' + x.mp + '</b></span><span><small>Max loss</small><b>' + x.ml + '</b></span><span><small>Probability</small><b>' + x.pr + '%</b></span></div>' +
          '<ul class="osw">' + x.why.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>';
      }).join('') +
      '<div class="hd" style="margin-top:20px"><h2>One-tap templates</h2><span class="sp"></span><small class="muted">opens in Option Studio</small></div><div class="otp">' + OTPL.map(function (t) {
        return '<a class="otc" href="' + AP.dev.option + '" target="_blank" rel="noopener"><span><small>' + t[0] + '</small><em>' + (t[4] === 'u' ? '▲ ' : t[4] === 'd' ? '▼ ' : '') + t[1] + '</em></span><b>' + t[2] + '</b><small>' + t[3] + '</small></a>';
      }).join('') + '</div>' +
      '<p class="ocn">Figures are samples from AlphaPad Option Studio: model estimates on Black-Scholes assumptions. Real results and broker margins will differ. Research by the AlphaPad desk, not a recommendation to trade.</p>';
  }
  var seg = 'chain';
  function segHTML() { return [['chain', 'Option chain'], ['strat', 'Strategies']].map(function (b) { return '<button type="button" data-och="' + b[0] + '" aria-pressed="' + (seg === b[0]) + '">' + b[1] + '</button>'; }).join(''); }
  function fill(m) {
    m.innerHTML = seg === 'chain' ? chain() : strats(); m.scrollTop = 0;
    if (seg === 'chain') requestAnimationFrame(function () { var s = $('#ocSpot', m); if (s) m.scrollTop = s.offsetTop - m.clientHeight / 2; });
  }
  function openChain(s) {
    seg = s || 'chain';
    openFS('Option Studio', 'Nifty · expiry ' + OCH.exp + ' · snapshot ' + OCH.asof, segHTML(), '', [AP.dev.option, 'Full Option Studio: build, payoff, Greeks ↗'], function (m, w) {
      fill(m);
      w.addEventListener('click', function (e) { var b = e.target.closest('[data-och]'); if (!b) return; seg = b.dataset.och; $$('[data-och]', w).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); fill(m); });
    });
  }

  /* ---------- Risk Studio: size a trade from what you are willing to lose ---------- */
  var RS = { cap: 100000, risk: 1, alloc: 25, side: 'long', en: 1000, sl: 950 };
  try { var sv = JSON.parse(localStorage.getItem('apv1-rs')); if (sv) RS = Object.assign(RS, sv); } catch (e) {}
  function save() { try { localStorage.setItem('apv1-rs', JSON.stringify({ cap: RS.cap, risk: RS.risk, alloc: RS.alloc })); } catch (e) {} }
  var rupee = function (v) { return '₹' + Math.round(v).toLocaleString('en-IN'); };
  function rsOut() {
    var r = RS, d = r.side === 'long' ? r.en - r.sl : r.sl - r.en, ra = r.cap * r.risk / 100, ok = r.en > 0 && r.sl > 0 && d > 0;
    if (!ok) return '<div class="rso bad">' + (r.en > 0 && r.sl > 0 ? 'For a ' + r.side + ' trade the stop-loss must be ' + (r.side === 'long' ? 'below' : 'above') + ' the entry.' : 'Enter an entry price and a stop-loss to size the trade.') + '</div>';
    var qr = Math.floor(ra / d), qa = Math.floor(r.cap * r.alloc / 100 / r.en), q = Math.max(0, Math.min(qr, qa)), cap = q * r.en, loss = q * d, capped = qa < qr, sg = r.side === 'long' ? 1 : -1;
    return '<div class="rso"><div class="rsq"><small>Quantity to ' + (r.side === 'long' ? 'buy' : 'sell') + '</small><b>' + q.toLocaleString('en-IN') + '</b><em>' + (capped ? 'Capped by your ' + r.alloc + '% max allocation' : 'Set by your ' + r.risk + '% risk per trade') + '</em></div>' +
      '<div class="rsg"><span><small>Capital deployed</small><b>' + rupee(cap) + '</b><em>' + (cap / r.cap * 100).toFixed(1) + '% of capital</em></span><span><small>Max loss at stop</small><b>' + rupee(loss) + '</b><em>' + (loss / r.cap * 100).toFixed(2) + '% of capital</em></span></div>' +
      '<div class="rsd"><span>Stop distance</span><b>₹' + d.toFixed(2) + ' · ' + (d / r.en * 100).toFixed(2) + '%</b></div>' +
      '<div class="rst">' + [1, 2, 3].map(function (k) { return '<span><small>' + k + 'R target</small><b>₹' + (r.en + sg * d * k).toFixed(2) + '</b><em>+' + rupee(q * d * k) + '</em></span>'; }).join('') + '</div></div>';
  }
  function rsForm(name) {
    var r = RS, inp = function (n, l, v, st, suf) { return '<label class="rsf"><span>' + l + '</span><span class="rsi">' + (suf === '₹' ? '<i>₹</i>' : '') + '<input type="number" inputmode="decimal" name="' + n + '" value="' + v + '" step="' + st + '" min="0">' + (suf === '%' ? '<i>%</i>' : '') + '</span></label>'; };
    return (name ? '<p class="ocn" style="margin:0 2px 10px">Prefilled from the ' + esc(name) + ' call. Change anything.</p>' : '') +
      '<div class="rsc"><div class="rsh"><b>1 · Your account</b></div>' + inp('cap', 'Trading capital', r.cap, 1000, '₹') +
      '<div class="rsh"><b>2 · Risk</b><span class="rsq2">' + [0.5, 1, 1.5, 2].map(function (v) { return '<button type="button" data-rsr="' + v + '" aria-pressed="' + (r.risk === v) + '">' + v + '%</button>'; }).join('') + '</span></div>' +
      '<div class="rs2">' + inp('risk', 'Risk per trade', r.risk, 0.1, '%') + inp('alloc', 'Max allocation', r.alloc, 1, '%') + '</div>' +
      '<div class="rsh"><b>3 · Trade</b><span class="seg rsside">' + [['long', 'Long'], ['short', 'Short']].map(function (b) { return '<button type="button" data-rss="' + b[0] + '" aria-pressed="' + (r.side === b[0]) + '">' + b[1] + '</button>'; }).join('') + '</span></div>' +
      '<div class="rs2">' + inp('en', 'Entry price', r.en, 0.05, '₹') + inp('sl', 'Stop-loss', r.sl, 0.05, '₹') + '</div></div><div id="rsOut">' + rsOut() + '</div>' +
      '<p class="ocn">Quantity = (capital × risk %) ÷ stop distance, capped so the position stays within your max allocation. Brokerage, STT and charges are not included. A sizing aid, not advice. Your capital and risk settings stay on this device.</p>';
  }
  function openRisk(pre) {
    if (pre) { RS.side = pre.side; RS.en = pre.en; RS.sl = pre.sl; }
    openFS('Risk Studio', 'Size every trade from what you are willing to lose', '', rsForm(pre && pre.name), [AP.dev.risk, 'Full Risk Studio on AlphaPad ↗'], function (m) {
      m.addEventListener('input', function (e) {
        var f = e.target; if (!f.name || !(f.name in RS)) return; RS[f.name] = parseFloat(f.value) || 0;
        if (f.name === 'risk') $$('[data-rsr]', m).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.rsr === RS.risk)); });
        $('#rsOut', m).innerHTML = rsOut(); save();
      });
      m.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rsr],[data-rss]'); if (!b) return;
        if (b.dataset.rsr) { RS.risk = +b.dataset.rsr; $('[name=risk]', m).value = RS.risk; $$('[data-rsr]', m).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
        else { RS.side = b.dataset.rss; $$('[data-rss]', m).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
        $('#rsOut', m).innerHTML = rsOut(); save();
      });
    });
  }

  /* ---------- entry points: any element with data-act="chain" / "risk" ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act="chain"],[data-act="risk"]'); if (!t) return;
    e.preventDefault();
    if (t.dataset.act === 'chain') openChain(t.dataset.seg);
    else openRisk(t.dataset.en ? { side: t.dataset.side || 'long', en: +t.dataset.en, sl: +t.dataset.sl, name: t.dataset.name } : null);
  });
  window.APSTUDIO = { openChain: openChain, openRisk: openRisk };
})();
