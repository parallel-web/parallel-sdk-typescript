// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import * as TopLevelAPI from './resources/top-level';
import {
  AdvancedExtractSettings,
  AdvancedSearchSettings,
  ExcerptSettings,
  ExtractError,
  ExtractParams,
  ExtractResponse,
  ExtractResult,
  FetchPolicy,
  FullContentSettings,
  SearchParams,
  SearchResult,
  UsageItem,
  WebSearchResult,
} from './resources/top-level';
import { APIPromise } from './core/api-promise';
import {
  AdvancedDecisionSettings,
  DecisionCreateParams,
  DecisionRequest,
  DecisionResponse,
  DecisionState,
  Decisions,
} from './resources/decisions';
import {
  AdvancedFlightSearchSettings,
  FlightCodeshare,
  FlightCodeshareFare,
  FlightLayoverResult,
  FlightLegResult,
  FlightSearchParams,
  FlightSearchRequest,
  FlightSearchResponse,
  FlightSearchResult,
  FlightSegmentResult,
  Flights,
  HourWindow,
} from './resources/flights';
import {
  HotelOffer,
  HotelSearchParams,
  HotelSearchRequest,
  HotelSearchResponse,
  HotelSearchResult,
  Hotels,
} from './resources/hotels';
import {
  AdvancedImageSearchSettings,
  ImageSearchParams,
  ImageSearchRequest,
  ImageSearchResponse,
  ImageSearchResult,
  ImageSourcePolicy,
  Images,
} from './resources/images';
import {
  AdvancedMonitorSettings,
  CreateMonitorRequest,
  Monitor,
  MonitorCompletionEvent,
  MonitorCreateParams,
  MonitorErrorEvent,
  MonitorEventStreamEvent,
  MonitorEventStreamResponseSettings,
  MonitorEventStreamSettings,
  MonitorEventsParams,
  MonitorListParams,
  MonitorResource,
  MonitorSnapshotEvent,
  MonitorSnapshotOutput,
  MonitorSnapshotResponseSettings,
  MonitorSnapshotSettings,
  MonitorUpdateParams,
  MonitorWebhook,
  PaginatedMonitorEvents,
  PaginatedMonitorResponse,
  UpdateMonitorEventStreamSettings,
  UpdateMonitorRequest,
} from './resources/monitor';
import {
  HourInterval,
  PlaceSearchParams,
  PlaceSearchRequest,
  PlaceSearchResponse,
  PlaceSearchResult,
  Places,
  WeeklyHours,
} from './resources/places';
import {
  AdvancedProductSearchSettings,
  ProductOffer,
  ProductSearchRequest,
  ProductSearchResponse,
  ProductSearchResult,
  Shopping,
  ShoppingSearchParams,
} from './resources/shopping';
import {
  TaskGroup,
  TaskGroupAddRunsParams,
  TaskGroupCreateParams,
  TaskGroupEventsParams,
  TaskGroupEventsResponse,
  TaskGroupGetRunsParams,
  TaskGroupGetRunsResponse,
  TaskGroupRetrieveRunParams,
  TaskGroupRunResponse,
  TaskGroupStatus,
  TaskGroupStatusEvent,
} from './resources/task-group';
import {
  AutoSchema,
  Citation,
  ErrorEvent,
  FieldBasis,
  JsonSchema,
  McpServer,
  McpToolCall,
  RunInput,
  TaskAdvancedSettings,
  TaskRun,
  TaskRunCreateParams,
  TaskRunEvent,
  TaskRunEventsResponse,
  TaskRunJsonOutput,
  TaskRunProgressMessageEvent,
  TaskRunProgressStatsEvent,
  TaskRunResult,
  TaskRunResultParams,
  TaskRunSourceStats,
  TaskRunTextOutput,
  TaskSpec,
  TextSchema,
  Webhook,
} from './resources/task-run';
import { Beta } from './resources/beta/beta';
import { Responses } from './resources/responses/responses';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';
import { warnOnDeprecationHeaders } from './lib/deprecation';

export interface ClientOptions {
  /**
   * Defaults to process.env['PARALLEL_API_KEY'].
   */
  apiKey?: string | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['PARALLEL_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['PARALLEL_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Parallel API.
 */
export class Parallel {
  apiKey: string;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Parallel API.
   *
   * @param {string | undefined} [opts.apiKey=process.env['PARALLEL_API_KEY'] ?? undefined]
   * @param {string} [opts.baseURL=process.env['PARALLEL_BASE_URL'] ?? https://api.parallel.ai] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('PARALLEL_BASE_URL'),
    apiKey = readEnv('PARALLEL_API_KEY'),
    ...opts
  }: ClientOptions = {}) {
    if (apiKey === undefined) {
      throw new Errors.ParallelError(
        "The PARALLEL_API_KEY environment variable is missing or empty; either provide it, or instantiate the Parallel client with an apiKey option, like new Parallel({ apiKey: 'My API Key' }).",
      );
    }

    const options: ClientOptions = {
      apiKey,
      ...opts,
      baseURL: baseURL || `https://api.parallel.ai`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? Parallel.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('PARALLEL_LOG'), "process.env['PARALLEL_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('PARALLEL_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.apiKey = apiKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      apiKey: this.apiKey,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.parallel.ai';
  }

  /**
   * Extracts relevant content from specific web URLs.
   *
   * @example
   * ```ts
   * const extractResponse = await client.extract({
   *   urls: ['string'],
   * });
   * ```
   */
  extract(
    body: TopLevelAPI.ExtractParams,
    options?: RequestOptions,
  ): APIPromise<TopLevelAPI.ExtractResponse> {
    return this.post('/v1/extract', { body, ...options });
  }

  /**
   * Searches the web.
   *
   * Comparing Parallel with another search API?
   * [Migrate to Parallel Search](https://docs.parallel.ai/search/migrate-to-parallel)
   * maps each provider's settings to Parallel. Before you build an eval harness,
   * read
   * [How to Eval Parallel Search](https://docs.parallel.ai/search/evaluating-search),
   * especially its
   * [Common pitfalls](https://docs.parallel.ai/search/evaluating-search#common-pitfalls):
   * don't send the same text as `objective` and as the only `search_queries` entry.
   *
   * @example
   * ```ts
   * const searchResult = await client.search({
   *   search_queries: ['string'],
   * });
   * ```
   */
  search(body: TopLevelAPI.SearchParams, options?: RequestOptions): APIPromise<TopLevelAPI.SearchResult> {
    return this.post('/v1/search', { body, ...options });
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    return buildHeaders([{ 'x-api-key': this.apiKey }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    warnOnDeprecationHeaders(this, req.method ?? options.method, url, response);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static Parallel = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static ParallelError = Errors.ParallelError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  /**
   * An OpenAI-Responses-compatible interface for answers grounded in live web research, with URL citations. Point any Responses-API client — the OpenAI Python SDK, OpenAI TypeScript SDK, the Agents SDK, or raw HTTP — at `https://api.parallel.ai` with your Parallel API key, set `model` to `parallel`, and call `/v1/responses`.
   * - `input` accepts a plain string or an array of role/content messages (canonical OpenAI shape; text content only).
   * - `reasoning.effort` (`low`/`medium`/`high`/`auto`) controls how much research is performed, trading response time for answer quality.
   * - Multi-turn via `previous_response_id`.
   * - Structured outputs via `text.format = {"type": "json_schema", "name": ..., "schema": {...}}`.
   * - Streaming (`stream=true`) emits the standard OpenAI Responses SSE lifecycle: `response.created` and `response.in_progress`, then output item / content part / text delta events with URL-citation annotations, the matching `*.done` events, and a terminal `response.completed` — or `response.failed` if the request fails mid-stream.
   */
  responses: API.Responses = new API.Responses(this);
  /**
   * Answer typed choice, score, and probability questions using current web evidence, with shared citations for the request.
   */
  decisions: API.Decisions = new API.Decisions(this);
  /**
   * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
   * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
   * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
   * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
   * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
   * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
   */
  flights: API.Flights = new API.Flights(this);
  /**
   * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
   * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
   * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
   * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
   * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
   * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
   */
  hotels: API.Hotels = new API.Hotels(this);
  /**
   * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
   * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
   * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
   * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
   * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
   * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
   */
  images: API.Images = new API.Images(this);
  /**
   * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
   * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
   * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
   * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
   * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
   * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
   */
  places: API.Places = new API.Places(this);
  /**
   * Images, Places, Shopping, Hotels and Flights return typed results for one kind of content.
   * - The Images API returns ranked images from the web. Inputs are keyword queries and an optional natural-language objective. `fast`: lowest latency and cost. `advanced` (default): slower, with higher-quality results. Result: title, direct image URL, source page URL, and dimensions.
   * - The Places API finds places such as restaurants, shops and attractions near a location. Inputs are a query, and a location name or coordinates. `fast`: lowest latency, with fewer results. `advanced` (default): slower, with more complete results. Result: name, website, address, phone, coordinates, rating tier, price level, and opening hours.
   * - The Shopping API finds products for sale at online stores. Inputs are keyword queries, an optional natural-language objective, and optional price and condition filters. Result: title, store page URL, merchant, price, rating, availability, and other stores' offers.
   * - The Hotels API finds hotels and vacation rentals with live prices. Inputs are a location, check-in and check-out dates, and guests, with optional price, rating and star class filters. Result: name, website or booking page, address, coordinates, star class, rating tier, nightly and total price, and each seller's offer.
   * - The Flights API finds itineraries with live fares. Inputs are origin and destination airports, travel dates, and passengers, with optional cabin, stop, price, airline and time filters. Result: total price, a booking link, and each leg's flights, times, stops and layovers.
   */
  shopping: API.Shopping = new API.Shopping(this);
  /**
   * The Task API executes web research and extraction tasks. Clients submit a natural-language objective with an optional input schema; the service plans retrieval, fetches relevant URLs, and returns outputs that conform to a provided or inferred JSON schema. Supports deep research style queries and can return rich structured JSON outputs. Processors trade-off between cost, latency, and quality. Each processor supports calibrated confidences.
   * - Output metadata: citations, excerpts, reasoning, and confidence per field
   *
   * Task Groups enable batch execution of many independent Task runs with group-level monitoring and failure handling.
   * - Submit hundreds or thousands of Tasks as a single group
   * - Observe group progress and receive results as they complete
   * - Real-time updates via Server-Sent Events (SSE)
   * - Add tasks to an existing group while it is running
   * - Group-level retry and error aggregation
   */
  taskRun: API.TaskRun = new API.TaskRun(this);
  /**
   * The Task API executes web research and extraction tasks. Clients submit a natural-language objective with an optional input schema; the service plans retrieval, fetches relevant URLs, and returns outputs that conform to a provided or inferred JSON schema. Supports deep research style queries and can return rich structured JSON outputs. Processors trade-off between cost, latency, and quality. Each processor supports calibrated confidences.
   * - Output metadata: citations, excerpts, reasoning, and confidence per field
   *
   * Task Groups enable batch execution of many independent Task runs with group-level monitoring and failure handling.
   * - Submit hundreds or thousands of Tasks as a single group
   * - Observe group progress and receive results as they complete
   * - Real-time updates via Server-Sent Events (SSE)
   * - Add tasks to an existing group while it is running
   * - Group-level retry and error aggregation
   */
  taskGroup: API.TaskGroup = new API.TaskGroup(this);
  /**
   * The Monitor API watches the web for material changes on a fixed frequency. Each monitor runs once on creation and then on its configured schedule, emitting events when meaningful changes are detected.
   * - `event_stream` monitors track a search query and emit an event for each new material change.
   * - `snapshot` monitors track a specific task run's output and emit an event when the output changes.
   *
   * Results can be polled via the events endpoint or delivered via webhooks.
   */
  monitor: API.MonitorResource = new API.MonitorResource(this);
  beta: API.Beta = new API.Beta(this);
}

Parallel.Responses = Responses;
Parallel.Decisions = Decisions;
Parallel.Flights = Flights;
Parallel.Hotels = Hotels;
Parallel.Images = Images;
Parallel.Places = Places;
Parallel.Shopping = Shopping;
Parallel.MonitorResource = MonitorResource;
Parallel.Beta = Beta;

export declare namespace Parallel {
  export type RequestOptions = Opts.RequestOptions;

  export {
    type AdvancedExtractSettings as AdvancedExtractSettings,
    type AdvancedSearchSettings as AdvancedSearchSettings,
    type ExcerptSettings as ExcerptSettings,
    type ExtractError as ExtractError,
    type ExtractResponse as ExtractResponse,
    type ExtractResult as ExtractResult,
    type FetchPolicy as FetchPolicy,
    type FullContentSettings as FullContentSettings,
    type SearchResult as SearchResult,
    type UsageItem as UsageItem,
    type WebSearchResult as WebSearchResult,
    type ExtractParams as ExtractParams,
    type SearchParams as SearchParams,
  };

  export { Responses as Responses };

  export {
    Decisions as Decisions,
    type AdvancedDecisionSettings as AdvancedDecisionSettings,
    type DecisionRequest as DecisionRequest,
    type DecisionResponse as DecisionResponse,
    type DecisionState as DecisionState,
    type DecisionCreateParams as DecisionCreateParams,
  };

  export {
    Flights as Flights,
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

  export {
    Hotels as Hotels,
    type HotelOffer as HotelOffer,
    type HotelSearchRequest as HotelSearchRequest,
    type HotelSearchResponse as HotelSearchResponse,
    type HotelSearchResult as HotelSearchResult,
    type HotelSearchParams as HotelSearchParams,
  };

  export {
    Images as Images,
    type AdvancedImageSearchSettings as AdvancedImageSearchSettings,
    type ImageSearchRequest as ImageSearchRequest,
    type ImageSearchResponse as ImageSearchResponse,
    type ImageSearchResult as ImageSearchResult,
    type ImageSourcePolicy as ImageSourcePolicy,
    type ImageSearchParams as ImageSearchParams,
  };

  export {
    Places as Places,
    type HourInterval as HourInterval,
    type PlaceSearchRequest as PlaceSearchRequest,
    type PlaceSearchResponse as PlaceSearchResponse,
    type PlaceSearchResult as PlaceSearchResult,
    type WeeklyHours as WeeklyHours,
    type PlaceSearchParams as PlaceSearchParams,
  };

  export {
    Shopping as Shopping,
    type AdvancedProductSearchSettings as AdvancedProductSearchSettings,
    type ProductOffer as ProductOffer,
    type ProductSearchRequest as ProductSearchRequest,
    type ProductSearchResponse as ProductSearchResponse,
    type ProductSearchResult as ProductSearchResult,
    type ShoppingSearchParams as ShoppingSearchParams,
  };

  export {
    type TaskRun as TaskRun,
    type AutoSchema as AutoSchema,
    type Citation as Citation,
    type ErrorEvent as ErrorEvent,
    type FieldBasis as FieldBasis,
    type JsonSchema as JsonSchema,
    type McpServer as McpServer,
    type McpToolCall as McpToolCall,
    type RunInput as RunInput,
    type TaskAdvancedSettings as TaskAdvancedSettings,
    type TaskRunEvent as TaskRunEvent,
    type TaskRunJsonOutput as TaskRunJsonOutput,
    type TaskRunProgressMessageEvent as TaskRunProgressMessageEvent,
    type TaskRunProgressStatsEvent as TaskRunProgressStatsEvent,
    type TaskRunResult as TaskRunResult,
    type TaskRunSourceStats as TaskRunSourceStats,
    type TaskRunTextOutput as TaskRunTextOutput,
    type TaskSpec as TaskSpec,
    type TextSchema as TextSchema,
    type Webhook as Webhook,
    type TaskRunEventsResponse as TaskRunEventsResponse,
    type TaskRunCreateParams as TaskRunCreateParams,
    type TaskRunResultParams as TaskRunResultParams,
  };

  export {
    type TaskGroup as TaskGroup,
    type TaskGroupRunResponse as TaskGroupRunResponse,
    type TaskGroupStatus as TaskGroupStatus,
    type TaskGroupStatusEvent as TaskGroupStatusEvent,
    type TaskGroupEventsResponse as TaskGroupEventsResponse,
    type TaskGroupGetRunsResponse as TaskGroupGetRunsResponse,
    type TaskGroupCreateParams as TaskGroupCreateParams,
    type TaskGroupAddRunsParams as TaskGroupAddRunsParams,
    type TaskGroupEventsParams as TaskGroupEventsParams,
    type TaskGroupGetRunsParams as TaskGroupGetRunsParams,
    type TaskGroupRetrieveRunParams as TaskGroupRetrieveRunParams,
  };

  export {
    MonitorResource as MonitorResource,
    type AdvancedMonitorSettings as AdvancedMonitorSettings,
    type CreateMonitorRequest as CreateMonitorRequest,
    type Monitor as Monitor,
    type MonitorCompletionEvent as MonitorCompletionEvent,
    type MonitorErrorEvent as MonitorErrorEvent,
    type MonitorEventStreamEvent as MonitorEventStreamEvent,
    type MonitorEventStreamResponseSettings as MonitorEventStreamResponseSettings,
    type MonitorEventStreamSettings as MonitorEventStreamSettings,
    type MonitorSnapshotEvent as MonitorSnapshotEvent,
    type MonitorSnapshotOutput as MonitorSnapshotOutput,
    type MonitorSnapshotResponseSettings as MonitorSnapshotResponseSettings,
    type MonitorSnapshotSettings as MonitorSnapshotSettings,
    type MonitorWebhook as MonitorWebhook,
    type PaginatedMonitorEvents as PaginatedMonitorEvents,
    type PaginatedMonitorResponse as PaginatedMonitorResponse,
    type UpdateMonitorEventStreamSettings as UpdateMonitorEventStreamSettings,
    type UpdateMonitorRequest as UpdateMonitorRequest,
    type MonitorCreateParams as MonitorCreateParams,
    type MonitorUpdateParams as MonitorUpdateParams,
    type MonitorListParams as MonitorListParams,
    type MonitorEventsParams as MonitorEventsParams,
  };

  export { Beta as Beta };

  export type AdvancedVerticalSearchSettings = API.AdvancedVerticalSearchSettings;
  export type CoordinatesLocation = API.CoordinatesLocation;
  export type ErrorObject = API.ErrorObject;
  export type ErrorResponse = API.ErrorResponse;
  export type NamedPlaceLocation = API.NamedPlaceLocation;
  export type SourcePolicy = API.SourcePolicy;
  export type Warning = API.Warning;
}
