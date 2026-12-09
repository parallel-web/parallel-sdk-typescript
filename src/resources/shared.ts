// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

/**
 * Advanced vertical search configuration.
 */
export interface AdvancedVerticalSearchSettings {
  /**
   * Upper bound on results. Defaults to 20; values above the mode's maximum are
   * reduced to it, with a warning.
   */
  max_results?: number | null;
}

/**
 * A known point.
 */
export interface CoordinatesLocation {
  latitude: number;

  longitude: number;
}

/**
 * An error message.
 */
export interface ErrorObject {
  /**
   * Human-readable message.
   */
  message: string;

  /**
   * Reference ID for the error.
   */
  ref_id: string;

  /**
   * Optional detail supporting the error.
   */
  detail?: { [key: string]: unknown } | null;
}

/**
 * Response object used for non-200 status codes.
 */
export interface ErrorResponse {
  /**
   * Error.
   */
  error: ErrorObject;

  /**
   * Always 'error'.
   */
  type: 'error';
}

/**
 * A location named in text, in a known country.
 */
export interface NamedPlaceLocation {
  /**
   * ISO 3166-1 alpha-2 code of the country it is in. `UK` is read as `GB`, and `XK`
   * (Kosovo) is accepted.
   */
  country_code: string;

  /**
   * A city, postal code, neighborhood, street address, intersection or landmark in
   * that country.
   */
  near: string;
}

/**
 * Source policy for web search results.
 *
 * Plain domains match that domain and its subdomains. Domain/path entries use
 * case-sensitive path matching at segment boundaries; trailing slashes are
 * ignored, dot segments are normalized, and other percent-encoded path spelling is
 * preserved. Entries omit schemes, ports, query strings, and fragments. A source
 * must match include_domains, when set, and must not match exclude_domains. Use
 * exclude_domains to block a subdomain or path of an allowed domain. An entry
 * present in both lists after normalization is excluded; Search and Task API
 * responses include a warning.
 */
export interface SourcePolicy {
  /**
   * Optional start date for filtering search results. Results will be limited to
   * content published on or after this date. Provided as an RFC 3339 date string
   * (YYYY-MM-DD).
   */
  after_date?: string | null;

  /**
   * List of domains or domain/path prefixes to exclude from results. If specified,
   * matching sources will be excluded, also inside include_domains. Accepts plain
   * domains (e.g., reddit.com), domain/path prefixes (e.g., youtube.com/shorts), or
   * bare domain extensions (e.g., .gov, .edu, .co.uk). `*.example.com` matches only
   * subdomains of `example.com`, not `example.com` itself or `www.example.com`
   * (which counts as `example.com`); to also exclude those, add `example.com`. One
   * or more trailing `/*` match the path prefix and its descendants. A middle
   * segment that is exactly `*` (`/docs/* /api`) matches one non-empty segment. A `*`
   * inside a segment (`/docs/v* /api`) matches literally. `-site:` operators in
   * queries follow the same rules. The combined number of entries in include_domains
   * and exclude_domains cannot exceed 200.
   */
  exclude_domains?: Array<string>;

  /**
   * List of domains or domain/path prefixes to restrict results to. If specified,
   * only matching sources will be included. Accepts plain domains (e.g.,
   * wikipedia.org), domain/path prefixes (e.g., docs.python.org/3), or bare domain
   * extensions (e.g., .gov, .edu, .co.uk). `*.example.com` matches only subdomains
   * of `example.com`, not `example.com` itself or `www.example.com` (which counts as
   * `example.com`). One or more trailing `/*` match the path prefix and its
   * descendants. A middle segment that is exactly `*` (`/docs/* /api`) matches one
   * non-empty segment. A `*` inside a segment (`/docs/v* /api`) matches literally.
   * The combined number of entries in include_domains and exclude_domains cannot
   * exceed 200.
   */
  include_domains?: Array<string>;
}

/**
 * Human-readable message for a task.
 */
export interface Warning {
  /**
   * Human-readable message.
   */
  message: string;

  /**
   * Type of warning. Note that adding new warning types is considered a
   * backward-compatible change.
   */
  type: 'spec_validation_warning' | 'input_validation_warning' | 'deprecation_warning' | 'warning';

  /**
   * Optional detail supporting the warning.
   */
  detail?: { [key: string]: unknown } | null;
}
