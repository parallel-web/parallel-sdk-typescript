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
export class Hotels extends APIResource {
  /**
   * Searches hotels and vacation rentals for a stay and links each to its own page.
   *
   * @example
   * ```ts
   * const hotelSearchResponse = await client.hotels.search({
   *   check_in_date: '2019-12-27',
   *   check_out_date: '2019-12-27',
   *   location: { country_code: 'JP', near: 'Shinjuku, Tokyo' },
   * });
   * ```
   */
  search(body: HotelSearchParams, options?: RequestOptions): APIPromise<HotelSearchResponse> {
    return this._client.post('/v1/hotels/search', { body, ...options });
  }
}

/**
 * One seller's price for the stay.
 */
export interface HotelOffer {
  /**
   * ISO 4217 currency.
   */
  currency: string;

  /**
   * Whether the offer states free cancellation, when known.
   */
  free_cancellation?: boolean | null;

  /**
   * Nightly price, in `currency`.
   */
  price_per_night?: number | null;

  /**
   * Who sells the stay at this price, e.g. the hotel or a booking site.
   */
  seller?: string | null;

  /**
   * Price of the whole stay, in `currency`.
   */
  total_price?: number | null;

  /**
   * The seller's page for this property and these dates. Omitted when only the price
   * is known.
   */
  url?: string | null;
}

/**
 * Hotel search request: places to stay in a location for a date range.
 */
export interface HotelSearchRequest {
  /**
   * Check-in date, `YYYY-MM-DD`. Must not have passed.
   */
  check_in_date: string;

  /**
   * Check-out date, `YYYY-MM-DD`. At most 30 nights after `check_in_date`.
   */
  check_out_date: string;

  /**
   * Where to stay: a location named in a known country, such as a city,
   * neighborhood, landmark, address or one hotel's name, or the coordinates to stay
   * near. Set coordinates only when they are known, never estimated. The string
   * form, a place name without a country, is deprecated.
   */
  location: Shared.NamedPlaceLocation | Shared.CoordinatesLocation | string;

  /**
   * Adult guests.
   */
  adults?: number;

  /**
   * Advanced vertical search configuration.
   */
  advanced_settings?: Shared.AdvancedVerticalSearchSettings | null;

  /**
   * Age of each child guest, 0 to 17.
   */
  children_ages?: Array<number>;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * ISO 4217 currency of prices and price filters.
   */
  currency?: string;

  /**
   * Only offers that state free cancellation.
   */
  free_cancellation?: boolean;

  /**
   * Hotel star classes to keep, 1 to 5. Properties without a class are left out.
   */
  hotel_classes?: Array<number>;

  /**
   * Highest nightly price, before taxes and fees, in `currency`.
   */
  max_price?: number | null;

  /**
   * Lowest nightly price, before taxes and fees, in `currency`.
   */
  min_price?: number | null;

  /**
   * Lowest guest rating, out of 5. Properties without a rating are left out.
   */
  min_rating?: number | null;

  /**
   * `advanced` (default): many sources and offers.
   */
  mode?: 'advanced' | null;

  /**
   * `hotel` (hotels, hostels, inns) and `vacation_rental` (homes and apartments).
   * Defaults to both.
   */
  property_types?: Array<'hotel' | 'vacation_rental'>;

  /**
   * Rooms to book. Each room needs an adult. `fast` searches one room only.
   */
  rooms?: number;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;

  /**
   * `relevance` (default), `price` (lowest nightly price first) or `rating` (highest
   * first).
   */
  sort?: 'relevance' | 'price' | 'rating';
}

/**
 * Hotel search response.
 */
export interface HotelSearchResponse {
  /**
   * Places to stay, in the order `sort` asks for.
   */
  results: Array<HotelSearchResult>;

  /**
   * Search ID. Example: `search_cad0a6d2dec046bd95ae900527d880e7`
   */
  search_id: string;

  /**
   * Session identifier, echoed back from the request when nonempty; otherwise
   * generated by the server. Pass it to later calls made as part of the same task.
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
 * One place to stay.
 */
export interface HotelSearchResult {
  /**
   * ISO 4217 currency of the prices.
   */
  currency: string;

  /**
   * Property name.
   */
  name: string;

  /**
   * Offers that meet the request's filters, cheapest first.
   */
  offers: Array<HotelOffer>;

  /**
   * `hotel` or `vacation_rental`.
   */
  property_type: 'hotel' | 'vacation_rental';

  /**
   * The property's own website, else a booking site's page for this property and
   * these dates. Never a search results page.
   */
  url: string;

  /**
   * `property_website` or `booking_page`: what `url` links to.
   */
  url_kind: 'property_website' | 'booking_page';

  /**
   * Street address.
   */
  address?: string | null;

  /**
   * Listed amenities, e.g. `Free Wi-Fi`, `Pool`.
   */
  amenities?: Array<string>;

  /**
   * Earliest check-in time, as listed.
   */
  check_in_time?: string | null;

  /**
   * Latest check-out time, as listed.
   */
  check_out_time?: string | null;

  /**
   * True if any offer states free cancellation, false if every offer states none,
   * else omitted.
   */
  free_cancellation?: boolean | null;

  /**
   * Star class, 1 to 5.
   */
  hotel_class?: number | null;

  /**
   * Photo URLs, hosted by booking sites. They can stop working; do not store them.
   * Empty when there are none.
   */
  images?: Array<string>;

  /**
   * Property latitude.
   */
  latitude?: number | null;

  /**
   * Property longitude.
   */
  longitude?: number | null;

  /**
   * Lowest nightly price among `offers`, in `currency`. When `offers` is empty, the
   * lowest price listed without a seller.
   */
  price_per_night?: number | null;

  /**
   * Guest rating tier. Possible values are fair, good, great, excellent.
   */
  rating?: 'fair' | 'good' | 'great' | 'excellent' | null;

  /**
   * Stay total of the offer priced in `price_per_night`.
   */
  total_price?: number | null;
}

export interface HotelSearchParams {
  /**
   * Check-in date, `YYYY-MM-DD`. Must not have passed.
   */
  check_in_date: string;

  /**
   * Check-out date, `YYYY-MM-DD`. At most 30 nights after `check_in_date`.
   */
  check_out_date: string;

  /**
   * Where to stay: a location named in a known country, such as a city,
   * neighborhood, landmark, address or one hotel's name, or the coordinates to stay
   * near. Set coordinates only when they are known, never estimated. The string
   * form, a place name without a country, is deprecated.
   */
  location: Shared.NamedPlaceLocation | Shared.CoordinatesLocation | string;

  /**
   * Adult guests.
   */
  adults?: number;

  /**
   * Advanced vertical search configuration.
   */
  advanced_settings?: Shared.AdvancedVerticalSearchSettings | null;

  /**
   * Age of each child guest, 0 to 17.
   */
  children_ages?: Array<number>;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * ISO 4217 currency of prices and price filters.
   */
  currency?: string;

  /**
   * Only offers that state free cancellation.
   */
  free_cancellation?: boolean;

  /**
   * Hotel star classes to keep, 1 to 5. Properties without a class are left out.
   */
  hotel_classes?: Array<number>;

  /**
   * Highest nightly price, before taxes and fees, in `currency`.
   */
  max_price?: number | null;

  /**
   * Lowest nightly price, before taxes and fees, in `currency`.
   */
  min_price?: number | null;

  /**
   * Lowest guest rating, out of 5. Properties without a rating are left out.
   */
  min_rating?: number | null;

  /**
   * `advanced` (default): many sources and offers.
   */
  mode?: 'advanced' | null;

  /**
   * `hotel` (hotels, hostels, inns) and `vacation_rental` (homes and apartments).
   * Defaults to both.
   */
  property_types?: Array<'hotel' | 'vacation_rental'>;

  /**
   * Rooms to book. Each room needs an adult. `fast` searches one room only.
   */
  rooms?: number;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;

  /**
   * `relevance` (default), `price` (lowest nightly price first) or `rating` (highest
   * first).
   */
  sort?: 'relevance' | 'price' | 'rating';
}

export declare namespace Hotels {
  export {
    type HotelOffer as HotelOffer,
    type HotelSearchRequest as HotelSearchRequest,
    type HotelSearchResponse as HotelSearchResponse,
    type HotelSearchResult as HotelSearchResult,
    type HotelSearchParams as HotelSearchParams,
  };
}
