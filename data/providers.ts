// Fee data last verified: 2026-07-30
// Sources: provider pricing pages (see inline comments per provider)

export type Currency = 'USD' | 'GBP' | 'EUR' | 'GEL' | 'MXN' | 'THB' | 'IDR' | 'PKR' | 'BDT' | 'NGN' | 'PHP' | 'BRL' | 'INR' | 'COP' | 'UZS' | 'ZAR' | 'ARS' | 'PLN' | 'UAH';
export type CountryCode = 'US' | 'GB' | 'EU' | 'GE' | 'PT' | 'MX' | 'TH' | 'ID' | 'PK' | 'BD' | 'NG' | 'PH' | 'BR' | 'IN' | 'CO' | 'UZ' | 'ZA' | 'AR' | 'PL' | 'UA';

// NOTE ON `notes` FIELDS IN THIS FILE: neither CorridorFee.notes nor Provider.notes is
// rendered anywhere. The only provider prose a reader sees comes from CorridorProviderEntry.notes
// in data/corridors.ts, via app/receive/[corridor]/page.tsx, and from Provider.caveat, via
// components/ResultsTable.tsx. Verified by grepping every `.notes` read in app/, components/ and
// lib/ on 2026-09-24. Two review passes have flagged dashes in these strings as reader-facing;
// they are not. Provider.caveat IS reader-facing and must stay free of em and en dashes.
// One charge in a provider's schedule. Applied in array order: `basis: 'sent'` charges on the
// amount the client sent, `basis: 'remaining'` on what is left after the earlier components (a
// conversion fee charged on the deposited balance, say). `min` and `max` clamp the charge in the
// source currency; `appliesFrom` / `appliesBelow` restrict it to a band of the SENT amount, which is
// how a tiered fee ($1 under $300, $3 at $300 or more) is written. Every number here must come from
// the provider's own schedule, the same standard as fixedFee and percentageFee.
export interface FeeComponent {
  label: string;            // reader-facing, e.g. "Deposit fee"
  percent?: number;         // 0.008 = 0.8%
  fixed?: number;           // in source currency
  min?: number;             // in source currency
  max?: number;             // in source currency
  basis?: 'sent' | 'remaining';
  appliesFrom?: number;     // only when sent amount >= this
  appliesBelow?: number;    // only when sent amount < this
}

// Who acts. A recipient-account route means the freelancer opens an account and gives the client
// details to pay into. A sender-transfer route means the CLIENT sends from their own provider
// (a wire, a Western Union transfer, a Wise transfer to a local bank) and the freelancer opens
// nothing, which changes what the call to action can honestly say.
export type RouteType = 'recipient-account' | 'sender-transfer';

export interface CorridorFee {
  source: { country: CountryCode; currency: Currency };
  destination: { country: CountryCode; currency: Currency };
  fixedFee: number;       // in source currency
  percentageFee: number;  // 0.01 = 1%
  fxMarkupBps: number;    // basis points above mid-market (0 = true mid-market rate)
  typicalHours: number;   // time to arrive
  minAmount?: number;
  // The most the provider takes in ONE transfer on this route, in source currency, from its own
  // published limit. calculate() prices a larger send as a single transfer, flags it 'over-cap'
  // and keeps it out of the ranking and off the badge, so a row cannot win a table at an amount
  // the client could not send in one go. Set it only from the provider's own page.
  maxAmount?: number;
  notes?: string;
  // True when this row's COST is not fully traceable to a cited source: an assumption, a
  // floor, a third-party cross-rate estimate, or a percentageFee we had to derive from a
  // published RANGE rather than read as a rate. Despite the name it flags the quote, not
  // only the FX leg, and the same-currency rows are the case that shows it: the Payoneer
  // GE/USD and GE/EUR rows carry fxMarkupBps 0 (correctly, nothing converts) with this
  // flag true, because the 3.6% percentage is the estimated part. Do not "fix" that by
  // clearing the flag or by inventing a spread. Such quotes still rank, but they are
  // marked in the UI and cannot take the best-value badge, because the badge is the
  // number that actually steers readers.
  fxMarkupEstimated?: boolean;
  // Set when the price on this row is published for personal remittances (family money) rather
  // than for business or freelance income, so a client invoice may not get it. Display only: it
  // never changes the quote or the ranking, it labels the row so the page does not imply that the
  // cheapest modelled route is open to a freelancer. Set it only when the row's own source says so.
  personalRemittancePricing?: boolean;
  // Replaces fixedFee + percentageFee when present. Keep fixedFee/percentageFee filled in too
  // (with the figures at the reference $1,000) so older readers of this file still make sense,
  // but calculate() prices from these components.
  feeComponents?: FeeComponent[];
  // 'unverified' when we could not confirm that this route exists at all (a withdrawal currency
  // the provider may not offer, say). The row still prices, so the reader can see the model, but
  // it is never ranked against routes we know exist and can never take the best value badge.
  availability?: 'confirmed' | 'unverified';
  // Charges we know exist on this route but cannot put a number on (a withdrawal partner's fee, a
  // receiving bank's commission). Reader-facing names. When non-empty the quote is a PARTIAL cost:
  // what it shows as received is an upper bound, so it is kept out of the definitive ranking.
  missingCosts?: string[];
  routeType?: RouteType;      // overrides Provider.routeType for this row
}

export interface Provider {
  slug: string;
  name: string;
  logoUrl: string;          // /logos/[slug].svg placeholder
  website: string;
  signupUrl?: string;       // direct signup page — used as CTA until affiliate link is live
  affiliateLink: string;    // real affiliate URL; empty until program approved
  hasAffiliateProgram: boolean;
  corridors: CorridorFee[];
  fallbackFee: Omit<CorridorFee, 'source' | 'destination'>;  // used for unsupported corridors
  supportedSourceCountries: CountryCode[];
  supportedDestinationCountries: CountryCode[];
  // Destination currencies this provider cannot pay out, or that we decline to price, in a country
  // it otherwise serves. Both uses are real: Wise cannot pay Uzbek som at all, while GCash can pay
  // pesos but publishes no spread for that conversion, and inventing one to fill the fallback
  // would be worse than leaving the row out.
  //
  // supportedDestinationCountries answers "can money be sent here". It does not answer "in which
  // currency", and for several providers those differ. Wise can send US dollars by SWIFT into an
  // Uzbek bank account while its own page says it cannot pay out Uzbek som at all. Without a way
  // to say that, listing UZ has to be avoided entirely, which drops Wise from the dollar table
  // where it belongs; listing it anyway makes calculate() fall through to fallbackFee and invent a
  // som quote for a route that does not exist, which is worse. Hence this.
  //
  // Only needed for the LOCAL currency of a destination. A non-local currency already requires an
  // explicit corridor row (see calculate()), so it can never be conjured from the fallback.
  unsupportedDestinationCurrencies?: Partial<Record<CountryCode, Currency[]>>;
  lastVerified: string;     // ISO date
  notes?: string;
  caveat?: string;          // short disclaimer shown under result card
  // 'fallback' when the caveat quotes generic numbers (a 3.5% bank spread, PayPal's 4.4%) that
  // corridor rows override. It is then shown only on quotes priced from fallbackFee; on a matched
  // corridor row it contradicted the row it sat under (Nigeria's bank wire is modelled at 2%).
  caveatScope?: 'all' | 'fallback';
  routeType?: RouteType;    // default 'recipient-account'
}

export const PROVIDERS: Provider[] = [
  // ─── Wise ──────────────────────────────────────────────────────────────────
  // Source: https://wise.com/us/pricing/send-money (2026-05-27)
  // Source: https://wise.com/us/send-money/send-money-to-georgia (2026-05-27)
  // Source: https://wise.com/us/blog/december-fee-review-2025 (Dec 2025 fee changes)
  // Source: https://wise.com/us/blog/fees-changing-usd-jan-18-mxn (Jan 2026 MXN update)
  // FX: true mid-market rate (0 bps markup) — all profit taken as transparent percentage fee
  {
    slug: 'wise',
    name: 'Wise',
    logoUrl: '/logos/wise.svg',
    website: 'https://wise.com',
    signupUrl: 'https://wise.com',
    affiliateLink: 'https://wise.prf.hn/click/camref:1101l5KKgS',
    hasAffiliateProgram: true,
    lastVerified: '2026-08-27',
    supportedSourceCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID'],
    // Wise balance availability excludes Indonesia (receiving/holding ended 23 May 2024)
    // and Mexico. Both removed as destinations. On Mexico: wise.com/mx on 2026-09-24 offered only
    // outbound transfers plus Wise Platform, and on 2026-11-17 Mexico was absent from the hold-money
    // country list (wise.com/help/articles/2813542) and wise.com/mx/receive-money was headed
    // 'Aun no ofrecemos datos de cuenta en Mexico'. The copy cites both; keep it to what they say.
    // MX stays in supportedSourceCountries: the same capture showed a live outbound quote
    // (MXN 10,000 to USD 561.38, 125.78 MXN in fees), so Mexican residents can still send.
    // MX stays in supportedSourceCountries: Mexican residents can still send, not hold.
        // UZ deliberately absent. Uzbekistan is not on Wise's hold-money country list
    // (wise.com/help/articles/2813542), so no balances and no account details of any
    // currency. Wise's own send page for Uzbekistan says it is working hard to allow
    // customers to send UZS from the US and is not quite there yet, and that page is what
    // the reader-facing copy cites, because a reader can open it. Wise can only ever be the
    // rail a client SENDS on here.
    // ENDPOINT NOTE, do not relitigate this: wise.com/gateway/v3/quotes (POST) returns
    // error.route.not.supported for USD to UZS, "Sorry, you can't send between these
    // currencies right now", while wise.com/gateway/v1/price for the SAME pair returns a
    // full 61 row grid. Both reproduced 2026-09-25. They are different endpoints and they
    // genuinely disagree. The price grid is NOT evidence that the payout route exists, and a
    // pass that finds it should not use it to soften the Wise negative. Uzbekistan is not on Wise's hold-money country list
    // (wise.com/help/articles/2813542), so no balances and no account details of any
    // currency, and Wise's own quote endpoint returns error.route.not.supported for
    // USD to UZS: "Sorry, you can't send between these currencies right now." Two
    // independent confirmations. Wise can only be the rail a client SENDS on.
    supportedDestinationCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'TH', 'PH', 'BR', 'IN', 'CO', 'ID', 'UZ', 'ZA', 'AR', 'PL', 'UA'],
    // Wise can SEND dollars by SWIFT to Uzbekistan but cannot pay out som. Its own send page:
    // "We're working hard to allow customers to send UZS to Uzbekistan from the US, but we're not
    // quite there yet." Without this the UZ entry above would make calculate() price a som quote
    // off fallbackFee for a route Wise says does not exist.
    // ARS joins UZS here for a DIFFERENT reason. Wise cannot pay out Uzbek som at all. It CAN pay
    // out pesos (help/articles/2962718: "You can send ARS to any bank account in Argentina"), but
    // only from ARS converted inside a Wise account, capped at the equivalent of 18,000 USD per
    // transfer per calendar month, while wise.com/us/send-money/send-money-to-argentina says US to
    // ARS sending is "not quite there yet" and offers a waiting list. On 2026-10-20 the v1/price
    // grid returned 61 priced USD to ARS options at mid 1,524.25 with fees from 16.33 without
    // saying which pay-in legs can reach them, and no public Wise page shows those prices.
    // That is the THIRD way this endpoint has misled this project, after being destination-blind
    // for USD to USD and after the Georgia base-fee confusion, and it breaks the rule this file
    // used to state: a cross-currency pair is NOT automatically safe. Always cross-check the grid
    // against Wise's own send page for that corridor. A FOURTH way followed immediately: the
    // grid's ZAR pair matched nothing on Wise's own South Africa send page, so it was discarded
    // and that row is now a flagged single-point model. Poland, once the nearest thing to a pass, failed too
    // on 2026-11-10: the grid's 4.69 on 1,000 against 4.38 on the send page.
    unsupportedDestinationCurrencies: { UZ: ['UZS'], AR: ['ARS'], UA: ['UAH', 'USD'] },
    corridors: [
      // South Africa, Argentina and Poland. Neither ZAR nor PLN comes from wise.com/gateway/v1/price any more.
      // PLN's grid split (1.19 plus 0.35%, 4.69 on 1,000) did NOT agree with Wise's own send page, which
      // read 4.38 from a Wise balance on 2026-11-10, 4.36 on 2026-11-17 and 4.35 on 2026-11-24, so PLN is a flagged single-point model like ZAR.
      // ZAR DOES NOT agree: the endpoint gave 7.79 on 1,000 and 25.31 on 5,000 while the send page
      // prices the cheapest route, money already in your Wise account, at 7.36 on 1,000 (read
      // 2026-11-15; 7.44 on 2026-11-08, 7.40 on 2026-11-01, 7.43 on 2026-10-25), with direct debit 9.38 and bank transfer 13.78. Nothing public is 7.79 and nothing public
      // prices 5,000, so that pair is DISCARDED and the ZAR row is a flagged single-point model.
      // The USD rows use Wise's published per-destination SWIFT fee from help/articles/2946451,
      // read 2026-10-20 and again 2026-10-21, which REPLACES the 6.15 all-countries base; all
      // three are on the list where Wise pre-funds predicted intermediary deductions so the
      // recipient gets the full amount. That article labels the figure a "Swift fee per transfer"
      // and its worked example adds a separate 1.13 USD Wise fee on a BALANCE-funded send, so
      // these fixed components may be short by 1.13 on that funding path. Reproduced 2026-11-16:
      // the example is a China send of 4,000 USD funded "from USD in your Wise account", 6.15 Swift
      // payout fee + 1.13 Wise fee = 7.28 (7.65 + 1.13 = 8.78 with correspondent fees predicted).
      // The article does not say how the Wise fee is set, so it is not added to these rows.
      // The pay-in percentage is 0, decided by the owner on 2026-10-23. The flow every one of
      // these pages describes is the client PUSHING a domestic ACH into your Wise receiving
      // details, which the grid prices as RECEIVE_BANK_TRANSFER at 0% variable. The 0.17% belongs
      // to DIRECT_DEBIT, where Wise PULLS from the sender's account, a different transaction and
      // not the one these pages model. The earlier "model the dearer leg" choice was answering
      // which of two pull legs applies, not whether a pull happens at all.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'ZAR' },
        fixedFee: 0,
        percentageFee: 0.00736,
        fxMarkupBps: 0,
        typicalHours: 24,
        fxMarkupEstimated: true,
        notes: 'Single public data point only. wise.com/us/send-money/send-money-to-south-africa states the cheapest route, money already in your Wise account, costs 7.36 USD on 1,000 USD, read 2026-11-15 (direct debit 9.38, bank transfer 13.78), which is what percentageFee models. Earlier reads: 7.44 on 2026-11-08 (direct debit 9.45, bank transfer 13.85) and 7.40 on 2026-11-01 (direct debit 9.41, bank transfer 13.81). On 2026-11-01 v1/price returned the same three totals at 1,000 for BALANCE, DIRECT_DEBIT and BANK_TRANSFER pay-in, and 24.93 at 5,000 for BALANCE pay-in, but its labelled split (flat 3.04 plus a variable part it calls 0.44%) does not reproduce those totals when read literally, and no public page shows a second amount, so the split is not used. The same read priced RECEIVE_BANK_TRANSFER pay-in, the client-pushed ACH, at 7.73 on 1,000, which no public page shows either. Wise publishes no second amount at any URL we could find, so the fixed and percentage parts cannot be separated; this models the 1,000 USD price proportionally, which overstates at larger amounts rather than understating. The v1/price pair (7.79 on 1,000 and 25.31 on 5,000) matched NO figure on Wise\'s own page and is not used. fxMarkupEstimated marks the estimated PERCENTAGE, not the markup, same as the Payoneer GE/USD rows above; it bars the badge, which is correct while the cheapest row is unsourced.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'USD' },
        fixedFee: 13.50,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'AR', currency: 'USD' },
        fixedFee: 13.47,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Dollars by SWIFT into an Argentine foreign currency account. The 13.47 is Wise\'s published Argentina Swift payout fee, from help/articles/2946451, and Argentina is in the group where predicted correspondent deductions are pre-funded. Wise CAN pay pesos out to a CBU, but only from ARS converted inside a Wise account, with no external peso funding and a cap of the equivalent of USD 18,000 per transfer per calendar month, and a lower limit of 600,000 ARS per transfer when sending ARS already held in the account, and its US send page still says US to ARS sending is not launched. So there is no ARS row here, and the 2.13% the price grid quotes for USD to ARS is not shippable under the rule at the top of this file.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'PLN' },
        fixedFee: 0,
        percentageFee: 0.00435,
        fxMarkupBps: 0,
        typicalHours: 24,
        fxMarkupEstimated: true,
        notes: 'Single public data point only. wise.com/us/send-money/send-money-to-poland read 2026-11-24 prices 1,000 USD to PLN at 4.35 USD from a Wise balance (direct debit 6.35, bank transfer 10.76; 4.36 on 2026-11-17, 4.38 on 2026-11-10) and states it uses the mid-market rate. Two reads on 2026-12-08 showed the same balance, direct debit and bank transfer figures. Card figures are deliberately not recorded: those two reads, minutes apart, gave debit card 53.08 then 20.01 and credit card 68.97 then 65.83, and the Wise US long-form disclosure (September 2026) prices debit card funding from 0.19% to 7.80%, so a card figure on the send page is one point in a range, not a stable price. No second amount is published, so the old price-grid split (1.19 plus 0.35%, 4.69 on 1,000 and 18.69 on 5,000) has no public basis and is withdrawn; this models the 1,000 USD price proportionally, as the ZA and GE rows do. fxMarkupEstimated marks the estimated percentage, not a markup, and bars the badge.',
      },
      // NO US to UA row, in either currency, and that is deliberate. Wise has not launched
      // sending to Ukraine from the United States: wise.com/us/send-money/send-money-to-ukraine
      // offers a UAH wishlist ("We're working hard to allow customers to send UAH to Ukraine from
      // the US - but we're not quite there yet"), the ua-locale page about sending from the USA
      // says the same of dollars, and wise.com/us/send-money/send-money-to-privatbank-card offers
      // a waiting list rather than a transfer. All read 2026-10-23 and re-read by the reviewer.
      // Wise DOES publish 1.13 USD plus 1.94% for USD into a PrivatBank account on domestic rails,
      // corroborated by worked examples on its own help page (21.66 from a USD balance, 26.64 by
      // USD wire, on a 1,000 USD recipient amount), but those are sends from OUTSIDE the US and
      // this site's source country is always US. Separately the reader cannot hold a Wise balance
      // at all: Ukraine is absent from the hold-money list and NAMED on the USD-details exclusion
      // list. UAH side for the record: a non-PrivatBank account takes at most 29,999 UAH per
      // transfer, roughly 650 to 680 USD (about 662 at open.er-api.com on 2026-11-25). See unsupportedDestinationCurrencies above: UA is opted out in
      // BOTH currencies, so nobody re-adds a row from a price endpoint later.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'USD' },
        fixedFee: 27.24,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Wise\'s published Poland SWIFT fee, and it is dear: 27.24 before what Wise charges for how the transfer is paid, against 4.35 on 1,000 to take zloty. Here taking dollars costs more than converting at almost any invoice size, which inverts the usual shape of these corridors.',
      },
      // wise.com/us/send-money/send-money-to-georgia, read 2026-11-06: 14.69 USD on 1,000 USD from a
      // Wise balance (direct debit 16.69, bank transfer 21.08, debit card 30.07). Balance funding is the
      // right leg: the reader converts dollars already received into their own Wise balance. The page
      // prices one amount only, so the old 1.04 + 1.37% split (14.74) had no public second point and is
      // withdrawn. Modelled proportionally on the one public point, exactly as the ZA row is, and
      // flagged, which bars the badge. RANKING: Wise stays first on the lari table at 200, 1,000 and
      // 5,000; the badge leaves the lari table. Approved by the owner 2026-11-09.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 0,
        percentageFee: 0.01469,
        fxMarkupBps: 0,
        typicalHours: 24,
        fxMarkupEstimated: true,
        notes: 'Single public data point only. wise.com/us/send-money/send-money-to-georgia read 2026-11-06 prices 1,000 USD to GEL at 14.69 USD from a Wise balance (direct debit 16.69, bank transfer 21.08) and states it converts at the mid-market rate. No second amount is published, so the fixed and percentage parts cannot be separated; this models the 1,000 USD price proportionally. fxMarkupEstimated marks the estimated percentage, not a markup, same as the ZA row, and bars the badge. Delivery: direct debit in 2 hours, card in 5 hours, and the page says 95% of transfers arrive in less than a day.',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 0.87,
        percentageFee: 0.0067,
        fxMarkupBps: 0,
        typicalHours: 2,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 1.01,
        percentageFee: 0.0067,
        fxMarkupBps: 0,
        typicalHours: 2,
      },
      // wise.com/us/send-money/send-money-to-portugal, read 2026-11-07: 3.42 USD to send 1,000 USD
      // from a Wise balance (5.47 direct debit, 9.87 bank transfer). That is the only amount the page
      // shows, so the fixed and percentage split is unknown and this row is that one reading expressed
      // as a pure percentage. Zero markup is structural: Wise converts at its mid and charges the fee
      // separately, so fxMarkupEstimated stays off. Do not add a fixed fee without a second published
      // amount: any fixed part reorders this table at larger amounts on a split nobody published.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.00342,
        fxMarkupBps: 0,
        typicalHours: 1,
      },
      // INR and COP read from Wise's own quote endpoint on 2026-09-25, payIn BALANCE and
      // payOut BANK_TRANSFER, which is the case these corridors price. Wise does NOT publish
      // a USD to INR conversion fee for INDIA BUSINESS accounts: wise.com/in/pricing/business/receive
      // says only "Our conversion fee depends on the currency". Its US send page does price USD to INR
      // from a Wise balance (4.77 on 1,000, 8.96 on 2,000, 21.50 on 5,000 USD, read 2026-12-25), but
      // that is a US sender's product, so it neither confirms nor refutes this row. No 0.25% appears on wise.com/in/business,
      // /in/pricing/business or /in/pricing/receive as of 2026-11-20. The endpoint is the only
      // source for this figure, and per AGENTS.md an endpoint figure is not a published price.
      //   INR RE-DERIVED 2026-09-25 with the INDIA BUSINESS PROFILE, which is the parameter set
      //   this corridor actually uses. wise.com/gateway/v1/price with profileCountry=IN and
      //   profileType=BUSINESS returns priceSetId 5346 and an explicit flatFee field of 0.99 at
      //   BOTH amounts: total 6.09 on USD 1,000 and 25.82 on USD 5,000, GST INCLUSIVE. Net of the
      //   18% GST those are 5.17 and 21.88, which fit 0.99 + 0.418%. The earlier 0.57 came from
      //   querying WITHOUT the India profile and therefore hit a different price set. The model
      //   holds the PRE-GST figure, consistent with the page copy telling readers the table is
      //   before GST and with IOF being excluded on the Brazil rows.
      //   USD 1,000 -> COP fee 15.51 (1.551%); USD 5,000 -> 69.96 (1.399%). Fit: 1.90 + 1.361%.
      // Both at the mid rate the same response reports, so 0 bps markup on each.
      // Not modelled here and called out in the copy instead: India charges 18% GST on the
      // conversion fee and about 2 USD per eFIRC, and CorridorFee has no field for tax on a fee.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'IN', currency: 'INR' },
        fixedFee: 0.99,
        percentageFee: 0.00418,
        fxMarkupBps: 0,
        typicalHours: 24,
        notes: 'USD received by ACH is free. Conversion to INR at the mid-market rate. 18% GST lands on Wise fees. The Wise help centre prices the eFIRC at about 2 USD while its India pricing page calls it free. None of that is in this row.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'CO', currency: 'COP' },
        // Re-read 2026-11-18 from Wise's public US send page with ?sourceAmount=N&sourceCurrency=USD&targetCurrency=COP,
        // using the balance-funded figure in its "cheapest way" sentence: 8.73 on 500, 15.54 on 1,000,
        // 29.14 on 2,000, 41.40 on 2,900 and 69.99 on 5,000 USD, at a mid of 3,303.40. Fit 1.93 + 1.361%
        // (8.74 / 15.54 / 29.15 / 41.40 / 69.98), within a cent at every point. The 2026-11-07 read
        // (8.76 / 15.57 / 29.17) fitted 1.97 + 1.36%. Without the query the page shows one unlabelled
        // figure and cannot be used. The earlier 1.79 + 1.361% came from the v1/price endpoint and is not
        // what the public page shows. The same page's FAQ says COP cannot be paid from a Wise balance while
        // help article 2932355 says COP can only be added by converting a balance; see the corridor copy.
        // Fixed fee recalibrated to 1.93 by owner decision 2026-11-18.
        fixedFee: 1.93,
        percentageFee: 0.01361,
        fxMarkupBps: 0,
        typicalHours: 24,
        // Per-transfer cap. Wise's US send page: "You can send up to 2,900 US dollar (USD) (equivalent in
        // Colombian peso (COP)) per transfer." Help article 2932355: "You can send up to 56,000 USD
        // (equivalent in COP) per transfer." (read 2026-11-21; it said 24,000 on 2026-11-18). Send page read
        // 2026-11-18 and 2026-11-21, neither dated, neither says which pay-in it covers. The lower figure is used until Wise reconciles them (owner decision 2026-11-18, who
        // approved 2,900 by name: Wise leaves the ranking above it and the badge goes with it).
        maxAmount: 2900,
        notes: 'USD received by ACH is free. Conversion to COP at the mid-market rate, but the conversion fee is far higher than Wise charges on most corridors.',
      },
      // BRL: read from Wise's own quote endpoint on 2026-09-24, payIn BALANCE, which is the case
      // this corridor describes: the freelancer already holds USD from a client and converts it.
      // USD 1,000 -> conversion fee 5.26 (0.526%); USD 5,000 -> 24.70 (0.494%). Rate used 5.19225,
      // which the same response reports as the mid rate, so the markup really is 0 bps.
      // Modelled at 0.5%. Receiving USD by ACH into Wise USD details is free; a domestic USD WIRE
      // costs 6.11 USD, not modelled here because ACH is the route the page recommends.
      // NOT in this row, deliberately: the same quote carries a BRL_TAX line labelled "IOF tax" at
      // 0.377%. IOF is a federal tax, not a Wise fee. Folding it into percentageFee would double
      // count against providers whose marketing quotes IOF inclusive, and would misstate who
      // charges it. See the corridor copy: export-of-services receipts are zero rated under
      // Decreto 6.306/2007 art. 15-B inciso I, while a generic inbound transfer takes 0.38%.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BR', currency: 'BRL' },
        fixedFee: 0,
        percentageFee: 0.005,
        fxMarkupBps: 0,
        typicalHours: 24,
        // The 0.5% is from the Wise endpoint read on 2026-09-24 only. Wise's public Brazil send page (read 2026-11-25) shows,
        // from a balance, 2.07 USD on 200, 8.98 on 1,000 and 43.48 on 5,000, and by direct debit 2.85 on 200 and 11.07 on
        // 1,000. Its calculator labels its figure 'total fees and taxes' and the page shows no IOF line, so the totals fit
        // 0.5% plus 0.38% IOF but never state the split. Flagged as an estimate (2026-11-04 review).
        fxMarkupEstimated: true,
        notes: 'USD received by ACH is free. About 0.5% to convert USD to BRL, read from the Wise quote endpoint on 2026-09-24; the public send page (read 2026-11-25) shows 2.07 USD on 200, 8.98 USD on 1,000 and 43.48 USD on 5,000 from a Wise balance, with no separate IOF line, which fits about 0.5% plus the 0.38% IOF but does not state the split, so the percentage is estimated. No spread: Wise converts at the mid rate and charges a separate fee. Payout to a Brazilian account by Pix or TED.',
      },
      // THB fee REDERIVED 2026-09-24 from Wise's own quote endpoint, payIn BALANCE and payOut
      // BANK_TRANSFER, which is the case this corridor prices: a freelancer already holding client
      // dollars converts them to baht. Three points, mid rate 33.45 on all three:
      //   USD   350 -> 3.88  (1.109%)
      //   USD 1,000 -> 7.70  (0.770%)
      //   USD 5,000 -> 31.16 (0.623%)
      // Those fit 1.83 fixed + 0.5865%, which predicts 3.888 / 7.70 / 31.18. The previous row,
      // 0.69 + 0.41%, gave 4.79 on 1,000 and understated the real cost by about 60%. It had been
      // recorded as "verified ~$4.80 on $1,000" and no longer reconciled with anything Wise
      // publishes. Raised at review on 2026-09-24, which declined to write a number from a single
      // data point; this row comes from three. Ranking-neutral at the time: Wise stayed rank 1 ahead of
      // Western Union. Flagged as an estimate on 2026-11-09 (owner approved), so the badge is off.
      //
      // Wise is migrating Thai-address personal customers onto its Bank of Thailand licensed local
      // entity. After migration, third-party payments arriving into foreign-currency receiving
      // details are automatically converted to THB on arrival, so a Thai-resident freelancer can
      // still be paid but can no longer hold the USD. Wise's text as read 2026-11-01: customers who
      // signed up before 21 January 2026 see the changes from January 2027 (re-read 2026-11-08), and the article's
      // no-changes-until-January-2027 line sits under that group only; those who signed up after
      // are rolled out progressively and on them by September 2026, which has passed. Both dates
      // are later than the October and August read in September 2026.
      //
      // REVIEWED 2026-09-24, ranking unchanged. Wise's eligibility page
      // (wise.com/help/articles/2813542) says under Additional restrictions: "Thailand - we've
      // temporarily stopped issuing currencies and account details for customers in Thailand."
      // Re-read independently at review. It carries NO date, NO new-versus-existing split and no
      // Thailand-specific article explaining it, wise.com/help/articles/2810318 does not list
      // Thailand among the countries where USD details are unavailable, and wise.com/th still
      // markets the multi-currency account, account details from over ten countries and the card.
      // Judged not strong enough to delist or move the badge. The corridor copy scopes the claim
      // for the reader instead: if you do not already hold USD details, check you can get them.
      // RE-READ 2026-12-20: the Thailand restriction line is GONE from 2813542 (plain, /gb/ and /us/
      // forms all show an empty Additional restrictions cell; seven other countries still carry one).
      // Corridor copy now records the pause as past, with the dated read. Ranking unchanged.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'THB' },
        fixedFee: 1.83,
        percentageFee: 0.00587,
        fxMarkupBps: 0,
        typicalHours: 36,
        // The 1.83 + 0.587% split is fitted to three v1/price reads. Wise's public US send page prices only 350 USD
        // (3.85 from balance read 2026-11-15, 3.83 read 2026-12-20), so the percentage part has no public check: flagged estimated,
        // which bars the badge (same basis as US/BR/BRL, 2026-11-04). No Wise page states a markup; Wise converts at mid.
        fxMarkupEstimated: true,
        notes: 'Typically 1 to 2 business days for THB. Wise\'s eligibility page no longer says it has stopped issuing currencies and account details for customers in Thailand (line gone when read 2026-12-20); check the app will issue USD details before relying on this row. Once your account moves to Wise Thailand, non-THB client payments are auto-converted to THB on arrival, and payments or transfers out are capped at 10,000 THB per transaction and 30,000 THB per day. Wise publishes a price for one amount only, 350 USD, so the fee at other amounts is estimated. Verify current.',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0.47,
        percentageFee: 0.0035,
        fxMarkupBps: 0,
        typicalHours: 1,
      },
      // USD → Philippine PHP: PH residents hold a full Wise account with US ACH
      // receiving details (free to receive), then convert USD→PHP at mid-market.
      // Conversion fee ~0.65% typical (help-center range; verify current at wise.com/ph)
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'PHP' },
        fixedFee: 0,
        percentageFee: 0.0065,
        fxMarkupBps: 0,
        // Owner decision 2026-10-30: no Wise page we could open confirms 0.65% for a PH resident
        // converting a USD balance, so the row is flagged and barred from the badge.
        fxMarkupEstimated: true,
        typicalHours: 24,
        notes: 'Free USD ACH receiving into Wise USD balance; USD to PHP conversion modelled at 0.65%, which no Wise page we could open confirms. The nearest public figure, wise.com/us/send-money/send-money-to-philippines read 2026-10-30, prices a 500 USD send at 2.99 USD by the cheapest method, under a promotion that reads Send up to 500 USD for just 2.99 USD, so it is a flat promotional price rather than a percentage, but that is a US sender paying pesos out, not a PH resident converting a balance. fxMarkupEstimated marks the estimated percentage, not a markup, and bars the badge.',
      },
      // USD → Georgian USD bank account via SWIFT (no FX conversion)
      // Source: wise.com help/articles/2946451 — USD SWIFT fee is $6.11
      // USD -> a USD (FCDU) account at a Philippine bank, sent by Wise over SWIFT.
      // Wise gives a PH resident a full account with US ACH receiving details, but those pay out in
      // PHP: wise.com/us/send-money/send-money-to-philippines offers PHP only. This row is the OTHER
      // shape, the one this corridor's copy already recommends: the reader's US client sends USD and
      // it lands as USD in an FCDU account. The recipient needs nothing from Wise, just an account
      // number and a SWIFT code.
      //   9.39 is Wise's OWN published Philippines SWIFT fee (help/articles/2946451, read
      //   2026-09-27), from its table of destinations where it predicts correspondent fees. It
      //   REPLACES the 6.15 "all countries" base rather than adding to it. The Philippines appears
      //   on help/articles/2974947, Wise's list of countries it can send USD to via SWIFT.
      //   0.0017 is the US ACH pay-in fee, published as ACH Direct Debit 0.17% in the Wise US Long Form Disclosure (September 2026). The grid
      //   offers NORTHAM_DIRECT_DEBIT_STANDARD at 0.069% and DIRECT_DEBIT at 0.168% at the same
      //   amount, and a client does not get to choose which one Wise offers them, so the honest
      //   model is the worse leg. Using 0.069% here would also contradict the ID/IDR row below,
      //   which was moved to the dearer pay-in for exactly this reason. Ranking-neutral: Wise stays
      //   rank 1 on all five dollar tables either way, so consistency costs nothing.
      //   The derivation still matters. The USD->USD grid at
      //   wise.com/gateway/v1/price is destination-BLIND: passing targetCountry returns an identical
      //   fee map and the response carries no destination field, so its SWIFT constant must never be
      //   used for a specific country (that error shipped once, see #51). Its PAY-IN leg is usable,
      //   because an ACH pull from a US bank does not depend on where the money goes: the residual
      //   over the 6.15 base was 0.0700% / 0.0695% / 0.0698% at $500 / $2,000 / $5,000.
      //   ESTIMATED, not for FX (nothing converts) but because the cost is not fully traceable. One
      //   row must assume one funding method: a domestic wire into Wise costs 6.11 more and a debit
      //   card about 1.23%. Wise also contradicts itself on correspondent deductions, predicting
      //   them upfront in article 2946451 while help/articles/5Fwvk7KFzbTBohJiUu0Ryd says
      //   correspondent banks "may also deduct their own handling fees" that it "can't control".
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'USD' },
        fixedFee: 9.39,
        percentageFee: 0.0017,
        fxMarkupBps: 0,
        typicalHours: 72,
        fxMarkupEstimated: true,
        notes: 'Your client is the Wise customer on this route, not you. Wise sends dollars by SWIFT into an ordinary USD (FCDU) account at a Philippine bank: you give your client an account number and a SWIFT code and you need nothing from Wise. $9.39 is the Philippines SWIFT fee Wise publishes, plus 0.17% if your client pays by US bank debit (ACH direct debit, from the Wise US fee disclosure dated September 2026). Funding it with a domestic wire into Wise costs $6.11 more, and a card can cost more again depending on the card (Wise lists debit cards at 0.19% to 7.80%). This is the opposite direction from Wise\'s peso route, which pays out in PHP.',
      },
      // ── USD SWIFT sends into a foreign-currency account abroad ──────────────────────────────
      // These three rows price the same product as the PH/USD row above: the reader's US client
      // sends dollars by SWIFT and they land as dollars in an ordinary local bank account. The
      // recipient needs nothing from Wise, just an account number and a SWIFT code. Each fixedFee
      // is Wise's OWN published per-destination SWIFT fee from help/articles/2946451, read
      // 2026-09-27, and each REPLACES the 6.15 "all countries (no predicted correspondent fees)"
      // base rather than adding to it. All three destinations appear on help/articles/2974947,
      // Wise's list of countries it can send USD to via SWIFT.
      //   NEVER take these from wise.com/gateway/v1/price. For USD to USD that grid is
      //   destination-blind: passing targetCountry returns an identical fee map with no destination
      //   field, and its 6.15 constant is the no-predicted-fees price. Shipping it as an Uzbekistan
      //   price understated that corridor by 7.64 and had to be corrected in #51. The grid's PAY-IN
      //   leg is still usable, because an ACH pull from a US bank does not depend on the
      //   destination: 0.0007 is that leg, the residual over the base at 0.0700% / 0.0695% /
      //   0.0698% on 500 / 2,000 / 5,000.
      //   All three are ESTIMATED, and not for FX, since nothing converts. One row has to assume
      //   one funding method, and the others cost materially more: a domestic wire into Wise adds
      //   6.11, a debit card about 1.23%, a credit card several percent. Wise also contradicts
      //   itself on correspondent deductions, predicting them upfront in article 2946451 while
      //   help/articles/5Fwvk7KFzbTBohJiUu0Ryd says correspondent banks "may also deduct their own
      //   handling fees" that it "can't control".
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UZ', currency: 'USD' },
        fixedFee: 13.79,
        percentageFee: 0.0017,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Your client is the Wise customer here, not you. Wise sends dollars by SWIFT into a USD account at an Uzbek bank; you supply an account number and a SWIFT code and need nothing from Wise. 13.79 is Wise\'s published Uzbekistan SWIFT fee. Wise\'s own send pages say it cannot yet send som to Uzbekistan, which is why it appears only on the dollar table.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'USD' },
        fixedFee: 32.90,
        percentageFee: 0.0017,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Wise\'s published Indonesia SWIFT fee is 32.90, the third dearest on its whole list behind Peru and South Korea, which makes a dollar send here barely cheaper than a generic correspondent wire. Indonesian residents cannot hold a Wise balance, so this is the client-sends route into a local USD account.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'USD' },
        fixedFee: 31.38,
        percentageFee: 0.0017,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Wise\'s published Thailand SWIFT fee is 31.38, so on a dollar send into a Thai FCD account it saves very little against a generic wire, and once the 0.17% that Wise\'s US fee disclosure charges for a US bank debit pay-in is added, as this row does, it costs more than our assumed 35 dollar wire above about 2,130 dollars. Converting to baht through Wise is a different and much cheaper product, priced on its own row.',
      },
      // USD -> Indonesian rupiah, into a local bank account. Indonesian residents cannot hold a
      // Wise balance or get receiving details (Wise ended that for Indonesia-registered customers
      // on 23 May 2024), but its Indonesian entity stays licensed for remittance, so a client can
      // send. Unlike the USD to USD grid, the price endpoint IS destination-aware for a
      // cross-currency pair, because targetCurrency=IDR identifies the country on its own.
      // PRICED AT THE DEARER BANK PAY-IN, deliberately. The endpoint offers two ACH-family
      // pay-ins at the same amount, NORTHAM_DIRECT_DEBIT_STANDARD at 0.069% and DIRECT_DEBIT at
      // 0.168%, and this row first used the cheaper one, which came out at 5.41 on 1,000. Wise's
      // own send page quotes 6.40 on a 1,000 USD direct debit send to Indonesia, and that
      // is the figure a reader can go and check. 1.13 + 0.528% gives 6.41 on 1,000 and 11.69 on
      // 2,000, matching Wise's own page rather than undercutting it by 15%.
      // Do NOT call this an exact decomposition. Subtracting the 6.11 inbound wire fee from the
      // 10.80 bank-transfer total implies a 4.69 conversion leg, while the same page's 3.95
      // balance-funded price implies 3.95, so the three published points do not reconcile to one
      // clean split. The 6.40 calibration does not depend on the split, which is why it anchors
      // this row instead.
      // FLAGGED, and it has to be. With 0 bps and no flag this row sorts first on usd-to-idr and
      // takes the best value badge, while the corridor's own copy says the corridor has no badge
      // at all. Choosing between two published pay-ins is exactly the assumption the flag exists
      // to mark.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 1.13,
        percentageFee: 0.00528,
        fxMarkupBps: 0,
        typicalHours: 24,
        fxMarkupEstimated: true,
        notes: 'Your client sends, you receive rupiah into an ordinary Indonesian bank account at the mid-market rate. You cannot hold a Wise balance as an Indonesian resident, so there is nothing for you to open.',
      },
      // USD -> Georgian USD bank account by SWIFT. Both numbers here were wrong.
      //   10.31 is Wise's published GEORGIA SWIFT fee from help/articles/2946451, the same article
      //   the row already cited. The 6.11 it carried is not an outbound SWIFT price at all:
      //   wise.com/us/pricing/receive lists 6.11 USD as the fixed fee for RECEIVING a USD wire or
      //   SWIFT payment INTO a Wise account, a different direction and a different product, and
      //   the price grid shows RECEIVE_SWIFT at 0.00 to 6.11. The outbound base in article 2946451
      //   is 6.15, and Georgia is on the predicted-fee list anyway, so the per-destination figure
      //   replaces it. 6.11 was never a Georgia figure and that article never supported it. An
      //   earlier version of this comment called it "the base in an older form", which was a guess
      //   dressed as an explanation; the correction to 10.31 was right, the reason was not.
      //   0.0017 is the US bank pay-in, the dearer of the endpoint's two direct debit legs, matching the
      //   PH, UZ, ID and TH rows. It replaced 0.0007 (the cheaper leg), which replaced 0.003. No public
      //   page shows either leg; the Georgia lari send page, read 2026-11-06, charges 2.00 more for direct
      //   debit than balance funding on 1,000 (about 0.20%). The US ACH pay-in leg
      //   derives at 0.0700% / 0.0695% / 0.0698% on 500 / 2,000 / 5,000 from the price endpoint,
      //   whose pay-in leg is destination-independent even though its SWIFT constant is not.
      //   ESTIMATED, newly. The other four USD SWIFT rows (UZ, ID, TH, PH) all carry the flag for
      //   the same two reasons: one row must assume one funding method out of several that cost
      //   materially more, and Wise contradicts itself on correspondent deductions between
      //   article 2946451 and help/articles/5Fwvk7KFzbTBohJiUu0Ryd. Georgia was the odd one out.
      //   CONSEQUENCE: at the hardcoded 1,000 comparison amount this moved Wise from 9.11 to 12.01
      //   and, because rank 1 must be unflagged to take the badge, removes the badge from the
      //   Georgian dollar table entirely. Wise still ranks first there, ahead of a 35 wire and a
      //   36 Payoneer. Wise is this site's affiliate, so both halves of this run against us.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'USD' },
        fixedFee: 10.31,
        percentageFee: 0.0017,
        fxMarkupBps: 0,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: 'USD SWIFT into a Georgian USD account, no conversion. 10.31 is Wise\'s published Georgia SWIFT fee (help/articles/2946451, re-read 2026-11-06). The 0.17% is an assumed pay-in for a client funding from a US bank, the dearer of two direct debit legs on Wise\'s price endpoint, matching the PH, UZ, ID and TH rows; no public page shows it, but on the Georgia lari send page direct debit costs 2.00 more than balance funding on 1,000 (about 0.20%), so it does not overstate. The EUR row below is not covered by that article, which is about sending US dollars, so its 3.00 is unverified.',
      },
      // EUR → Georgian EUR bank account via SWIFT (non-SEPA, no FX conversion)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'EUR' },
        fixedFee: 3.00,
        percentageFee: 0.004,
        fxMarkupBps: 0,
        typicalHours: 48,
        notes: 'EUR SWIFT to Georgian EUR bank account; no FX conversion',
      },
      // EUR → Portuguese EUR bank account via SEPA (no FX conversion, same-currency)
      // Source: wise.com/help/articles/2932149 — SEPA same-currency, EU regs apply
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.0038,
        fxMarkupBps: 0,
        typicalHours: 2,
        notes: 'EUR SEPA to Portugal; no FX conversion, near-instant',
      },
    ],
    fallbackFee: {
      fixedFee: 1.50,
      percentageFee: 0.0069,
      fxMarkupBps: 0,
      typicalHours: 24,
      fxMarkupEstimated: true,
      notes: 'Estimated; verify at wise.com for your corridor',
    },
  },

  // ─── Revolut ───────────────────────────────────────────────────────────────
  // Source: https://www.revolut.com/en-US/legal/standard-fees/ (2026-05-27)
  // Source: https://cdn.revolut.com/terms_and_conditions/pdf/currency_transfer_fees_section_standard_361b3cb3_1.4.1_1774231091_en.pdf
  // Source: https://assets.revolut.com/legal/terms/International_Payments_Pricing_Sheet.pdf
  //
  // Standard plan fee model:
  //   - Local-currency network (EUR/SEPA): 0.3% transfer fee, 0 bps FX weekdays
  //   — SWIFT (GEL, THB, IDR, and others without local network): $3 flat fee (USD/EUR/GBP source)
  //   — FX markup: 0 bps weekdays; +100 bps weekends (major currencies); +200 bps weekends (exotic: GEL, THB, IDR)
  //   - Fair use limit: $1,000/month currency exchange; +0.5% above limit.
  //     NOTE: those are Revolut US figures. Portugal residents are customers of the
  //     EU-passported entity, whose Standard plan is reported at a EUR 1,000/month
  //     allowance with 1% above it. Verify before relying on 0.5% for EU corridors.
  {
    slug: 'revolut',
    name: 'Revolut',
    logoUrl: '/logos/revolut.svg',
    website: 'https://www.revolut.com',
    signupUrl: 'https://www.revolut.com',
    // TODO: replace signupUrl with affiliate URL when Revolut program approved
    // Affiliate template: https://revolut.com/referral/[REPLACE_AFFILIATE_ID]
    affiliateLink: '',
    hasAffiliateProgram: true,
    lastVerified: '2026-08-27',
    // Revolut personal sign-up excludes Georgia, Thailand and Indonesia, so residents
    // there cannot hold an account. Mexico retained: Revolut Bank Mexico is live.
    supportedSourceCountries: ['US', 'GB', 'EU', 'PT', 'MX'],
    // MX removed from DESTINATIONS 2026-09-24: Revolut Bank Mexico is real, but no inbound
    // receiving fee or FX spread for the Mexican entity could be sourced, so it cannot be
    // priced. Source country retained; a Mexican resident can hold the account and send.
    supportedDestinationCountries: ['US', 'GB', 'EU', 'PT'],
    corridors: [
      // EUR via SEPA local network, near mid-market FX on weekdays
      // US to PT, re-sourced 2026-11-07. The 0.3% this row used to carry is Revolut's International
      // Payments Pricing Sheet fee for SENDING a payment in the recipient's local currency (European base
      // currencies only; EUR min 0.30, max 5), and the sheet itself says other fees, for example for
      // foreign exchange, may apply. It is not a receive or conversion cost and has no US or USD base.
      // Revolut's fee pages (en-PT, en-US) returned 403 on 2026-11-07. Kept priced but unranked: fee
      // fields are zero because nothing receivable is published, and missingCosts names what we cannot
      // price, so the quote is an upper bound shown separately. Do NOT delete this row while PT stays in
      // supportedDestinationCountries: fallbackFee (3 flat, estimated) would then price US to PT, rank
      // first at 1,000 and 5,000 USD, and remove the best value badge from the page.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0,
        fxMarkupBps: 0,
        fxMarkupEstimated: true,
        typicalHours: 24,
        missingCosts: [
          'Any fee to receive US dollars into a Portugal-resident account (not published)',
          'Exchange charge above the monthly allowance and at weekends',
        ],
      },
      // MXN: no priced row, deliberately. Revolut Bank S.A., Institucion de Banca Multiple
      // launched full banking operations in Mexico on 27 January 2026 under a CNBV licence,
      // with IPAB deposit protection and a local CLABE on SPEI. Confirmed from revolut.com/es-MX
      // on 2026-09-24. Two facts stop us pricing it. Revolut Mexico receives foreign currency
      // by SWIFT, not by US ACH: a Mexican customer gets no US routing number, so a US client
      // cannot pay domestically. And the Mexican site links to a costs and commissions schedule
      // rather than printing one, so there is no inbound receiving fee for the Mexican entity.
      // The row that used to sit here carried a $3 Revolut US OUTBOUND SWIFT sending fee, the
      // wrong side of the transaction and the wrong entity, plus 0 bps from Revolut Europe. At
      // 0 bps it ranked Revolut top of the Mexico table on a number nobody published, so the
      // row was removed at review rather than re-guessed. The corridor page keeps the prose.
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.003,
        fxMarkupBps: 0,
        typicalHours: 24,
      },
      // EUR → Portuguese EUR via SEPA (no FX, same-currency SEPA transfer)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.003,
        fxMarkupBps: 0,
        typicalHours: 1,
        notes: 'EUR SEPA to Portugal; no FX conversion',
      },
    ],
    fallbackFee: {
      fixedFee: 3,
      percentageFee: 0,
      fxMarkupBps: 0,
      typicalHours: 72,
      fxMarkupEstimated: true,
      notes: 'Estimated; verify at revolut.com for your corridor',
    },
    notes: 'Standard plan. EUR/SEPA corridors: 0.3% transfer fee, near instant. Other corridors via SWIFT: $3 flat fee, 3 to 5 days. FX at mid-market on weekdays within the $1,000/month exchange allowance; +0.5% above the allowance; +1% on weekends.',
    caveat: 'Shown: weekday, within the $1,000/month FX allowance. Above the allowance: +0.5%. Weekends: +1% extra. Those allowance figures are from Revolut US; the European entity publishes different ones, so a EEA-resident account may differ. The allowance is not modelled in the rates above, which show the transfer fee only. Revolut accounts are not available to residents of Georgia or Thailand, and we found no evidence that Revolut accepts residents of Indonesia.',
  },

  // FX MARKUP, ALL ROWS, revised 2026-09-25. Every row here used to carry 200 bps, sourced
  // from an "up to 2%" line on payoneer.com/withdraw-funds. That wording is gone from that page,
  // but "up to 2%" is still live on Payoneer's withdrawal-fee explainer (last modified 2026-09-23)
  // and its Argentina page; the owner decided on 2026-11-04 to stay on the fee schedule below. The fee
  // schedule (payoneer.com/pricing and /legal/fees, last updated 1 January 2026) publishes
  // a RANGE instead: 1.2% to 4% to withdraw to a bank account, with or without conversion.
  // A range is not a rate, so no row here can be sourced. Confirmed independently by three
  // agents on 2026-09-24. The rows now carry 260 bps, the true midpoint of 1.2 to 4 (an
  // earlier pass on this project wrongly called 2% that midpoint), and every one is flagged
  // estimated, which bars Payoneer from the best value badge on every corridor. Consequence
  // to know: Payoneer held the badge on PKR, BDT and IDR, and those corridors now have no
  // badge at all rather than one awarded to a worse option. See lib/calculate.ts.
  // ─── Payoneer ──────────────────────────────────────────────────────────────
  // Source: https://www.payoneer.com/legal/fees/ (2026-06-02)
  // Source: https://payoneer.custhelp.com/app/answers/detail/a_id/6118 (FX/cross-border fee)
  // Receiving fee: 1% (from Payoneer balance/bank); FX markup: up to 200 bps on local bank withdrawals
  // Cross-currency: 1% receive + a conversion charge Payoneer publishes only as 1.2% to 4%, modelled
  // at its 2.6% midpoint = ~3.6% all-in. The $1.50 flat rate needs BOTH conditions, not one: a
  // withdrawal in your own country's local currency, AND a country on Payoneer's named flat-rate
  // list (fee schedule, last updated 1 January 2026). Georgia and Uzbekistan fail the list test. A lari or som withdrawal does meet the local-currency wording, but the withdrawal-fee explainer offers the fixed fee only for USD, EUR or GBP withdrawn to an account in that same currency, so a converted withdrawal fails that too.
  // That list contains "South Georgia and the South Sandwich Islands", which is not Georgia, and
  // counts "All EU countries" as one entry, so never quote a country count from it.
  {
    slug: 'payoneer',
    name: 'Payoneer',
    logoUrl: '/logos/payoneer.svg',
    website: 'https://www.payoneer.com',
    signupUrl: 'https://www.payoneer.com',
    // TODO: replace signupUrl with affiliate URL when Payoneer program approved
    // Affiliate template: https://www.payoneer.com/partners/[REPLACE_AFFILIATE_ID]
    affiliateLink: '',
    hasAffiliateProgram: true,
    lastVerified: '2026-06-02',
    supportedSourceCountries: ['US', 'GB', 'EU'],
    supportedDestinationCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID', 'PK', 'BD', 'NG', 'PH', 'BR', 'IN', 'CO', 'UZ', 'ZA', 'AR', 'PL', 'UA'],
    corridors: [
      // ZA and PL: 1% to receive a non-local currency, then a withdrawal involving conversion that
      // Payoneer publishes only as a 1.2% to 4% range, modelled at its 2.6% midpoint and flagged.
      // AR is the exception in this file, decided by the owner on 2026-10-23: Payoneer's own
      // Argentina page prices both the ARS and the USD withdrawal at "hasta 2%", naming the exact
      // action a reader performs, while neither global band row fits either Argentine case (a USD
      // balance paid out as pesos is local currency WITH conversion; a USD payout to an Argentine
      // USD account is non-local currency WITHOUT one). So both AR rows use 2% and stay flagged,
      // because a published ceiling is not a rate and the two Payoneer pages disagree.
      // None of these gets the flat rate. Poland looked like it might: the pricing page's 1.50
      // row reads "same country as yours, in local currency", but Payoneer's own explainer
      // conditions that on there being NO conversion, and a Pole receiving dollars who wants zloty
      // has a conversion by definition. Note that Payoneer's Argentina page also still advertises
      // a USD 36,000 annual cap the BCRA deleted on 2025-09-18, so it is stale about regulation
      // even though we treat it as authoritative about Payoneer's own prices.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'ZAR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'AR', currency: 'ARS' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 200,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: '1% to receive a non-local currency, then the up to 2% Payoneer publishes on its own Argentina page for an ARS bank withdrawal, generally within 2 business days. Priced at that ceiling rather than the 2.6% midpoint used elsewhere in this file, because the Argentina page names this exact action while the global list only has rows for local currency without conversion and non-local currency with conversion, neither of which describes a USD balance paid out as pesos. Still flagged: a ceiling is not a rate, and the two Payoneer pages disagree.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'AR', currency: 'USD' },
        fixedFee: 0,
        percentageFee: 0.03,
        fxMarkupBps: 0,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: '1% to receive plus the up to 2% Payoneer publishes for a USD withdrawal to an Argentine account, so 3% with no conversion leg, which is why it sits in percentageFee rather than in a markup. Payoneer adds "Verificar requisitos con tu banco para recepcion de USD". Flagged because 2% is a published ceiling, not a rate.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UA', currency: 'UAH' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: 'The provider the reader actually signs up for on this corridor, since Wise bars Ukrainian residents. 1% to receive a non-local currency (min 1.00). Ukraine is NOT on the named flat-rate withdrawal list, so withdrawal falls in the published 1.2% to 4% band, modelled at its 2.6% midpoint. Payoneer disagrees with itself twice: its own Ukraine page says "up to 2%" against the interbank rate, and puts the annual fee trigger at under 2,000 USD turnover where the global schedule says under 6,000 USD in any 12 consecutive months. Flagged for that reason; the real cost may sit at or under 2%. Payoneer converts at its own rate, publishes no margin for it, and publishes no minimum withdrawal we could find on its pricing pages, though the global page warns that "In some countries, a minimum fee of up to 20.00 USD or equivalent may apply". NOT confirmed on any Payoneer page we opened: that a Ukraine-registered user gets US local details with an ACH routing number.',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'PLN' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 72,
        fxMarkupEstimated: true,  // Payoneer's published conversion currency list does not include GEL, so this lari withdrawal may not exist at all
        notes: '1% receiving fee plus a withdrawal conversion charge Payoneer\'s fee schedule gives only as a 1.2% to 4% range, modelled at its 2.6% midpoint. The $1.50 flat rate does not apply on two grounds: the Payoneer fee schedule limits it to a named list of countries and Georgia is not on it (the South Georgia on that list is a British South Atlantic territory), and the Payoneer withdrawal-fee explainer offers the fixed fee only for USD, EUR or GBP withdrawn to an account in that same currency, which a lari withdrawal from a dollar balance is not. The Payoneer Manage Currencies list does not include GEL, and no Payoneer page we opened confirms a lari withdrawal, so this route may not exist at all.',
        // The guide says a lari withdrawal has not been confirmed to exist (Manage Currencies does
        // not list GEL). Priced so the model is visible, never ranked until it is confirmed.
        availability: 'unverified',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 72,
        // The guide says a lari withdrawal has not been confirmed to exist (Manage Currencies does
        // not list GEL). Priced so the model is visible, never ranked until it is confirmed.
        availability: 'unverified',
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 72,
        // The guide says a lari withdrawal has not been confirmed to exist (Manage Currencies does
        // not list GEL). Priced so the model is visible, never ranked until it is confirmed.
        availability: 'unverified',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
      },
            // IN, CO, UZ added 2026-09-25. Same basis as every other Payoneer row: 1% to receive
      // into a receiving account in a currency that is not your local currency (min 1.00 USD),
      // plus a withdrawal charge Payoneer publishes only as a 1.2% to 4% RANGE, modelled at its
      // 2.6% midpoint and flagged estimated. Re-read 2026-09-25: the pricing table has THREE
      // withdrawal rows, and BOTH percentage rows are 1.2% to 4%, "to a bank account in the
      // recipient's local currency (no currency conversion)" and "to a bank account in the
      // recipient's non-local currency (with currency conversion)". So the range is not scoped
      // to conversion cases only; do not narrow it on that basis. Uzbekistan is NOT on the list
      // eligible for the flat 1.50 USD same-currency withdrawal (that list counts "All EU
      // countries" as one entry, so never quote a country count from it), which is why there is
      // no cheap exit there at all. NOT MODELLED: Payoneer's footnote that in some countries a
      // minimum fee of up to 20.00 USD or equivalent may apply. CorridorFee has no minimum-fee
      // field, so the Uzbekistan copy carries that caveat in prose instead. Payoneer eligibility
      // for Uzbek residents could not be confirmed from any Payoneer-published source
      // (payoneer.com/about/countries/ 404s), and neither could the existence of a direct UZS
      // payout route: this row prices the conversion Payoneer may or may not offer.: 1% to receive
      // into a receiving account in a currency that is not your local currency (min 1.00 USD),
      // plus a withdrawal conversion charge Payoneer publishes only as a 1.2% to 4% RANGE,
      // modelled at its 2.6% midpoint and flagged estimated. Uzbekistan is additionally NOT on
      // Payoneer's list of countries eligible for the flat 1.50 USD same-currency withdrawal,
      // so there is no cheap exit there at all. Payoneer eligibility for Uzbek residents could
      // not be confirmed from any Payoneer-published source: payoneer.com/about/countries/ 404s.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'IN', currency: 'INR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate
        notes: 'Payoneer India withdraws eligible payments automatically, within 24 hours on its payment-request page and within 48 hours on its pricing page.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'CO', currency: 'COP' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UZ', currency: 'UZS' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 72,
        fxMarkupEstimated: true,  // range not a rate, AND Uzbek eligibility is unconfirmed
      },
      // BR: Payoneer publishes 1% to receive into a receiving account in a currency that is NOT
      // your local currency (min 1.00 USD). A Brazilian's local currency is BRL, so on a literal
      // reading a USD receipt is exactly that case, but NO Payoneer page we opened states the
      // Brazil case explicitly. Withdrawal to a bank account is published as a RANGE, 1.2% to 4%
      // (payoneer.com/pricing, read 2026-09-24). The older "up to 2%" wording is no longer on the
      // fee schedule and survives only in a Payoneer resources article, so do not cite it. 260 bps
      // is the working figure, the midpoint of that range, per the owner's cross-corridor decision
      // of 2026-11-04 covering every Payoneer row. Both halves are assumptions, so this row is flagged
      // estimated and barred from the best value badge.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BR', currency: 'BRL' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        typicalHours: 48,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; and the 1% leg is inferred
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'MX', currency: 'MXN' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'THB' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 72,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 72,
      },
      // USD -> Georgian USD bank account. NO conversion happens, but the $1.50 flat
      // withdrawal does NOT apply, and this row used to charge it. Three Payoneer-published
      // grounds, all read 2026-09-27 at review:
      //   1. payoneer.com/legal/fees ("Last updated on 1 January 2026") attaches the 1.50 USD
      //      flat rate to "a bank account in the same country as yours, in local currency (in
      //      supported countries)" and gives a NAMED list. Georgia is not on it. Read that
      //      list carefully: it DOES contain "South Georgia and the South Sandwich Islands",
      //      a British South Atlantic territory, which is a trap for anyone re-checking by
      //      eye. It also contains the UK, and counts "All EU countries" as one entry, so
      //      never quote a country count from it.
      //   2. The same schedule has TWO percentage withdrawal rows and BOTH are 1.2% to 4%,
      //      for local currency without conversion and non-local currency with conversion.
      //      The range is therefore not scoped to conversion cases; do not narrow it.
      //   3. payoneer.com/resources/how-to-use-payoneer/how-payoneer-calculates-withdrawal-fees/
      //      ("Last Modified September 23rd, 2026") states the currency condition, "the bank
      //      account must be in a country where the official currency is the same", with the
      //      deciding example that "a US Dollar bank account in the United States is eligible
      //      for this type of withdrawal, but a US Dollar bank account in Germany is not".
      //      It ALSO adds a billing-address test: "The country where your billing address is
      //      registered is key", and "if your billing address is in the UK and you want to
      //      withdraw USD to a US Dollar bank account, you are not eligible." A Georgia-billing
      //      customer withdrawing USD fails on both tests, wherever the account sits.
      // PRICED AT 3.6%, NOT 3.0%. The resources page puts an ineligible withdrawal at "up to
      // 2%"; the dated fee schedule puts every non-flat-rate withdrawal at 1.2% to 4%. They
      // disagree, a range is not a rate, and this file already resolved that conflict once for
      // every other Payoneer row (see the FX MARKUP block comment above): 1% to receive plus
      // the 2.6% midpoint, flagged estimated. A 2% carve-out here would contradict that rule
      // on the strength of a marketing article rather than the legal schedule.
      // RANKING CONSEQUENCE, do not change this row without reading it. The Georgia dollar
      // table has exactly three rows (Wise, bank wire, Payoneer) and all three carry 0 bps, so
      // ordering is pure fee ordering. At the hardcoded 1,000 USD comparison amount: Wise
      // 9.11, bank wire 35.00, Payoneer 30.00 at 3.0% or 36.00 at 3.6%. So 3.0% puts Payoneer
      // SECOND and 3.6% puts it LAST, by one dollar, against a 35.00 wire fee that is itself an
      // assumption. At 2,000 USD it is last either way (60.00 or 72.00 against 35.00). The
      // corridor copy was rewritten at the same review to say "at or near the bottom" rather
      // than asserting an ordering that turns on a one-dollar margin between two figures
      // Payoneer does not publish.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'USD' },
        fixedFee: 0,
        percentageFee: 0.036,
        fxMarkupBps: 0,
        typicalHours: 72,
        fxMarkupEstimated: true,
        notes: '1% receiving fee plus a withdrawal charge Payoneer\'s fee schedule gives only as a 1.2% to 4% range, modelled at its 2.6% midpoint. A Georgian USD account is not eligible for the $1.50 flat rate: Georgia is not on Payoneer\'s flat-rate country list, and the US dollar is not Georgia\'s local currency. No FX conversion, so no spread.',
        // 1% to receive (published minimum 1.00 USD) plus the 2.6% midpoint of the 1.2% to 4% withdrawal
        // range, both on the amount sent, so the 1,000 USD figure stays 36.00. Only amounts under 100 change.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
          { label: 'Withdrawal fee (estimate)', percent: 0.026 },
        ],
      },
      // EUR → Georgian EUR bank account. Same correction as the USD row above: no
      // conversion, but Georgia's official currency is not the euro, so the account fails
      // Payoneer's same-currency eligibility test and the withdrawal is priced at up to 2%
      // rather than free. This row previously charged the 1% receiving fee alone.
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.036,
        fxMarkupBps: 0,
        typicalHours: 72,
        fxMarkupEstimated: true,
        notes: '1% receiving fee plus a withdrawal charge Payoneer\'s fee schedule gives only as a 1.2% to 4% range, modelled at its 2.6% midpoint. A Georgian EUR account is not eligible for the flat same-currency rate: Georgia is not on Payoneer\'s flat-rate country list, and the euro is not Georgia\'s local currency. No FX conversion, so no spread.',
      },
      // EUR → Portuguese EUR (SEPA, no FX — 1% receiving fee)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 0,
        typicalHours: 24,
        notes: '1% receiving fee; no FX conversion (SEPA)',
      },
      // USD → Pakistani PKR bank account
      // Source: payoneer.com/legal/fees/ (re-read 2026-09-24): 1% receiving fee, plus a withdrawal
      // conversion charge published as a RANGE of 1.2% to 4%. The old "up to 2%" wording is gone.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PK', currency: 'PKR' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
        notes: '1% receiving fee plus a withdrawal conversion charge Payoneer publishes as 1.2% to 4%, modelled at the 2.6% midpoint. PKR withdrawal to local bank.',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
      // USD → Bangladeshi BDT bank account
      // Source: payoneer.com/legal/fees/ (last updated 1 January 2026, re-read 2026-10-27): 1% to
      // receive via a non-local-currency receiving account, then a bank withdrawal Payoneer publishes
      // only as 1.2% to 4%. Modelled at the 2.6% midpoint and flagged estimated. Payoneer-to-bKash ~3% + $1.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BD', currency: 'BDT' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
        notes: '1% receiving fee plus a withdrawal conversion charge Payoneer publishes as 1.2% to 4%, modelled at the 2.6% midpoint; bKash route ~3% + $1 instead',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
      // USD → Nigerian NGN bank account
      // Source: payoneer.com/legal/fees/ (re-read 2026-09-24): 1% receiving, plus a withdrawal
      // conversion charge published as 1.2% to 4%, not the "up to 2%" this row used to cite.
      // Annual fee threshold: 6,000 USD received in 12 months. payoneer.custhelp.com a_id 43738
      // lists Nigeria at that figure from 23/02/2026, matching the fee schedule (read 2026-10-30).
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
        notes: '1% receiving fee plus a withdrawal conversion charge published as 1.2% to 4%, modelled at 2.6%; $29.95/year if under the activity threshold (help center currently $6,000/year)',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
      // USD → Philippine PHP bank account, GCash, or GoTyme
      // Source: payoneer.com country guide for PH, plus the fee schedule: 1% receiving, and a
      // withdrawal conversion charge published as 1.2% to 4% rather than as "up to 2%".
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'PHP' },
        fixedFee: 0,
        percentageFee: 0.01,
        fxMarkupBps: 260,
        fxMarkupEstimated: true,  // published as a 1.2% to 4% range, not a rate; 2.6% is its midpoint
        typicalHours: 48,
        notes: '1% receiving fee plus a withdrawal conversion charge published as 1.2% to 4%, modelled at 2.6%. PHP withdrawal to bank or GoTyme; GCash payouts may add a GCash-side cash-in fee, priced by funding source and not confirmed from a GCash primary source; whether the PHP 8,000/month free-then-2% figure applies to Payoneer or only to over-the-counter cash-ins is unresolved, and some sources report a flat 1% instead; verify in app',
        // 1% to receive with a published minimum of 1.00; the conversion stays in fxMarkupBps.
        feeComponents: [
          { label: 'Receiving fee', percent: 0.01, min: 1 },
        ],
      },
    ],
    fallbackFee: {
      fixedFee: 0,
      percentageFee: 0.01,
      fxMarkupBps: 200,
      typicalHours: 96,
      fxMarkupEstimated: true,
      notes: 'Estimated; verify at payoneer.com for your corridor',
    },
  },

  // ─── PayPal ────────────────────────────────────────────────────────────────
  // Source: https://www.paypal.com/us/webapps/mpp/merchant-fees (2026-05-29)
  // Source: https://www.paypal.com/us/cshelp/article/what-are-the-cross-border-fees-when-selling-internationally-help550
  // Scenario: freelancer (Personal account) receiving international commercial payment
  // Cross-border receiving fee: 4.4% + $0.30 fixed (deducted from received amount)
  // FX markup: ~3.5% above mid-market (embedded in quoted conversion rate, not shown as line item)
  // Georgia (GEL) not reliably supported — falls back
  {
    slug: 'paypal',
    name: 'PayPal',
    logoUrl: '/logos/paypal.svg',
    website: 'https://www.paypal.com',
    signupUrl: 'https://www.paypal.com/us/business',
    affiliateLink: '',
    hasAffiliateProgram: false,
    caveatScope: 'fallback',
    lastVerified: '2026-08-27',
    supportedSourceCountries: ['US', 'GB', 'EU'],
    supportedDestinationCountries: ['US', 'GB', 'EU', 'PT', 'MX', 'TH', 'ID', 'NG', 'PH', 'BR', 'IN', 'CO', 'ZA', 'AR', 'PL', 'UA'],
    corridors: [
      // All three from PayPal's own country fee schedules, read 2026-10-20, and none is flagged
      // because every component is published. South Africa: 4.40% plus 0.30 to receive and 3.0%
      // conversion, with withdrawal still routing through FNB at up to 1.51%, which has no field
      // here and lives in the copy. Argentina: 5.40% plus 0.30, 3.50% conversion, ARS 75 per
      // withdrawal, and PayPal's Argentine schedule prices only a peso withdrawal, which is why a
      // PayPal user most likely cannot use the BCRA dollar-retention exemption. NOT asserted as a
      // rule: PayPal states nowhere that dollar withdrawals in Argentina do not exist, and the copy
      // hedges accordingly. Poland: 2.90% plus a 1.99% other-markets surcharge, so 4.89%, then
      // 3.00% on conversion.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'ZAR' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 300,
        typicalHours: 48,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'AR', currency: 'ARS' },
        fixedFee: 0.30,
        percentageFee: 0.054,
        fxMarkupBps: 350,
        typicalHours: 48,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UA', currency: 'UAH' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 300,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: 'Two PayPal documents point different ways and the copy reports the conflict rather than resolving it. The Ukrainian CONSUMER schedule frames Ukraine as temporary humanitarian relief for PERSONAL accounts, "up to and including March 31, 2027 until further notice" (Ukraine-paypal-fees-31-March-2027.pdf, read 2026-12-30; it replaced the December 31, 2026 version with the same Ukraine conversion, receiving and withdrawal rows), prices personal transactions and conversions only, and has no bank-withdrawal row for Ukraine at all. The MERCHANT schedule lists Ukraine and puts it in "all other markets" for receiving international transactions at 4.40% plus a fixed fee, 0.30 on USD, which is what this row prices. We could NOT confirm that commercial receiving can actually be enabled on a Ukrainian account: PayPal\'s own Ukrainian help article served a security interstitial, and the loudest third party asserting it cannot sells a workaround. Do not read this row as proof it works. The 300bps markup is PUBLISHED, not assumed: PayPal\'s Ukrainian merchant fee page puts Ukraine under South East Europe at 3.0% above the base exchange rate for conversions when receiving payments, adding funds, withdrawing and moving money between balances, and at 4.0% for conversions when making payments or on refunds beyond a day, so 3.0% is the leg this row needs. Read 2026-10-23. CONFLICT on that leg, read 2026-11-18: the Ukrainian personal schedule PDF (Ukraine-paypal-fees-31-Dec-2026.pdf, file dated 2026-08-19) lists Ukraine at "No Fee" for "Converting balance, transfers, and payments received into another currency", while the general consumer page (last updated 28 October 2026) says 3.0%. Kept at 3.0% because the merchant page prices commercial receiving; the corridor copy reports the conflict. fxMarkupEstimated stays TRUE, because what we still cannot confirm is whether commercial receiving can be switched on for a Ukrainian account at all.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'PLN' },
        fixedFee: 0.30,
        percentageFee: 0.0489,
        fxMarkupBps: 300,
        typicalHours: 48,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0.30,
        percentageFee: 0.0489,
        fxMarkupBps: 300,
        typicalHours: 24,
        notes: '2.90% plus 0.30 USD, plus 1.99% for a payer outside the EEA and UK, so 4.89%; 3.0% above base rate to convert. paypal.com/pt merchant fees, updated 4 November 2026.',
      },
      // IN: paypal.com/in business fees, 4.40% plus a fixed fee (0.30 USD on USD received,
      // 3.00 INR on INR), and 3.0% above the base exchange rate. CO deliberately absent:
      // no Colombia-specific PayPal fee page was opened, so there is no row to write.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'IN', currency: 'INR' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 300,
        typicalHours: 24,
      },
      // BR: paypal.com/br/webapps/mpp/merchant-fees. Commercial payment 4.79%, plus a further
      // 1.61% because the payer is international, plus a fixed fee by currency received (0.30 USD here), plus 3.50% above the base
      // exchange rate when the payment arrives in another currency. Withdrawal to a linked
      // Brazilian bank by standard transfer is free. Modelled as 6.40% (4.79 + 1.61) and 350 bps.
      // The fixed fee follows the currency received: 0.30 USD on a USD payment, which is this row.
      // 0.60 BRL applies only to BRL receipts.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BR', currency: 'BRL' },
        fixedFee: 0.30,
        percentageFee: 0.064,
        fxMarkupBps: 350,
        typicalHours: 24,
      },
      // USD -> COP. Both legs from PayPal's own Colombian pages, read 2026-09-27.
      // paypal.com/co/webapps/mpp/merchant-fees: a Colombian seller receiving a commercial payment
      // from a buyer outside Colombia pays 5.40% plus a fixed fee, which is 0.30 for dollars.
      // paypal.com/co/webapps/mpp/paypal-fees: conversion is 3.50% above PayPal's own base rate for
      // the AMERICA region, and withdrawal to a Colombian bank account costs COP 3,500.
      // Stacked that is roughly 9% on a 1,000 invoice before the base rate itself, which makes this
      // the most expensive row on the corridor by a wide margin and the reason the page exists for
      // anyone currently using PayPal. NOT flagged estimated: every component is published. The
      // COP 3,500 payout fee has no field in CorridorFee and lives in the corridor copy instead.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'CO', currency: 'COP' },
        fixedFee: 0.30,
        percentageFee: 0.054,
        fxMarkupBps: 350,
        typicalHours: 24,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'MX', currency: 'MXN' },
        fixedFee: 0.30,
        percentageFee: 0.0445,
        fxMarkupBps: 350,
        typicalHours: 24,
        // paypal.com/mx/webapps/mpp/merchant-fees, updated 13 Oct 2026, read 2026-11-17: 3.95% to receive a commercial
        // payment plus 0.50% for a payer outside Mexico, 0.30 USD fixed on a USD payment, 3.50% above base rate to
        // convert a payment received in another currency. Every component published, so not flagged estimated.
        // The page says all amounts and percentages are subject to IVA. Not folded in (it would reach the spread too,
        // and how is not stated) and not in missingCosts (that would unrank the row and reorder the $100 table, which
        // is an owner decision). The corridor copy says the figures exclude IVA.
      },
      // Thailand: the 2022 relaunch removed friends and family and Payouts, NOT commercial receiving
      // (see the corrected note on this row). Personal-account identity verification runs through
      // NDID and PayPal's relaunch FAQ says IDs without a 13-digit Thai national ID number cannot be
      // accepted, so foreign residents are unlikely to be approved for a personal account. A Thai-registered business account is the reported route for
      // freelance income. The fee row below is the generic personal-account model and does
      // not describe that route. Verify current before relying on it.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'THB' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 300,
        typicalHours: 24,
        // 350 bps corrected to 300 at review 2026-09-24: PayPal Thailand publishes 3.00% above its
        // base rate, not 3.50%. The old note was also FACTUALLY WRONG and is replaced. Personal
        // accounts CAN receive goods and services payments; the 2022 relaunch removed friends and
        // family and Payouts (Mass Pay), not commercial receiving. Confirmed from the relaunch FAQ
        // and, post-relaunch, from the PayPal (Thailand) Limited user agreement (search index labels it
        // 'Last updated on 1 July 2024'; a 20 February 2024 version could not be found, 2026-11-08). The 11.00 THB fixed fee applies to amounts received IN BAHT, so the
        // 0.30 USD stays on this row, which prices a USD receipt.
        notes: 'PayPal Thailand publishes 4.40% plus a fixed fee for cross-border commercial payments, 3.90% domestic, an 11.00 THB fixed fee on amounts received in baht, and 3.00% currency conversion above its base rate, rising to 4.00% on conversions when sending a payment and on refunds received more than a day after the original payment. Personal accounts CAN receive goods and services payments. Verification needs a 13-digit Thai national ID, so foreign residents of Thailand are unlikely to be approved for a personal account. Withdrawal to a Thai bank is free at 5,000 THB or more. PayPal Thai fee pages still carry 2021 effective dates. Verify current.',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 350,
        typicalHours: 24,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 350,
        typicalHours: 24,
        notes: 'PayPal available in Indonesia; limited local withdrawal options',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 350,
        typicalHours: 24,
      },
      // EUR → Portuguese EUR (cross-border fee applies, but no FX conversion needed)
      // Source: paypal.com cross-border fees — 4.4% + €0.35 for personal international receiving
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 0.35,
        percentageFee: 0.044,
        fxMarkupBps: 0,
        typicalHours: 1,
        notes: '4.4% + €0.35 cross-border receiving fee; no FX conversion (EUR→EUR)',
      },
      // USD to Nigerian NGN via Paga (launched Jan 27 2026). Sources read 2026-10-29:
      // paypal.com/ng/webapps/mpp/merchant-fees (updated 28 Oct 2026): seller NG, buyer all markets,
      // 4.90% + fixed fee; USD fixed fee 0.30. help.paga.com article 35000305311: withdrawal fees
      // $3 + 3% of the transaction amount, which include PayPal charges and currency conversion
      // charges. PayPal's own third-party withdrawal row (2.0% + 1.50 USD) is NOT added on top: Paga
      // says its figure includes PayPal's charges, and 2% + 1.50 fits inside 3% + 3. Paga publishes
      // no rate margin, so the rate stays a missing cost rather than an invented bps figure.
      // Withdrawals are $4 to $5,000 each; above that a second $3 applies, which this does not model.
      // fixedFee/percentageFee are the exact linear form of the two components (3.291 + 7.753%).
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 3.29,
        percentageFee: 0.07753,
        fxMarkupBps: 0,
        fxMarkupEstimated: true,
        typicalHours: 48,
        notes: 'Via Paga: 4.90% + $0.30 PayPal international commercial receiving fee, then Paga withdrawal $3 + 3% (Paga says this includes PayPal and conversion charges); Paga rate margin unpublished; withdrawals $4 to $5,000 each',
        feeComponents: [
          { label: 'PayPal receiving fee', percent: 0.049, fixed: 0.30 },
          { label: 'Paga withdrawal fee', percent: 0.03, fixed: 3, basis: 'remaining' },
        ],
        missingCosts: ["Paga's exchange rate on the naira payout"],
      },
      // USD → Philippine PHP: widely used in PH; 4.4% + $0.30 cross-border receiving
      // + 3.0% currency conversion, both from paypal.com/ph/webapps/mpp/merchant-fees (updated 28 Oct 2026). GCash charges a cash-in fee on the PayPal-to-GCash
      // step and prices it by funding source (PayPal vs Payoneer vs linked bank vs OTC).
      // help.gcash.com is egress-blocked for our agents and the blog figures conflict, so we
      // publish no number for it; not modeled below.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'PHP' },
        fixedFee: 0.30,
        percentageFee: 0.044,
        fxMarkupBps: 300,
        typicalHours: 48,
        notes: '4.4% + $0.30 cross-border receiving + 3.0% currency conversion (PayPal Philippines fees page, last updated 28 Oct 2026); GCash adds a cash-in fee on the PayPal-to-GCash step, priced by funding source and reported at about 1% for PayPal-funded cash-ins on ordinary amounts (not confirmed from a GCash primary source; large-amount behaviour unclear; verify in app; not modeled here)',
      },
    ],
    fallbackFee: {
      fixedFee: 0.30,
      percentageFee: 0.044,
      fxMarkupBps: 350,
      typicalHours: 24,
      fxMarkupEstimated: true,
      notes: 'PayPal has limited or no GEL (Georgia) support; use Wise or Revolut',
    },
    notes: 'Georgia (GEL) not reliably supported. Fees shown are for Personal-account cross-border receiving. FX markup ~3.5% above mid-market.',
    caveat: 'Fees vary by account type and sender country. Shown: Personal-account international receiving (4.4% + $0.30 + 3.5% FX).',
  },

  // ─── GrabrFi ───────────────────────────────────────────────────────────────
  // Source: https://grabrfi.com/pricing (2026-06-02)
  // Freelancer-focused; USD checking product. Account eligibility is a fixed list of countries whose
  // residents GrabrFi offers accounts to, and help.grabrfi.com disagrees with itself: the availability
  // article lists 49 countries (read 2026-12-17; includes PH, GE and UZ, excludes TH and ID), while the
  // requirements article gives ID rules for only 26 (no PH, no GE). Portugal is on both lists but GrabrFi EUR payout to a Portuguese
  // bank is unconfirmed, so PT is not listed as a destination. The fee schedule effective 2026-11-27 lists
  // local-currency withdrawal for AR, BO, CO, MX, PE, NG, BR and UY only.
  {
    slug: 'grabrfi',
    name: 'GrabrFi',
    logoUrl: '/logos/grabrfi.svg',
    website: 'https://grabrfi.com',
    signupUrl: 'https://www.grabrfi.com/en',
    affiliateLink: 'https://app.grabrfi.com/sign-up?invite-code=kqMCKAcsollV&itm_source=app&itm_medium=referral&itm_campaign=invite_friend_promo&itm_content=ios_invite_screen',
    hasAffiliateProgram: true,
    lastVerified: '2026-08-27',
    supportedSourceCountries: ['US'],
    // MX removed from DESTINATIONS 2026-09-24. The Mexico withdrawal fee is $2 per help.grabrfi.com's
    // full schedule of fees (effective 2026-11-27), read 2026-12-08.
    // Earlier readings of 0.3% or a per-country table without Mexico were secondary sources.
    // Mexico not re-added here because the spread is unpublished. The spread is
    // confirmed ABSENT: GrabrFi publishes none, the rate is shown in-app and locked at
    // confirmation with the margin embedded. Two unknowns on the one provider this site earns
    // a referral commission from is not something to print a price for, so GrabrFi is unranked
    // and appears as prose only on the corridor page. The US$10 bank rejection fee is on GrabrFi's
    // own withdrawal guide (help.grabrfi.com, read 2026-12-29), but its terms say a rejected withdrawal is refunded
    // minus the withdrawal fee, and the 2026-11-27 schedule lists only a $1 misdirected ACH return fee.
    supportedDestinationCountries: ['US', 'GB', 'EU'],
    corridors: [],
    fallbackFee: {
      fixedFee: 0,
      percentageFee: 0.01,
      fxMarkupBps: 100,
      typicalHours: 48,
      fxMarkupEstimated: true,
      notes: 'GrabrFi coverage expanding; verify at grabrfi.com for your corridor',
    },
  },

  // ─── Western Union ─────────────────────────────────────────────────────────
  // Source: https://www.westernunion.com/us/en/transfer-fees.html (2026-05-27)
  // Source: https://www.westernunion.com/us/en/send-money-to-georgia.html (2026-05-27)
  // Source: https://bestexchangerates.com/rates/western-union-usd-to-thb-foreign-transfers (150 bps confirmed)
  // Source: https://bestexchangerates.com/rates/western-union-usd-to-mxn-foreign-transfers (150 bps confirmed)
  // Source: https://bestexchangerates.com/rates/western-union-usd-to-eur (100 bps confirmed)
  // Source: https://fxpal.com/guides/western-union-fee-guide-costs-explained/
  // Bank deposit modeled. FX markup embedded in quoted rate (not disclosed as line item).
  // FX markup by corridor: GEL ~500 bps (minor corridor); MXN/THB ~150 bps; EUR ~100 bps; IDR ~175 bps
  {
    slug: 'western-union',
    name: 'Western Union',
    logoUrl: '/logos/western-union.svg',
    website: 'https://www.westernunion.com',
    signupUrl: 'https://www.westernunion.com',
    affiliateLink: '',
    hasAffiliateProgram: false,
    routeType: 'sender-transfer',
    lastVerified: '2026-07-05',
    supportedSourceCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID'],
    supportedDestinationCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID', 'PK'],
    corridors: [
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 5,
        percentageFee: 0,
        fxMarkupBps: 500,
        typicalHours: 24,
        fxMarkupEstimated: true,  // ~500 bps is an inline minor-corridor assumption, no cited source
        notes: 'Bank deposit; ~5% FX spread on GEL (minor corridor). Cash pickup fees differ.',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 4,
        percentageFee: 0,
        fxMarkupBps: 500,
        typicalHours: 24,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 4,
        percentageFee: 0,
        fxMarkupBps: 500,
        typicalHours: 24,
      },
      // Verified 2026-06-02: ~1.5% all-in online bank-deposit (range 0.5–2.5% by method)
      // $3 flat send fee + ~1.5% FX spread (westernunion.com US→EUR online bank)
      // 100 bps per the cited bestexchangerates USD to EUR check above; the row
      // previously carried 150 bps, which matched no source in this file and
      // disagreed with both the header comment and the GBP → PT row.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 3,
        percentageFee: 0,
        fxMarkupBps: 100,
        typicalHours: 24,
        // 100 bps from bestexchangerates.com only; westernunion.com's Portugal page showed unfilled placeholders
        // and a free-first-transfer promotion on 2026-11-07, so the markup is an estimate.
        fxMarkupEstimated: true,
      },
      // ~150 bps FX spread from bestexchangerates.com only (third party, 403 to us on 2026-11-10), hence
      // flagged estimated. westernunion.com/us/en/send-money-to-mexico.html showed no rate and no standard
      // fee on 2026-11-10, plus a first-transfer promotion (no fee to bank accounts and mobile wallets until 15 Dec).
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'MX', currency: 'MXN' },
        fixedFee: 5,
        percentageFee: 0,
        fxMarkupBps: 150,
        // westernunion.com says bank account transfers take one to five business days, real time at several major banks (2026-11-10)
        typicalHours: 24,
        // westernunion.com/us/en/send-money-to-mexico.html, read 2026-11-17: "$2,750 for receiving in a bank account, or the
        // equivalent in Mexican pesos, by person, transaction or day". calculate() prices a larger send as one transfer but
        // leaves it unranked (status 'over-cap'). The bank account and wallet promotion was set to end on 15 December 2026 (promotion.html still lists that expiry on 2026-12-22); on 2026-12-22 the Mexico page instead showed a new customer $0 fee on a first online transfer, with no end date and no standard fee.
        maxAmount: 2750,
        fxMarkupEstimated: true,
        notes: 'Strong US→MX network; near-instant cash pickup available',
      },
      // ~150 bps FX spread from bestexchangerates.com only, hence flagged estimated. westernunion.com/us/en/send-money-to-thailand.html showed fee and rate placeholders only on 2026-10-25 and again on 2026-11-15, plus a first digital transfer promo (no fee, promo rate up to 2,500 USD, limited time). It says delivery typically takes up to two banking days; typicalHours 24 sits inside that.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'THB' },
        fixedFee: 5,
        percentageFee: 0,
        fxMarkupBps: 150,
        typicalHours: 24,
        fxMarkupEstimated: true,
        notes: 'Neither the $5 transfer fee nor the 1.5% spread is published by Western Union for this corridor: the spread is from a third party tracker, and Western Union\'s own Thailand page showed only blank placeholders for fee and rate when checked on 2026-10-25. That page advertises no transfer fee and a special rate on a first digital transfer up to 2,500 USD, as a limited time offer. Verify current.',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 3,
        percentageFee: 0,
        fxMarkupBps: 100,
        typicalHours: 24,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 4,
        percentageFee: 0,
        fxMarkupBps: 175,
        typicalHours: 24,
        fxMarkupEstimated: true,  // no Indonesia-specific rate or spread found from any source
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 5,
        percentageFee: 0,
        fxMarkupBps: 175,
        typicalHours: 24,
        // fixedFee is not published: WU's US send page for Indonesia (read 2026-11-16) shows no standard fee, only $0 on a
        // first online transfer, and no markup. Our assumption; the row is fxMarkupEstimated, which bars it from the badge.
        fxMarkupEstimated: true,  // no Indonesia-specific rate or spread found from any source
      },
      // EUR → Portuguese EUR via WU (SEPA-zone, no FX conversion)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 1.50,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 1,
        notes: 'EUR SEPA transfer within SEPA zone; no FX conversion',
      },
      // USD → Pakistani PKR bank deposit
      // Source: PRI corridor pricing on westernunion.com country pages (rechecked 2026-08-10) -- $0 online fee for bank deposits over $200
      // Scope caveat: PRI is a home remittance scheme; WU publishes no commercial rate for this corridor, so 0 fee + 200bps are personal remittance terms
      // SBP EPD Circular Letter No. 12 of 2026 ended the TT Charges Incentive Scheme from 2026-07-01 but directs ADs to keep qualifying home remittances free of cost
      // PKR is a minor corridor; the ~2% FX spread is an estimate from third-party cross-rate comparison, not a WU-published figure
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PK', currency: 'PKR' },
        fixedFee: 0,
        percentageFee: 0,
        fxMarkupBps: 200,
        typicalHours: 48,
        fxMarkupEstimated: true,  // ~2% spread is a third-party cross-rate estimate, not WU-published
        personalRemittancePricing: true,
        notes: '$0 online fee for transfers over $200 to bank accounts or mobile wallets (Pakistan Remittance Initiative; not valid on credit cards, one such transfer every 24 hours) + ~2% FX spread, both personal remittance terms. PRI is a home remittance scheme and does not cover business transfers; WU commercial pricing for this corridor is unpublished. Bank deposit to HBL, UBL, MCB.',
      },
    ],
    fallbackFee: {
      fixedFee: 5,
      percentageFee: 0,
      fxMarkupBps: 400,
      typicalHours: 24,
      fxMarkupEstimated: true,
      notes: 'Estimated; verify at westernunion.com for your corridor',
    },
  },

  // ─── Bank Wire ─────────────────────────────────────────────────────────────
  // Typical international wire from major US/EU bank (Chase, BoA, HSBC, Barclays)
  // EU→EU routes use SEPA (€2 flat, ~1h). SWIFT routes: $35 flat + ~1% FX = ~3.5–4.5% effective.
  {
    slug: 'bank-wire',
    name: 'Bank Wire',
    logoUrl: '/logos/bank-wire.svg',
    website: 'https://www.swift.com',
    // No signupUrl — bank wire is a method, not a product to sign up for
    affiliateLink: '',
    hasAffiliateProgram: false,
    caveatScope: 'fallback',
    routeType: 'sender-transfer',
    lastVerified: '2026-06-02',
    supportedSourceCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID', 'BR'],
    supportedDestinationCountries: ['US', 'GB', 'EU', 'GE', 'PT', 'MX', 'TH', 'ID', 'PK', 'BD', 'NG', 'PH', 'BR', 'IN', 'CO', 'UZ', 'ZA', 'AR', 'PL', 'UA'],
    corridors: [
      // ZA: the row is priced on Standard Bank. Personal Forex pricing
      // guide 2026, Transaction fees page: inward telegraphic transfers, Online/App 0.5% with a
      // R165 minimum and a R622 maximum, plus R143 additional telecommunication fees. Physical
      // channel is 0.73%, R244, R1 047, same R143. At 16.4341 the minimum bites below about
      // USD 2,000, so the real cost there is R165 plus R143, about 18.74. Modelled as that flat
      // figure because CorridorFee has no minimum or maximum field; it is correct to roughly
      // USD 2,000 and TOO LOW above it (about 33.70 at USD 5,000), and the copy now says so
      // explicitly rather than only carrying the structure. Checked 2026-10-21 that neither model
      // shape changes the ranking at 1,000 or 5,000. FNB's guide for 1 July 2026 to
      // 30 June 2027 charges 0.55% on a digital global receipt above R10,000, min R175, max R450.
      // Capitec's personal fee schedule charges a fixed R100 to receive an international payment in
      // the version printed 27/08/2026 (R50 in V.34.0, generated 17/04/2026); its business forex
      // schedule returned 403 when last tried. Neither publishes a margin. Rebasing this row on
      // either moves bank wire above Payoneer at USD 1,000 (FNB 964.71, Capitec about 969 at R100,
      // against Payoneer 964.26), so it is held for the owner, Capitec re-read 2026-11-01.
      // AR: the Argentine side is free BY REGULATION. BCRA texto ordenado point 2.2.2.1: "Las
      // entidades no podran cobrar comisiones por estas operaciones", confirmed in CIRA's
      // reproduction of Com. A 8330. But the SAME sentence preserves pass-through of documented
      // foreign intermediary charges at cost, and a plain wire pre-funds nothing, so the recipient
      // CAN land short. Banco Macro is not a usable source for any of this: both macro.com.ar URLs
      // are encrypted PDF forms that no agent has opened. The 35 is the carried US sending figure,
      // unsourced, which is why the row is flagged and the copy now calls it a placeholder.
      // PL: mBank's eKonto walutowe is free to open and run but publishes no inbound fee, so 35 is
      // the carried US sending figure. Its spread is unpublished, and into an account whose
      // currency does not match it crosses twice, buy then sell.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'ZAR' },
        fixedFee: 18.74,
        percentageFee: 0,
        fxMarkupBps: 250,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ZA', currency: 'USD' },
        fixedFee: 18.74,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'AR', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UA', currency: 'UAH' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: 'The RECIPIENT side is free, which is unusual. monobank: "Відправлення та отримання SWIFT-переказів тепер за 0 грн", with SWIFT in USD, EUR, PLN, GBP, CAD and CHF "протягом 1-2 робочих днів", which is what typicalHours 48 rests on. PrivatBank: free on a personal current account or premium card, 1% on payout and internet cards, no commission of its own, correspondent banks may still deduct. Its IT FOP package prices opening and the monthly RKO fee at nothing, verbatim on privatbank.ua/package-propositions-for-it-specialists. Same-day FX crediting is NOT a property of the inbound payment: the bank\'s December 2024 announcement of the package says it as a property of an extended currency TRADING SESSION, while the IT companies page, re-read 2026-11-04, lists "Зарахування іноземної валюти - день у день" under its currency operations heading next to the extended trading session, prices "Купівля/продаж валюти" at "Не тарифікується" on IT Expert, and puts Payoneer credits to FOP accounts at 08:00 to 20:00 on working days. Neither the earlier 17:00 cutoff nor the volume wording is on it any more. So the 35 here is the CLIENT\'s US sending bank, carried from other corridors and unsourced, hence the flag. The spread is set to ZERO because nothing published supports a number: on 2026-10-23 PrivatBank\'s own pages showed USD buy 44.95 in the header ticker and 45.05 in the branch table against an NBU official rate of 45.051, so the observable gap was between nothing and about 22bps, and an earlier 44.8 against 45.07 reading did not reproduce. PrivatBank\'s own FAQ also says the branch rate is the cash desk rate while the card rate is the one used for online payments and transfers to your own currency card, so a branch board is not the rate a bank applies to an inbound non-cash credit. fxMarkupEstimated stays TRUE because the 35 remains an unsourced placeholder. Neither bank publishes an exchange margin, and neither publishes an inbound commission for a FOP FX account specifically, so the free figure is read off personal and package schedules.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UA', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 48,
        fxMarkupEstimated: true,
        notes: 'Holding dollars rather than converting. Nothing to receive at either bank we could price, no conversion, so the only cost is the client\'s sending bank. With the Wise row gone there is no other priced dollar route here, so this row is the dollar option by default rather than by comparison. The page argues for it because the spread lands only when you choose to sell, not because the 35 beats anything: the 35 is an unsourced placeholder for the client\'s sending bank, identical to the figure on the hryvnia row, and should not be read as a ranking.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'PLN' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 250,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PL', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
        notes: '$25 to 45 sending fee + $10 to 25 correspondent fee; may arrive as USD then converted locally',
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 28,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'GEL' },
        fixedFee: 30,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
      },
      // Verified 2026-06-02: $25–45 sending fee + bank FX markup ~1%; ~3.5% effective all-in
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 100,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 72,
      },
      // IN, CO, UZ. No bank schedule of charges could be opened for any of the three, which
      // is the normal state for this provider: it is a category, not a company. Fees carried
      // from other wire corridors and flagged estimated accordingly. Uzbekistan is the one
      // corridor where the wire is the route we actually recommend, because a resident may
      // hold a domestic USD account and SQB publishes free account opening and shows no tariff
      // line charging for inbound non-cash foreign currency. That second half is an absence of
      // a charge, not a stated zero, and the reader-facing copy is hedged accordingly. What nobody publishes anywhere is what the
      // correspondent banks deduct in transit, and on small invoices that is what eats the money.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'IN', currency: 'INR' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 200,
        typicalHours: 72,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'CO', currency: 'COP' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 250,
        typicalHours: 72,
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UZ', currency: 'UZS' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 43,
        typicalHours: 72,
                // 43 bps re-derived 2026-09-25 from two primary sources read directly, then re-confirmed
        // by the reviewer the same day. Trustbank's live table at its own 18:00 timestamp: USD BUY
        // 11,780, SELL 11,880. CBU reference 11,830.87 (confirmed in CBU's own JSON, dated
        // 25.09.2026). A recipient converting an INBOUND wire SELLS dollars to the bank, so the
        // side that applies is the BUY rate: (11830.87 - 11780) / 11830.87 = 0.430%.
        // The previous 26 bps used the sell side and reconciled with nothing; it traced to a
        // research observation of buy 11,800 taken earlier in the day.
        // WHY NOT half the bid-ask, which was the arguable alternative at 46 bps: it measures the
        // bank's round-trip dealing margin, which no single recipient pays, and it is unstable.
        // The sell rate moved 11,890 to 11,880 inside 25.09.2026, taking half the bid-ask from
        // 46 bps to 42, while the buy rate did not move and the buy-derived figure held at 43.
        // Still ONE bank on ONE day, and Trustbank publishes a single undifferentiated table with
        // no cash or non-cash label, hence still estimated. Trustbank's live
        // table: USD BUY 11,780, SELL 11,890. CBU reference 11,830.87 (confirmed in CBU's own
        // JSON, dated 25.09.2026). A recipient converting an INBOUND wire SELLS dollars to the
        // bank, so the side that applies is the BUY rate: (11830.87 - 11780) / 11830.87 = 0.430%.
        // The previous 26 bps used the sell side and reconciled with nothing; it traced to a
        // research observation of buy 11,800 taken earlier in the day. Half the bank's own
        // bid-ask is 46 bps, which is an arguable alternative. Still ONE bank on ONE day, and
        // Trustbank publishes a single undifferentiated table with no cash or non-cash label,
        // hence still estimated.
        fxMarkupEstimated: true,
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'UZ', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 72,
        // The 35 is carried from the other wire corridors with no published schedule behind it,
        // same as UZ/UZS which was already flagged. This row was not, which was an oversight.
        fxMarkupEstimated: true,
        notes: 'Holding dollars in an Uzbek bank account converts nothing, so there is no spread. SQB publishes free account opening and lists putting cash and non-cash funds into an individual\'s accounts as free, which we read as covering an inbound wire, though its general schedule has no line written specifically for an incoming SWIFT transfer. Correspondent deductions still apply and nobody publishes those.',
      },
      // BR: no Brazilian bank tariff could be opened (itau.com.br and bb.com.br both 403). The
      // structure is a US sending fee plus the receiving bank's own spread, which Brazilian banks
      // do not publish as a line item. What IS published, and is the honest thing to point a
      // reader at, is the Banco Central's VET (Valor Efetivo Total): every authorised institution
      // must disclose an all-in effective rate before you contract, and BCB publishes a public
      // comparison ranking. Figures below are carried from other wire corridors, so estimated.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BR', currency: 'BRL' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        typicalHours: 72,
        fxMarkupEstimated: true,  // no Brazilian bank tariff opened; spread carried from other corridors
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'MX', currency: 'MXN' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        typicalHours: 72,
        fxMarkupEstimated: true,  // Mexican banks do not publish the spread on an inbound wire; the corridor copy calls fee and spread indicative
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'THB' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
      },
      // USD → Thai foreign currency deposit (FCD) account via SWIFT (no FX conversion).
      // Mirrors the USD → GE/USD row: the Bank of Thailand does not require inbound
      // foreign currency to be converted, so a dollar wire into an FCD account converts
      // nothing and the spread applies only when the holder chooses to sell.
      // Does not model the Thai inward remittance commission (reported 0.25%, floor and
      // ceiling by bank), which is charged on top. Verify current.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'TH', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        // Carried 35 with no published schedule, same basis as the UZ and PH dollar wire rows.
        fxMarkupEstimated: true,
        typicalHours: 96,
        notes: 'SWIFT wire; recipient receives USD in a Thai FCD account; no FX conversion. Bank inward remittance commission applies on top and is not modelled.',
        missingCosts: ['Thai bank inward remittance commission'],
      },
      {
        source: { country: 'GB', currency: 'GBP' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 25,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 48,
        notes: 'Post-Brexit GBP→EUR is SWIFT, not SEPA',
      },
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 30,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
      },
      // USD -> a USD account at an Indonesian bank by ordinary correspondent wire. Nothing
      // converts, so no spread. The 35 is the generic US sending fee used across the wire rows,
      // with no published schedule behind it, hence estimated. Note that Wise's published
      // Indonesia SWIFT fee is 32.90, so on this corridor the two are close enough that the
      // choice barely matters, which is not true of any other dollar corridor here.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Holding dollars in an Indonesian bank account converts nothing, so there is no spread. The fee is a generic US correspondent wire, and what correspondent banks deduct in the middle is published by nobody.',
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'ID', currency: 'IDR' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
      },
      // USD → Georgian USD bank account via SWIFT (no FX conversion)
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'GE', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        // Carried 35 with no published schedule, same basis as the UZ, TH and PH dollar wire rows.
        // This was the last unflagged one.
        fxMarkupEstimated: true,
        typicalHours: 96,
        notes: 'SWIFT wire; recipient receives USD in Georgian bank; no FX conversion',
      },
      // EUR → Georgian EUR bank account via SWIFT (no FX conversion)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'EUR' },
        fixedFee: 30,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        notes: 'SWIFT wire; recipient receives EUR in Georgian bank; no FX conversion',
      },
      // EUR → Portuguese EUR via SEPA (no FX conversion, much cheaper than SWIFT)
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'PT', currency: 'EUR' },
        fixedFee: 2,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 1,
        notes: 'SEPA transfer within EU; no FX conversion, near-instant',
      },
      // USD → Pakistani PKR bank account via SWIFT
      // Typical US bank outgoing wire $35 flat + bank FX markup ~3.5% on PKR
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PK', currency: 'PKR' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 350,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 120,
        notes: '$25-45 flat sending fee + bank FX markup. SWIFT to HBL, UBL, MCB, Bank Alfalah.',
      },
      // USD → Bangladeshi BDT bank account via SWIFT
      // TT buying rate typically 1–2% below mid-market; $35 flat + possible $15-30 correspondent deduction
      // Formal route: the bank can certify the inward remittance, and part of it can fund an ERQ account. The certificate alone does not earn the export cash incentive (FE Circular 29/2021 para 3)
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BD', currency: 'BDT' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 150,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 72,
        notes: '$35 flat + TT buying rate ~1 to 2% below mid-market; your bank can certify it as an inward remittance.',
      },
      // USD → Nigerian NGN bank account via SWIFT
      // Nigerian banks (GTBank, Access Bank, Zenith) convert at NFEM window rate + ~2% spread
      // IMTO naira-only payout rule (CBN revised IMTO guidelines, January 2024) is addressed to licensed IMTOs; the
      // CBN circular of Mar 24 2026 (effective May 1 2026) added naira settlement accounts. FX Manual 4th ed. Memo 5 s.4.1
      // says ALL inbound FX transfers are disbursed in naira or any
      // currency the CBN determines. No source exempts SWIFT wires; the copy tells readers to ask their bank.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 200,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 72,
        notes: '$35 flat + ~2% estimated bank FX spread; the CBN naira-only rule targets IMTOs, but check with your bank how it treats an inbound USD wire.',
      },
      // USD → Philippine PHP or USD (FCDU) bank account via SWIFT
      // No forced conversion: FCDU USD accounts at BDO, BPI, Metrobank, RCBC hold dollars.
      // Inward remittance fees vary by bank (to a dollar account: BPI USD 6.50 minimum, Security Bank USD 5.50; plus possible correspondent deduction);
      // bank FX spread applies only when converting to PHP (estimate, not published)
      // USD -> a USD (FCDU) account at a Philippine bank by ordinary correspondent wire. Nothing
      // converts, so there is no spread. The 35 is a generic US SENDING fee, carried from the other
      // wire corridors and backed by no published schedule, which is why the row is flagged
      // estimated. The Philippine RECEIVING side is published and is NOT in this number: BPI charges
      // USD 6.50 for a SWIFT remittance credited to a BPI dollar account (PHP 150 plus documentary
      // stamps to a peso account), calling it "the minimum rate" that "may vary depending on the
      // contract agreement with each correspondent bank". CorridorFee has no receiving-fee field, so
      // that cost lives in the corridor copy instead. Folding it in would give 41.50 here and 15.89
      // on the Wise row, which does not change their order, so it is disclosure rather than ranking.
      // Settled 2026-09-27: the UZ/USD, TH/USD, ID/USD and GE/USD wire rows now carry this flag on
      // the same basis, so all five foreign-currency wire rows are consistent. Do not unflag any of
      // them without a published sending schedule to replace the carried 35.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'USD' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 96,
        fxMarkupEstimated: true,
        notes: 'Holding dollars in an FCDU account converts nothing, so there is no spread. The 35 is a generic US sending fee rather than a figure from a published schedule. The Philippine receiving side IS published and is not in this number: BPI charges USD 6.50 for a SWIFT remittance credited to a BPI dollar account, described as a minimum that may vary by correspondent agreement. What a correspondent deducts in the middle is still disclosed by nobody.',
        missingCosts: ['Philippine receiving bank charge (BPI publishes USD 6.50 as a minimum)'],
      },
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'PH', currency: 'PHP' },
        fixedFee: 35,
        percentageFee: 0,
        fxMarkupBps: 150,
        fxMarkupEstimated: true,  // no bank publishes its inbound spread; this is an assumption
        typicalHours: 96,
        notes: 'US sending fee set by the sender\'s bank, modelled at $35 as an estimate + bank inward remittance fees; no forced conversion (FCDU USD accounts); spread applies only on conversion to PHP',
      },
    ],
    fallbackFee: {
      fixedFee: 35,
      percentageFee: 0,
      fxMarkupBps: 350,
      typicalHours: 96,
      fxMarkupEstimated: true,
      notes: 'Typical SWIFT estimate; check with your specific bank for exact fees',
    },
    notes: 'Fees vary by bank. Correspondent bank charges may reduce received amount unpredictably.',
    caveat: 'EU to EU routes use SEPA (cheap, ~1h). Other routes use SWIFT ($35 fee, 2 to 5 days, 3.5% FX).',
  },

  // ─── Paysera ────────────────────────────────────────────────────────────────
  // Source: https://www.paysera.com/v2/en/fees/euro-transfers (2026-05-31)
  // Source: https://www.paysera.com/v2/en/blog/paysera-bank-in-georgia (NBG license #15)
  // Paysera issues Lithuanian IBANs (LT...) that are full SEPA members.
  // Georgian residents can open a Paysera account and receive EUR from Eurozone
  // clients via SEPA Credit Transfer — Paysera charges €0 to receive.
  // Regulatory: Licensed by Bank of Lithuania (EMI) + NBG banking license since Nov 2022.
  {
    slug: 'paysera',
    name: 'Paysera (LT IBAN)',
    logoUrl: '/logos/paysera.svg',
    website: 'https://www.paysera.com',
    signupUrl: 'https://www.paysera.com/v2/en/registration',
    affiliateLink: '',
    hasAffiliateProgram: false,
    // Paysera is a euro rail into Georgia (Lithuanian IBAN over SEPA). It has no lari row, so
    // without this the calculator priced EU to GEL from fallbackFee: zero fee, zero spread, ranked
    // first above every researched route. We decline to price a conversion it has no row for.
    unsupportedDestinationCurrencies: { GE: ['GEL'] },
    lastVerified: '2026-06-02',
    supportedSourceCountries: ['EU'],
    supportedDestinationCountries: ['GE'],
    corridors: [
      // EUR from Eurozone → Paysera LT IBAN held by Georgian resident
      // Sender does a normal SEPA transfer to the LT IBAN — Paysera receives it for free.
      // Source: paysera.com/v2/en/fees/crediting-of-transfers — SEPA receiving: €0
      {
        source: { country: 'EU', currency: 'EUR' },
        destination: { country: 'GE', currency: 'EUR' },
        fixedFee: 0,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 1,
        notes: 'Paysera issues a Lithuanian (EU) IBAN; Eurozone clients send SEPA; receiving fee €0',
      },
    ],
    fallbackFee: {
      fixedFee: 0,
      percentageFee: 0,
      fxMarkupBps: 0,
      typicalHours: 1,
      fxMarkupEstimated: true,
    },
    notes: 'Paysera issues a Lithuanian IBAN to Georgian residents. EU clients send via SEPA; Paysera charges €0 to receive. NBG-licensed bank in Georgia.',
    caveat: 'You give your EU client a Lithuanian IBAN (LT…). They pay their bank\'s SEPA fee (~€0 to €5) separately, not deducted from your amount.',
  },

  // ─── Cleva ─────────────────────────────────────────────────────────────────
  // Source: https://www.getcleva.com/pricing (2026-11-04) and help.getcleva.com article 10106575
  // (new ACH pricing from 2026-08-07).
  // Nigerian-focused fintech issuing virtual US bank accounts (routing + account number).
  // Fee model: ACH or FedNow deposit 0.8% (min $2, max $5), wire $10, Upwork deposits free;
  // no conversion or withdrawal fee, and Cleva says there is no conversion markup.
  // CBN-regulated. Deposits up to $10,000 eligible for NDIC protection via partner bank.
  {
    slug: 'cleva',
    name: 'Cleva',
    logoUrl: '/logos/cleva.svg',
    website: 'https://www.getcleva.com',
    signupUrl: 'https://www.getcleva.com',
    affiliateLink: '',
    hasAffiliateProgram: false,
    lastVerified: '2026-11-04',
    supportedSourceCountries: ['US'],
    supportedDestinationCountries: ['NG'],
    corridors: [
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 5,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 24,
        notes: 'ACH or FedNow deposit 0.8% (min $2, max $5) since 7 Aug 2026; wire $10; Upwork deposits free; conversion and withdrawal free, Cleva says no conversion markup; modeled at $5 for the $1,000 example',
        // ACH deposit fee 0.8%, minimum $2, maximum $5 (getcleva.com/pricing, read 2026-11-04).
        feeComponents: [
          { label: 'Deposit fee', percent: 0.008, min: 2, max: 5 },
        ],
      },
    ],
    fallbackFee: {
      fixedFee: 5,
      percentageFee: 0,
      fxMarkupBps: 0,
      typicalHours: 24,
      fxMarkupEstimated: true,
    },
    notes: 'Cleva issues a US virtual bank account for Nigerian freelancers. Clients send a domestic ACH or wire; Cleva charges a deposit fee on the incoming ACH of 0.8%, at least $2 and at most $5 ($10 for a wire, free from Upwork), then converts with no separate fee at a rate Cleva says carries no conversion markup, and credits your Nigerian account with no separate withdrawal fee. Cleva says it is a CBN-licensed IMTO.',
  },

  // ─── Grey ──────────────────────────────────────────────────────────────────
  // Source: grey.co/blog/fees-and-charges-on-grey + support.grey.co (2026-07-05)
  // Pan-African fintech (HQ Lagos) issuing virtual USD, GBP, and EUR accounts.
  // Fee model: 0.8% deposit fee (min $2, max $10) on incoming USD + 1% conversion fee
  // (capped at $6 per transaction) + ~1% FX markup above mid-market.
  // Modelled below with feeComponents (deposit 0.8% min 2 max 10, then conversion 1% capped at 6 on
  // the remainder) + 100 bps estimated margin. Re-verified 2026-10-29 against support.grey.co
  // articles 9235188, 10600451, 5450108 and 6498738 (N35 naira withdrawal, too small to model).
  // Nigeria regulatory status: press on 2 to 3 Nov 2026 reports CBN approval to operate as an IMTO (CEO quoted
  // by Technext); no Grey or CBN publication found. A previous 'CBN-regulated (license 10151)'
  // claim was removed on 2026-08-04 after it could not be traced to any source.
  {
    slug: 'grey',
    name: 'Grey',
    logoUrl: '/logos/grey.svg',
    website: 'https://grey.co',
    signupUrl: 'https://grey.co',
    affiliateLink: '',
    hasAffiliateProgram: false,
    lastVerified: '2026-10-29',
    supportedSourceCountries: ['US', 'GB', 'EU'],
    supportedDestinationCountries: ['NG'],
    corridors: [
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 6,
        percentageFee: 0.008,
        fxMarkupBps: 100,
        typicalHours: 24,
        fxMarkupEstimated: true,  // ~1% FX markup not traceable to a Grey pricing page
        notes: '0.8% deposit fee (min $2, max $10) + 1% conversion fee capped at $6 + ~1% FX markup',
        // Grey's own schedule (source record above): deposit 0.8% of the incoming USD, minimum $2,
        // maximum $10; then a 1% conversion fee capped at $6, charged on the deposited balance.
        // fixedFee/percentageFee above are the $1,000 reading of the same schedule.
        feeComponents: [
          { label: 'Deposit fee', percent: 0.008, min: 2, max: 10 },
          { label: 'Conversion fee', percent: 0.01, max: 6, basis: 'remaining' },
        ],
      },
    ],
    fallbackFee: {
      fixedFee: 6,
      percentageFee: 0.008,
      fxMarkupBps: 100,
      typicalHours: 24,
      fxMarkupEstimated: true,
    },
    notes: 'Grey issues virtual USD (and GBP/EUR) accounts for Nigerian freelancers. Fees: 0.8% deposit fee (min $2, max $10) on incoming USD, plus a 1% conversion fee capped at $6 per transaction, plus ~1% FX markup. Roughly 2.4% all-in on $1,000. Supports USD, GBP, and EUR receiving.',
    caveat: 'Two capped fees apply: 0.8% deposit fee (max $10) and 1% conversion fee (max $6). On larger transfers both caps kick in and the effective rate drops.',
  },

  // ─── LemFi ─────────────────────────────────────────────────────────────────
  // Source: https://lemfi.com/pricing (2026-06-14)
  // Formerly Lemonade Finance. Issues virtual US accounts for Nigerian freelancers and diaspora.
  // Fee model: zero flat fee, zero percentage fee. Modeled at 0 bps FX markup, but the
  // LemFi's UK terms (s6.11) describe the quoted rate as a mark-up on the wholesale rate; its Nigeria
  // terms, which cover the USD account, do not use that wording. Neither publishes a size, so 0 bps is a floor rather than a verified figure
  // (flagged 2026-08-04, needs a human decision on unranking or modeling a spread).
  // FCA-licensed (UK), FINTRAC MBO (Canada), CBN-approved for Nigeria.
  {
    slug: 'lemfi',
    name: 'LemFi',
    logoUrl: '/logos/lemfi.svg',
    website: 'https://lemfi.com',
    signupUrl: 'https://lemfi.com',
    affiliateLink: '',
    hasAffiliateProgram: false,
    lastVerified: '2026-06-14',
    supportedSourceCountries: ['US'],
    // LemFi is deliberately NOT priced. Three verification passes failed to source its
    // FX markup, and its UK terms say the rate carries a mark-up on the wholesale rate,
    // so modelling it at 0 bps put an impossible free option at the top of the Nigeria
    // table. Emptying this list is what actually removes it: calculate() filters on
    // supportedDestinationCountries, and LemFi's fallbackFee is an identical 0/0/0, so
    // deleting the corridor row alone would have been a no-op.
    supportedDestinationCountries: [],
    corridors: [
    ],
    fallbackFee: {
      fixedFee: 0,
      percentageFee: 0,
      fxMarkupBps: 0,
      typicalHours: 48,
      fxMarkupEstimated: true,
    },
    notes: 'LemFi (formerly Lemonade Finance) issues a virtual US account for Nigerian freelancers. No flat fee and no percentage fee on this corridor, but LemFi\'s UK terms say the exchange rate is a mark-up on the wholesale rate (its Nigeria terms, which cover the USD account, only say the rate is shown and locked in at authorisation) and the size of any mark-up is not published, so the zero-cost fee model here understates the real cost by an unknown amount. FCA-licensed (UK), FINTRAC-registered Money Service Business (Canada), and on the CBN\'s list of licensed money transfer operators through RightCard, which the list describes as a LemFi brand company. Compare the in-app rate against a mid-market reference, and verify current withdrawal limits before relying on it for large amounts.',
  },

  // ─── Raenest ───────────────────────────────────────────────────────────────
  // Source: help.raenest.com article 16163732 (Nigeria fees, updated 2026-09-20), the Raenest
  // pricing update post (free deposits ended 2026-10-06) and article 13285320 (conversion fees),
  // read 2026-11-04.
  // African freelancer-focused fintech issuing virtual USD and GBP accounts.
  // Fee model: every deposit carries a fee since 2026-10-06: USD ACH $2 under $500 and $4 at
  // $500 or more, USD wire $10. The USD to NGN conversion fee used to be published as 0.5%
  // capped at $2.70 (min $0.25) but is now "Varies per transfer" and shown only on the
  // conversion screen, so it is a MISSING cost: the row is priced on the deposit fee alone and
  // kept out of the ranking (missingCosts). Owner approved 2026-11-09.
  // CBN-licensed IMTO.
  {
    slug: 'raenest',
    name: 'Raenest',
    logoUrl: '/logos/raenest.svg',
    website: 'https://raenest.com',
    signupUrl: 'https://raenest.com',
    affiliateLink: '',
    hasAffiliateProgram: false,
    lastVerified: '2026-11-04',
    supportedSourceCountries: ['US', 'GB'],
    supportedDestinationCountries: ['NG'],
    corridors: [
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'NG', currency: 'NGN' },
        fixedFee: 4,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 24,
        notes: 'ACH deposit $2 under $500, $4 at $500 or more (no free allowance since 6 Oct 2026); wire $10; USD to NGN conversion fee no longer published; CBN-licensed IMTO',
        // ACH deposit fee tiers from help.raenest.com article 16163732 (updated 2026-09-20). The
        // conversion fee is 'Varies per transfer' since 2026-10-06, so it is a missing cost.
        feeComponents: [
          { label: 'Deposit fee', fixed: 2, appliesBelow: 500 },
          { label: 'Deposit fee', fixed: 4, appliesFrom: 500 },
        ],
        missingCosts: ['Raenest USD to NGN conversion fee, which it no longer publishes'],
      },
    ],
    fallbackFee: {
      fixedFee: 4,
      percentageFee: 0,
      fxMarkupBps: 0,
      typicalHours: 24,
      fxMarkupEstimated: true,
    },
    notes: 'Raenest issues virtual USD and GBP accounts for African freelancers and remote workers. Since 6 October 2026 every deposit carries a fee: USD ACH $2 under $500 and $4 at $500 or more, USD wire $10. Raenest no longer publishes its USD to NGN conversion fee and shows it on the conversion screen before you confirm. No annual account fee. CBN-licensed IMTO.',
    caveat: 'Priced on the ACH deposit fee only ($2 under $500, $4 at $500 or more). The conversion fee is not published, so the real cost is higher by an amount shown only in the app.',
  },
  // ─── Higlobe ───────────────────────────────────────────────────────────────
  // Source: https://higlobe.com/pt-br/pricing (2026-12-29)
  // Source: https://higlobe.com/pt-br (2026-12-29), for 0.3% with no IOF and no extra fees
  // Source: https://higlobe.com/pt-br/how-it-works (2026-12-29), for ACH account details and Pix payout; no fee or IOF claim

  // MX added 2026-11-18 by owner decision as an UNRANKED row: the pricing page lists Mexico at
  // $0 and 0 bps, but the terms (23 October 2026, sections 1.9 and 2.3) say a spread is charged,
  // so the row carries missingCosts and never ranks or takes the badge. Removing missingCosts
  // would put Higlobe first at every amount on usd-to-mxn: that is ranking-moving and goes to the owner.
  // Source: https://higlobe.com/pricing (2026-12-29)
  // Source: https://higlobe.com/terms-and-conditions (2026-12-29)
  {
    slug: 'higlobe',
    name: 'Higlobe',
    logoUrl: '/logos/higlobe.svg',
    website: 'https://higlobe.com',
    signupUrl: 'https://higlobe.com',
    affiliateLink: '',
    hasAffiliateProgram: false,
    lastVerified: '2026-12-29',
    supportedSourceCountries: ['US'],
    supportedDestinationCountries: ['BR', 'MX'],
    corridors: [
      // Higlobe publishes a flat 0.3% spread for BRL (30 bps, read 2026-12-29; it was 0.2% on 2026-09-24, and
      // /pt-br/withdraw and /articles-en/higlobe-vs-arq still said 0.2% on 2026-12-29), no transfer fee and no maintenance fee,
      // with volume described as unlimited and the quoted amount guaranteed before you confirm:
      // "O valor que você vê antes de confirmar sua transação é exatamente o que você receberá."
      // This is a published spread, so the row is NOT flagged estimated and can take the badge.
      // Unconfirmed and hedged in the corridor copy instead: CPF versus CNPJ eligibility,
      // onboarding requirements, and how IOF and the contrato de câmbio are handled.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'BR', currency: 'BRL' },
        fixedFee: 0,
        percentageFee: 0,
        fxMarkupBps: 30,
        typicalHours: 24,
        notes: '0.3% spread, no transfer fee, no monthly fee. US account number and routing number for ACH; payout to Brazil by Pix.',
      },
      // Pricing page (2026-11-18): "Mexico (MXN) | MXN | $0 | 0 bps (0.00%) | No limits"; the Spanish pricing
      // page shows maintenance fee "$0" and spread "Gratis". No hours are published there. Terms 4.1: "In the vast
      // majority of cases, you will receive your withdrawal within seconds or minutes, though in some cases it may
      // take up to two days." 48 is that upper case, not a typical time, so it understates speed; speed has no
      // effect on rank. The 4.1 two-business-day guarantee covers when the partner sends, not when funds arrive.
      // Terms 1.9: "you will be charged a spread when you use our Services"; 2.3: "The local financial institution
      // that we work with will charge you a conversion spread when you make a withdrawal." Hence missingCosts:
      // priced, never ranked, never the badge. Account and routing number and ACH: higlobe.com/how-it-works.
      {
        source: { country: 'US', currency: 'USD' },
        destination: { country: 'MX', currency: 'MXN' },
        fixedFee: 0,
        percentageFee: 0,
        fxMarkupBps: 0,
        typicalHours: 48,
        notes: 'Pricing page lists Mexico at a $0 transaction fee and 0 bps FX markup with no volume limit, but the terms say a spread is charged. US account number and routing number for ACH; payout to a Mexican bank account.',
        missingCosts: ['the exchange spread the Higlobe terms say is charged, which its pricing page lists at zero for Mexico'],
      },
    ],
    fallbackFee: {
      fixedFee: 0,
      percentageFee: 0,
      fxMarkupBps: 30,
      typicalHours: 24,
      fxMarkupEstimated: true,
    },
    notes: 'Higlobe gives a Brazilian resident their own US receiving account, an account number and a routing number to hand a US client, so the client pays by ordinary domestic ACH. Payout to Brazil goes out over Pix. It publishes a flat 0.3% spread for BRL with no transfer fee and no monthly fee, and states that the amount shown before you confirm is the amount you receive. That makes it the cheapest published number on this corridor, ahead of the roughly 0.5% we estimate for Wise. What we could not confirm: whether it onboards individuals on a CPF or requires a CNPJ, what onboarding asks for, and how it handles IOF and the contrato de câmbio. Check those before you move real volume.',
    caveat: 'Higlobe publishes its spread per country on its pricing page, and its terms also say a spread is charged. Eligibility and onboarding requirements not verified.',
  },
];
