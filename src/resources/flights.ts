// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import * as TopLevelAPI from './top-level';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
 * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
 * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
 * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
 * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
 * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
 */
export class Flights extends APIResource {
  /**
   * Searches flights and links each itinerary to where it can be booked.
   *
   * @example
   * ```ts
   * const flightSearchResponse = await client.flights.search({
   *   departure_date: '2019-12-27',
   * });
   * ```
   */
  search(body: FlightSearchParams, options?: RequestOptions): APIPromise<FlightSearchResponse> {
    return this._client.post('/v1/flights/search', { body, ...options });
  }
}

/**
 * Result count.
 */
export interface AdvancedFlightSearchSettings {
  /**
   * Upper bound on results, at most 20. Defaults to 20; larger values are reduced to
   * 20, with a warning.
   */
  max_results?: number | null;
}

/**
 * A flight as another airline sells it.
 */
export interface FlightCodeshare {
  /**
   * The airline's name, or its IATA code when the name is not known.
   */
  airline: string;

  /**
   * The airline's IATA code, as `include_airlines` takes it, e.g. `S4`.
   */
  airline_code: string;

  /**
   * The airline's flight number for this flight, e.g. `S4 8287`, when known.
   * `codeshare_fares` lists its fares under this number.
   */
  flight_number?: string | null;
}

/**
 * The itinerary's flights as other airlines sell them, at their fare.
 */
export interface FlightCodeshareFare {
  /**
   * Marketing flight numbers, one per segment, outbound then inbound, e.g.
   * `S4 8287`.
   */
  flight_numbers: Array<string>;

  /**
   * Total for all travelers, in the request's `currency`.
   */
  price: number;
}

/**
 * Time on the ground between two segments.
 */
export interface FlightLayoverResult {
  airport: string;

  duration_minutes?: number | null;

  overnight?: boolean;
}

/**
 * One direction of the trip.
 */
export interface FlightLegResult {
  arrival_airport: string;

  arrival_time: string;

  departure_airport: string;

  departure_time: string;

  segments: Array<FlightSegmentResult>;

  stops: number;

  duration_minutes?: number | null;

  layovers?: Array<FlightLayoverResult>;
}

/**
 * Flight search request: a one-way or round-trip itinerary search.
 */
export interface FlightSearchRequest {
  /**
   * Outbound date, YYYY-MM-DD.
   */
  departure_date: string;

  adults?: number;

  /**
   * Result count.
   */
  advanced_settings?: AdvancedFlightSearchSettings | null;

  /**
   * Local hours, inclusive.
   */
  arrival_hours?: HourWindow | null;

  cabin?: 'economy' | 'premium_economy' | 'business' | 'first';

  children?: number;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * ISO 4217 currency of `max_price` and of result prices.
   */
  currency?: string;

  /**
   * Local hours, inclusive.
   */
  departure_hours?: HourWindow | null;

  /**
   * IATA airport or metro code, e.g. `SFO` or `NYC`.
   */
  destination?: string | null;

  /**
   * @deprecated Deprecated: use `destination`.
   */
  destinations?: Array<string> | null;

  /**
   * Never these airlines. Not combinable with include_airlines.
   */
  exclude_airlines?: Array<string>;

  /**
   * Only flights these airlines market or sell as a codeshare.
   */
  include_airlines?: Array<string>;

  infants_in_seat?: number;

  infants_on_lap?: number;

  /**
   * Longest total travel time per direction.
   */
  max_duration_minutes?: number | null;

  /**
   * Highest total price for all travelers, in `currency`; for a round trip, the
   * round-trip total.
   */
  max_price?: number | null;

  /**
   * 0 for nonstop only; at most 2.
   */
  max_stops?: number | null;

  /**
   * `advanced` (default): live fares.
   */
  mode?: 'advanced' | null;

  /**
   * IATA airport or metro code, e.g. `SFO` or `NYC`.
   */
  origin?: string | null;

  /**
   * @deprecated Deprecated: use `origin`.
   */
  origins?: Array<string> | null;

  /**
   * Local hours, inclusive.
   */
  return_arrival_hours?: HourWindow | null;

  /**
   * Return date, YYYY-MM-DD. Makes the search a round trip, with both legs on one
   * airline.
   */
  return_date?: string | null;

  /**
   * Local hours, inclusive.
   */
  return_hours?: HourWindow | null;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;

  /**
   * `best` (default) balances price, duration and stops. For a round trip it also
   * picks the return on the outbound's airline: `price` the cheapest, `duration` the
   * shortest, the others the fewest stops within 10% of the cheapest. For the
   * cheapest trip on any airlines, as separate tickets, search each direction one
   * way.
   */
  sort?: 'best' | 'price' | 'duration' | 'departure_time' | 'arrival_time';
}

/**
 * Flight search response.
 */
export interface FlightSearchResponse {
  /**
   * Itineraries, best first by the requested sort.
   */
  results: Array<FlightSearchResult>;

  /**
   * Search ID. Example: `search_cad0a6d2dec046bd95ae900527d880e7`
   */
  search_id: string;

  /**
   * Session identifier, echoed back from the request when nonempty; otherwise
   * generated by the server.
   */
  session_id: string;

  /**
   * Usage metrics for the search request.
   */
  usage?: Array<TopLevelAPI.UsageItem> | null;

  /**
   * Warnings for the search request, if any.
   */
  warnings?: Array<Shared.Warning> | null;
}

/**
 * One itinerary and where to book it.
 */
export interface FlightSearchResult {
  /**
   * One direction of the trip.
   */
  outbound: FlightLegResult;

  /**
   * A page on the website of an airline that sells the itinerary: its search results
   * for this trip, or its home page when no search link is known. With
   * `include_airlines`, a listed airline is chosen when it sells the whole trip.
   */
  url: string;

  /**
   * Fares for the same flights under other airlines' flight numbers, cheapest first,
   * when known.
   */
  codeshare_fares?: Array<FlightCodeshareFare>;

  /**
   * One direction of the trip.
   */
  inbound?: FlightLegResult | null;

  /**
   * Total for all travelers, in the request's `currency`: the lowest fare listed for
   * this itinerary. For a round trip, the lowest round-trip total with this outbound
   * flight. The airline's own fare may differ.
   */
  price?: number | null;
}

/**
 * One flown segment.
 */
export interface FlightSegmentResult {
  airline: string;

  arrival_airport: string;

  /**
   * Local time, `YYYY-MM-DD HH:MM`.
   */
  arrival_time: string;

  departure_airport: string;

  /**
   * Local time, `YYYY-MM-DD HH:MM`.
   */
  departure_time: string;

  /**
   * Marketing flight number, e.g. `BA 301`.
   */
  flight_number: string;

  aircraft?: string | null;

  /**
   * This flight as other airlines sell it (codeshares), when known. An empty list
   * does not rule one out.
   */
  also_sold_as?: Array<FlightCodeshare>;

  /**
   * The cabin as listed.
   */
  cabin?: string | null;

  duration_minutes?: number | null;

  legroom?: string | null;

  overnight?: boolean;
}

/**
 * Local hours, inclusive.
 */
export interface HourWindow {
  /**
   * First allowed hour, 0-23.
   */
  earliest: number;

  /**
   * Last allowed hour, 0-23.
   */
  latest: number;
}

export interface FlightSearchParams {
  /**
   * Outbound date, YYYY-MM-DD.
   */
  departure_date: string;

  adults?: number;

  /**
   * Result count.
   */
  advanced_settings?: AdvancedFlightSearchSettings | null;

  /**
   * Local hours, inclusive.
   */
  arrival_hours?: HourWindow | null;

  cabin?: 'economy' | 'premium_economy' | 'business' | 'first';

  children?: number;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * ISO 4217 currency of `max_price` and of result prices.
   */
  currency?: string;

  /**
   * Local hours, inclusive.
   */
  departure_hours?: HourWindow | null;

  /**
   * IATA airport or metro code, e.g. `SFO` or `NYC`.
   */
  destination?: string | null;

  /**
   * @deprecated Deprecated: use `destination`.
   */
  destinations?: Array<string> | null;

  /**
   * Never these airlines. Not combinable with include_airlines.
   */
  exclude_airlines?: Array<string>;

  /**
   * Only flights these airlines market or sell as a codeshare.
   */
  include_airlines?: Array<string>;

  infants_in_seat?: number;

  infants_on_lap?: number;

  /**
   * Longest total travel time per direction.
   */
  max_duration_minutes?: number | null;

  /**
   * Highest total price for all travelers, in `currency`; for a round trip, the
   * round-trip total.
   */
  max_price?: number | null;

  /**
   * 0 for nonstop only; at most 2.
   */
  max_stops?: number | null;

  /**
   * `advanced` (default): live fares.
   */
  mode?: 'advanced' | null;

  /**
   * IATA airport or metro code, e.g. `SFO` or `NYC`.
   */
  origin?: string | null;

  /**
   * @deprecated Deprecated: use `origin`.
   */
  origins?: Array<string> | null;

  /**
   * Local hours, inclusive.
   */
  return_arrival_hours?: HourWindow | null;

  /**
   * Return date, YYYY-MM-DD. Makes the search a round trip, with both legs on one
   * airline.
   */
  return_date?: string | null;

  /**
   * Local hours, inclusive.
   */
  return_hours?: HourWindow | null;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;

  /**
   * `best` (default) balances price, duration and stops. For a round trip it also
   * picks the return on the outbound's airline: `price` the cheapest, `duration` the
   * shortest, the others the fewest stops within 10% of the cheapest. For the
   * cheapest trip on any airlines, as separate tickets, search each direction one
   * way.
   */
  sort?: 'best' | 'price' | 'duration' | 'departure_time' | 'arrival_time';
}

export declare namespace Flights {
  export {
    type AdvancedFlightSearchSettings as AdvancedFlightSearchSettings,
    type FlightCodeshare as FlightCodeshare,
    type FlightCodeshareFare as FlightCodeshareFare,
    type FlightLayoverResult as FlightLayoverResult,
    type FlightLegResult as FlightLegResult,
    type FlightSearchRequest as FlightSearchRequest,
    type FlightSearchResponse as FlightSearchResponse,
    type FlightSearchResult as FlightSearchResult,
    type FlightSegmentResult as FlightSegmentResult,
    type HourWindow as HourWindow,
    type FlightSearchParams as FlightSearchParams,
  };
}
