# Pre-release checklist

Everything under "Content" and "Launch" must be done before `athar.ghaytcharity.com`
points at the new site. Tick items as they land; add the commit or date.

## Content (needs the association)

- [ ] **Bank details.** Account number, bank name, bank code, IBAN and SWIFT/BIC are
      `null` (shown as "coming soon", no copy button) in `src/data/bank.js`. Every
      "donate" button leads here. `tests/bank.spec.js` checks the IBAN checksum, the
      24-digit RIB (and that it matches the IBAN) and the SWIFT format once set.
      _IBAN and SWIFT rows added 2026-12-01; values pending._
- [ ] **Phone number.** `+21251515324` has 8 digits after +212; Moroccan numbers have 9,
      so the `tel:` link fails. Fix `phone` in `src/data/contact.js`.
- [ ] **WhatsApp number for receipts.** Set `whatsapp` in `src/data/contact.js`
      (international form, no "+"). That turns on the "send your transfer receipt on
      WhatsApp" button under the bank details, in all three languages.
- [ ] **Email.** `contact@ghayt.org` is on a different domain than the site. Confirm it
      receives mail (`src/data/contact.js`).
- [ ] **Donate-section buttons.** "أرغب في دعم الحملة إعلاميا" and "أريد المساهمة بوسيلة
      أخرى" scroll to the contact details for now. Decide where each should go (e.g. a
      WhatsApp chat with a prefilled message once the number is right).
- [ ] **About page facts** (`/about/`, `src/feature/about/index.jsx`): legal status,
      registration number, founding date, registered office, team (names, roles,
      photos), past projects. Empty fields show "coming soon".
- [x] **Cost gap.** The ~27,000–29,000 left after the well goes to food baskets
      (qoffa); the cost section now lists them and shows the 145,000 total. 2026-12-01
- [ ] **Translation review.** English and French were drafted by Claude: page text in
      `src/i18n/messages/en.js` and `fr.js`, video subtitles in
      `athar-videos/site-cut/narrated/build.py` (`EN`, `FR`). A fluent reader should check
      both before launch, using the side-by-side sheet:
      https://claude.ai/artifact/6QAb8FrihcxU8jdz2yGKMP (share it from that page).
- [x] **Campaign amount.** Goal 145,000 MAD, 90,000 raised (2026-12-01). Keep
      `raised` and `updated` in `src/data/campaign.js` current; the countdown to
      `deadline` (25 Dec) updates by itself.

## Operations (after launch)

- **Raised amount.** Edit `raised` and `updated` in `src/data/campaign.js`, commit,
  push to `main`; Cloudflare deploys in about a minute. Stale numbers are the most
  visible risk: agree who does it and how often (suggested: every two days, and the
  day a large gift lands).
- **After 25 December** the page says the campaign has ended (computed in the
  browser). The page description, share text and link-preview images switch to
  their "ended" versions at build time; `.github/workflows/rebuild-after-deadline.yml`
  pushes an empty commit to `main` on 26 Dec to rebuild. The ended text is a
  generic thank-you: replace it with results (amount raised, drilling date) when
  known.
- **Goal reached** (`raised >= goal`) swaps "still needed" for "goal reached".
- **Link previews** are cached by WhatsApp and Facebook. After changing `og*.jpg`
  (`node scripts/og.js`) re-scrape in the Facebook Sharing Debugger.

## Launch

- [ ] Merge `staging` into `main` (production deploy on Cloudflare Workers).
- [ ] Cloudflare: Worker → Settings → Domains & Routes → add `athar.ghaytcharity.com`.
- [ ] Check `robots.txt` on the domain: Cloudflare's managed robots.txt may replace or
      prepend to ours (Security → Bots).
- [ ] Smoke tests against the live domain:
      `BASE_URL=https://athar.ghaytcharity.com yarn test` and
      `BASE_URL=https://athar.ghaytcharity.com node scripts/lighthouse.js`
- [ ] Delete the Netlify site `athar-ghaytcharity` and remove `netlify.toml`.
- [ ] Disconnect the Vercel project so pushes stop building there.
- [ ] Enable Cloudflare Web Analytics (visits, referrers, countries, devices, page
      speed; no cookies). Click tracking is deferred.

## Improvements from the 2026-12-01 audit

- [x] **Donation confirmation.** WhatsApp receipt button built, hidden until the
      number is set (see Content). 2026-12-01
- [x] **Trust signals.** Separate About page with legal status, team and past
      projects; facts pending (see Content). 2026-12-01
- [x] **What an amount achieves.** Cost section with an isometric well diagram and
      "350 MAD = one metre of drilling". 2026-12-01
- [ ] **Card or online payment.** Deferred (tight timeline).
- [x] **International transfer fields** (IBAN, SWIFT) added; values pending. 2026-12-01
- [x] **Progress freshness.** "Last updated 29 Nov" and a many-donors hint (no count,
      by decision). 2026-12-01
- [x] **Deadline.** 25 December with a days-left count in the hero, donate section,
      share text, page description and video end card. 2026-12-01
- [ ] **Click tracking.** Deferred; Cloudflare Web Analytics first (see Launch).
- [ ] **Video transcript** below the player (accessibility, search). Subtitles exist in
      `athar-videos/site-cut/narrated/subtitles.{ar,en,fr}.srt`.
- [x] **Unused JS.** Headless UI replaced by a native `<dialog>`; Lighthouse finds no
      unused CSS. The remaining ~37 KB "unused" estimate is mostly the two languages a
      page doesn't show (~10 KB gzipped); not worth splitting. 2026-12-01

## From the 2026-12-02 review

- [x] Menu opens before the JavaScript loads (declarative `command`). 2026-12-02
- [x] Copy buttons fall back when clipboard access is denied. 2026-12-02
- [x] Ended and goal-reached states; frozen-clock tests in CI. 2026-12-02
- [x] Link-preview image per language with the title on it (`scripts/og.js`). 2026-12-02
- [x] Mobile Lighthouse budgets in CI (`scripts/lighthouse.js`). 2026-12-02
- [x] **Text-only zoom at 200%** (Android text size): phones show the logo's
      arch only and the header donate button wraps instead of pushing the menu
      off screen; cost rows and grids wrap. 2026-12-02
- [x] **Hero photo** as `<picture>` with AVIF (mobile 78 → 42 KB): home LCP
      3.2 → 3.0 s on simulated slow 4G; the rest is fonts. 2026-12-02
- [x] **Ended state at build time** + scheduled rebuild on 26 Dec. 2026-12-02

## Post-release

- [ ] Run "Rebuild after campaign deadline" once by hand (Actions tab) and check a
      Cloudflare build starts; if not, it needs a Cloudflare API token secret and a
      `wrangler deploy` step instead.
- [ ] Paste each language's link into WhatsApp and into the Facebook Sharing
      Debugger (https://developers.facebook.com/tools/debug/); the preview should
      show that language's image and title. Re-scrape there after any image change.
- [ ] Check the NGO JSON-LD with https://validator.schema.org/ on the live URL
      (staging passes, 2026-12-02).
