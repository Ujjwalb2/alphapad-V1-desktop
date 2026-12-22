# AlphaPad V1 · Desktop

The AlphaPad UI we built earlier (the Idea B pages with a left sidebar), behind the V1 landing, sign-up and setup.

## Flow

1. `index.html`: landing (with the market ticker), sign up or log in with a mobile number and a 6-digit code (any 6 digits in this prototype), then 3 setup questions asked once.
2. After setup you land in the app: `idea-b.html` (Today), with the Dashboard, Journal and the full brief one click away in the sidebar. Logging back in with the same number skips setup. Log out is in the sidebar.
3. Every app page sends you back to `index.html` if you are not signed in.

## In V1

- Sidebar (» pins it open, « shrinks it to icons that open on hover): Today, Dashboard, Trade calls, Baskets, Option chain and Risk Studio (open inside the app), Today’s brief, Mutual funds, IPOs, Learn, Journal, Rewards; links to Backtesting, Option Studio and LMS.
- Trade calls (`trade-calls.html`): every active call with entry, target, stop loss, progress to target, the reason, Size this trade (Risk Studio in the app); filters by type; the closed-call track record.
- Baskets (`baskets.html`): the research baskets with 1-year return, risk, minimum, structure score, a side-by-side return chart and how baskets work.
- IPOs (`ipos.html`): filter by Open now, Opening soon, Listing soon, Recently listed; each IPO's AlphaPad score ring, dates, facts, score breakdown, what looks good and what to watch; the listed-IPO track record.
- Mutual funds (`mutual-funds.html`): top Flexi Cap funds with 1Y/3Y/5Y returns, Plan a goal (8 goals with a monthly SIP planner), SIP calculator with a growth chart, a 25-year comparison, and Start a SIP (Springpad, AMFI ARN-256518).
- Today: date hero, Listen, index tiles with sparklines, Coming up today, Spotlight (trade call, option chain, FII short covering, breadth, IPO), streak card.
- Dashboard: Good morning, Trade calls, Markets, F&O levels, Today, Learning, Baskets, Journal, What’s happening, with screen presets.
- Brief player on every page; rewards panel (market-day streak and the 8 badges from the Badges sheet); a ✓ Done for today button after Learn; share cards (profile, badge, learning).

Not in V1 (launch with the Screener in V1.1): Stock of the day, Movers, the market scan, Screener, streak freezes, the Pro lock.

The brief, its audio (re-recorded, 3:49, in 10 chapters: Opening, Markets, the 5 top stories, Today, Term of the day, Sign-off) and all market facts use only NSE, BSE, MCX, SEBI, RBI, MoSPI and AMFI. Data is the Wednesday 11 Nov 2026 snapshot; IPOs are samples.

## Sources

Market facts come only from exchanges, regulators and government bodies. No broker notes, news sites or blogs. Every card in the app links to its source; the full list is at `#sources`.

| Org | Source | What we take | Updated |
|---|---|---|---|
| NSE | [Daily index closing values](https://www.nseindia.com/reports-indices-historical-index-data) | Nifty 50, Nifty Bank, Nifty PSU Bank, Midcap 100, Smallcap 100 | Every trading day after 3:30 pm |
| NSE | [India VIX](https://www.nseindia.com/reports-indices-historical-vix) | Expected 30-day volatility of the Nifty | Every trading day after close |
| BSE | [BSE index closing values (Sensex, MidCap, SmallCap)](https://www.bseindia.com/indices/IndexArchiveData.html) | S&P BSE Sensex close and change | Every trading day after close |
| NSE | [FII/FPI and DII trading activity (provisional)](https://www.nseindia.com/reports/fii-dii) | Net buying or selling by foreign and domestic institutions in the cash market | Every trading day, evening |
| NSE | [Participant-wise open interest](https://www.nseindia.com/all-reports-derivatives) | Index futures positions held by FIIs, clients, DIIs and proprietary traders | Every trading day after close |
| NSE | [F&O bhavcopy](https://www.nseindia.com/all-reports-derivatives) | Open interest by strike, put-call ratio, max pain | Every trading day after close |
| BSE | [Derivatives bhavcopy](https://www.bseindia.com/markets/marketinfo/bhavcopy) | Sensex options open interest by strike, for max pain | Every trading day after close |
| NSE | [Bulk and block deals](https://www.nseindia.com/report-detail/display-bulk-and-block-deals) | Large trades by funds, promoters and traders | Every trading day after 5 pm |
| NSE | [Corporate announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements) | Company filings: results, orders, management changes, regulatory notices | Through the day |
| BSE | [Corporate announcements](https://www.bseindia.com/corporates/ann.html) | Backup for company filings, and BSE-only companies | Through the day |
| NSE | [Exchange circulars](https://www.nseindia.com/resources/exchange-communication-circulars) | Lot size changes, F&O contract changes, trading rules | As issued |
| NSE | [Trading holidays and expiry calendar](https://www.nseindia.com/resources/exchange-communication-holidays) | Market holidays and F&O expiry days | Yearly, with updates |
| BSE | [Sensex derivatives expiry calendar](https://www.bseindia.com/markets/Derivatives/DeriReports/DeriExpiryCalendar.aspx) | Sensex weekly and monthly expiry days | Yearly, with updates |
| MCX | [MCX bhavcopy](https://www.mcxindia.com/market-data/bhavcopy) | Gold and silver futures settlement prices | Every trading day after close |
| RBI | [Monetary policy and press releases](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx) | Repo rate decisions and the policy calendar | As announced |
| MoSPI | [Release calendar: CPI inflation and GDP](https://www.mospi.gov.in/release-calendar) | Official dates and numbers for inflation and growth | Monthly and quarterly |
| SEBI | [Offer documents (DRHP and RHP)](https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10) | IPO facts: issue size, objects of the issue, financials, risks | As filed |
| NSE | [Public issues: current and upcoming](https://www.nseindia.com/market-data/all-upcoming-issues-ipo) | IPO dates, price band, lot size, live subscription | Through the issue |
| BSE | [Public issues](https://www.bseindia.com/publicissue.html) | Backup for IPO dates and subscription | Through the issue |
| AMFI | [Daily NAV of every mutual fund scheme](https://www.amfiindia.com/net-asset-value) | NAVs used to work out fund returns | Every business day, by 11 pm |
| SEBI | [SEBI investor education](https://investor.sebi.gov.in/) | Plain definitions behind the Learn ideas | Reference |
| AlphaPad | [AlphaPad research desk](https://dev.alphapad.in/dashboard) | Trade calls, baskets and the IPO score. Our own research, labelled as ours | As published |
| AlphaPad | AlphaPad editorial desk | Plain-language brief and Learn ideas, written only from the sources above | Every trading day before 8 am |
| You | Your activity in AlphaPad | Streak, mornings done, ideas learned and badges | Live |
| You | Your broker (read-only) | Your own trades for the Journal, fetched with your permission | After each trading day |

Prototype data: a snapshot of the Wednesday 11 Nov 2026 close (company filings from 13 Nov). IPOs are sample issues.

AlphaPad is for education and information. Nothing here is a recommendation to buy or sell.
