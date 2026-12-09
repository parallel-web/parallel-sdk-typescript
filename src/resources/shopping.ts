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
export class Shopping extends APIResource {
  /**
   * Shopping search for products to buy, each linked to a store's product page.
   *
   * @example
   * ```ts
   * const productSearchResponse = await client.shopping.search({
   *   search_queries: ['Sony WH-1000XM5'],
   * });
   * ```
   */
  search(body: ShoppingSearchParams, options?: RequestOptions): APIPromise<ProductSearchResponse> {
    return this._client.post('/v1/shopping/search', { body, ...options });
  }
}

/**
 * Advanced shopping search configuration.
 */
export interface AdvancedProductSearchSettings {
  /**
   * ISO 3166-1 alpha-2 country of the shopper's market. Sets the stores searched and
   * the currency of prices. Defaults to `us`.
   */
  location?: string | null;

  /**
   * Upper bound on results. Defaults to 20; values above the mode's maximum are
   * reduced to it, with a warning.
   */
  max_results?: number | null;
}

/**
 * One product at one store, linked to the store's product page.
 */
export interface ProductOffer {
  /**
   * The store's product page.
   */
  url: string;

  /**
   * `in_stock`, `out_of_stock` or `preorder`, when known.
   */
  availability?: 'in_stock' | 'out_of_stock' | 'preorder' | null;

  brand?: string | null;

  /**
   * `new`, `used` or `refurbished`, when known.
   */
  condition?: 'new' | 'used' | 'refurbished' | null;

  /**
   * ISO 4217 code.
   */
  currency?: string | null;

  /**
   * Specifics about this offer relative to the product.
   */
  description?: string | null;

  image_url?: string | null;

  /**
   * The store's name.
   */
  merchant?: string | null;

  /**
   * Price before a discount, when the product is on sale.
   */
  original_price?: number | null;

  /**
   * Price at the store when it was retrieved.
   */
  price?: number | null;

  /**
   * Average rating out of 5.
   */
  rating?: number | null;

  /**
   * Reviews behind `rating`.
   */
  review_count?: number | null;

  title?: string | null;
}

/**
 * Shopping search request: products to buy, each linked to a store's page.
 */
export interface ProductSearchRequest {
  /**
   * Keyword product queries, such as a model name or a product type with its
   * attributes. At least one query is required, and at most 5, each at most 200
   * characters.
   */
  search_queries: Array<string>;

  /**
   * Advanced shopping search configuration.
   */
  advanced_settings?: AdvancedProductSearchSettings | null;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * `new` (default), `used`, `refurbished` or `any`. Leaves out products known to be
   * in another condition; most stores do not state one, so for `used` or
   * `refurbished` also say it in the queries.
   */
  condition?: 'new' | 'used' | 'refurbished' | 'any';

  /**
   * Only products priced at most this, in the market's currency. Products without a
   * known price are left out.
   */
  max_price?: number | null;

  /**
   * Only products priced at least this, in the market's currency. Products without a
   * known price are left out.
   */
  min_price?: number | null;

  /**
   * `advanced` (default): live store listings from many sources.
   */
  mode?: 'advanced' | null;

  /**
   * Natural-language description of the products wanted, used with search_queries to
   * focus results. At most 5000 characters.
   */
  objective?: string | null;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;
}

/**
 * Shopping search response.
 */
export interface ProductSearchResponse {
  /**
   * Products by decreasing relevance, in three groups: distinct products, then one
   * seller's other options of an earlier product, then products that are out of
   * stock.
   */
  results: Array<ProductSearchResult>;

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
 * One product at one store, and alternative variations and stores for the same
 * product.
 */
export interface ProductSearchResult {
  title: string;

  /**
   * The store's product page.
   */
  url: string;

  /**
   * `in_stock`, `out_of_stock` or `preorder`, when known.
   */
  availability?: 'in_stock' | 'out_of_stock' | 'preorder' | null;

  brand?: string | null;

  /**
   * `new`, `used` or `refurbished`, when known.
   */
  condition?: 'new' | 'used' | 'refurbished' | null;

  /**
   * ISO 4217 code.
   */
  currency?: string | null;

  /**
   * What the product is and its main specifications.
   */
  description?: string | null;

  image_url?: string | null;

  /**
   * The store's name.
   */
  merchant?: string | null;

  /**
   * Other stores' pages for the same product, when known.
   */
  offers?: Array<ProductOffer>;

  /**
   * Price before a discount, when the product is on sale.
   */
  original_price?: number | null;

  /**
   * Price at the store when it was retrieved.
   */
  price?: number | null;

  /**
   * Average rating out of 5.
   */
  rating?: number | null;

  /**
   * Reviews behind `rating`.
   */
  review_count?: number | null;
}

export interface ShoppingSearchParams {
  /**
   * Keyword product queries, such as a model name or a product type with its
   * attributes. At least one query is required, and at most 5, each at most 200
   * characters.
   */
  search_queries: Array<string>;

  /**
   * Advanced shopping search configuration.
   */
  advanced_settings?: AdvancedProductSearchSettings | null;

  /**
   * The model generating this request and consuming the results.
   */
  client_model?: string | null;

  /**
   * `new` (default), `used`, `refurbished` or `any`. Leaves out products known to be
   * in another condition; most stores do not state one, so for `used` or
   * `refurbished` also say it in the queries.
   */
  condition?: 'new' | 'used' | 'refurbished' | 'any';

  /**
   * Only products priced at most this, in the market's currency. Products without a
   * known price are left out.
   */
  max_price?: number | null;

  /**
   * Only products priced at least this, in the market's currency. Products without a
   * known price are left out.
   */
  min_price?: number | null;

  /**
   * `advanced` (default): live store listings from many sources.
   */
  mode?: 'advanced' | null;

  /**
   * Natural-language description of the products wanted, used with search_queries to
   * focus results. At most 5000 characters.
   */
  objective?: string | null;

  /**
   * Session identifier that groups related calls made as part of a larger task.
   * Echoed back in the response when nonempty; generated by the server if omitted,
   * null, or empty.
   */
  session_id?: string | null;
}

export declare namespace Shopping {
  export {
    type AdvancedProductSearchSettings as AdvancedProductSearchSettings,
    type ProductOffer as ProductOffer,
    type ProductSearchRequest as ProductSearchRequest,
    type ProductSearchResponse as ProductSearchResponse,
    type ProductSearchResult as ProductSearchResult,
    type ShoppingSearchParams as ShoppingSearchParams,
  };
}
