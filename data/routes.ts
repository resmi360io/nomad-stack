import type { CountryCode, RouteType } from './providers';

// Routes we describe but cannot rank, per destination country. One record per provider and
// country, read by the calculator (under its results) and by the corridor pages (the label next to
// each provider in "Providers not available"), so the two can never call the same route different
// things. The prose that explains each one stays in data/corridors.ts; this file only says which of
// these states the route is in, and every state needs the same evidence as a fee:
//
// - unpriced: the route exists and is open to a freelancer, but its cost cannot be read from a
//   primary source (a margin the provider does not publish). Listed, never given a number.
// - unverified: we could not confirm the route exists for this country at all.
// - sender: the client sends from their own provider to the freelancer's local bank account; the
//   freelancer opens nothing. Listed when we have not priced it.
// - unavailable: confirmed not open to residents of the country.
export type ListedRouteStatus = 'unpriced' | 'unverified' | 'sender' | 'unavailable';

export interface ListedRoute {
  country: CountryCode;
  provider: string;        // slug, matches data/providers.ts and the corridor entry
  name: string;
  status: ListedRouteStatus;
  routeType: RouteType;
  summary: string;         // one reader-facing line, no em or en dashes
}

export const LISTED_ROUTES: ListedRoute[] = [
  {
    country: 'NG',
    provider: 'lemfi',
    name: 'LemFi',
    status: 'unpriced',
    routeType: 'recipient-account',
    summary: 'LemFi does not publish the margin inside its exchange rate, so we do not put a price on it.',
  },
  {
    country: 'NG',
    provider: 'grabrfi',
    name: 'GrabrFi',
    status: 'unpriced',
    routeType: 'recipient-account',
    summary: 'Open to Nigerian residents with naira withdrawal to a local bank, but GrabrFi does not publish the margin in its exchange rate, so we do not put a price on it.',
  },
  {
    country: 'NG',
    provider: 'wise',
    name: 'Wise',
    status: 'sender',
    routeType: 'sender-transfer',
    summary: 'Your client can send naira from Wise straight to your Nigerian bank account. You open nothing, but they have to set it up each time.',
  },
  {
    country: 'MX',
    provider: 'grabrfi',
    name: 'GrabrFi',
    status: 'unpriced',
    routeType: 'recipient-account',
    summary: 'Gives you US account details and pays out to a Mexican bank for a $2 fee, but GrabrFi does not publish the margin in its exchange rate, so we do not put a price on it.',
  },
  {
    country: 'MX',
    provider: 'revolut',
    name: 'Revolut',
    status: 'unpriced',
    routeType: 'recipient-account',
    summary: 'Revolut Mexico is a licensed Mexican bank, but as far as we can establish it receives dollars by SWIFT rather than through US account details, and it publishes no inbound fee or conversion rate we could read, so we do not put a price on it.',
  },
  {
    country: 'MX',
    provider: 'wise',
    name: 'Wise',
    status: 'sender',
    routeType: 'sender-transfer',
    summary: 'Wise does not offer you an account in Mexico, but your client can send pesos from Wise straight to your CLABE at most Mexican banks. You open nothing, but they have to set it up each time.',
  },
  {
    country: 'PH',
    provider: 'maya',
    name: 'Maya',
    status: 'unverified',
    routeType: 'recipient-account',
    summary: 'We could not confirm any US dollar receiving details on Maya\'s own pages that a client could pay into, so treat it as a peso cash-out destination rather than a way to receive client payments.',
  },
  {
    country: 'PH',
    provider: 'grabrfi',
    name: 'GrabrFi',
    status: 'unverified',
    routeType: 'recipient-account',
    summary: 'GrabrFi\'s own help centre lists the Philippines among the countries where it opens accounts, but another of its articles leaves it out and its fee schedule lists no peso withdrawal, so we have not confirmed or priced this route.',
  },
  {
    country: 'GE',
    provider: 'grabrfi',
    name: 'GrabrFi',
    status: 'unverified',
    routeType: 'recipient-account',
    summary: "GrabrFi's own help centre lists Georgia among the countries where it opens accounts, but another of its articles leaves it out and its fee schedule lists no lari withdrawal, so we have not confirmed or priced this route.",
  },
  {
    country: 'PT',
    provider: 'grabrfi',
    name: 'GrabrFi',
    status: 'unverified',
    routeType: 'recipient-account',
    summary: 'GrabrFi lists Portugal among the countries where it opens accounts, but it says SWIFT transfers are not available to residents of the European Economic Area and it lists no euro withdrawal, so we have not confirmed a direct way to a Portuguese bank account and do not price it.',
  },
];

export function listedRoutesFor(country: CountryCode): ListedRoute[] {
  return LISTED_ROUTES.filter((r) => r.country === country);
}

export function listedRoute(country: CountryCode, provider: string): ListedRoute | undefined {
  return LISTED_ROUTES.find((r) => r.country === country && r.provider === provider);
}

export const LISTED_STATUS_LABEL: Record<ListedRouteStatus, string> = {
  unpriced: 'available, not priced',
  unverified: 'not verified',
  sender: 'your client sends with it',
  unavailable: 'not available',
};
