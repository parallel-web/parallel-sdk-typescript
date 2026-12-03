// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource flights', () => {
  test('search: only required params', async () => {
    const responsePromise = client.flights.search({
      departure_date: '2019-12-27',
      destinations: ['SEW'],
      origins: ['SEW'],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.flights.search({
      departure_date: '2019-12-27',
      destinations: ['SEW'],
      origins: ['SEW'],
      adults: 1,
      advanced_settings: { max_results: 1 },
      arrival_hours: { earliest: 0, latest: 0 },
      cabin: 'economy',
      children: 0,
      client_model: 'client_model',
      currency: 'USD',
      departure_hours: { earliest: 0, latest: 0 },
      exclude_airlines: ['21'],
      include_airlines: ['21'],
      infants_in_seat: 0,
      infants_on_lap: 0,
      max_duration_minutes: 1,
      max_price: 1,
      max_stops: 0,
      mode: 'advanced',
      return_arrival_hours: { earliest: 0, latest: 0 },
      return_date: '2019-12-27',
      return_hours: { earliest: 0, latest: 0 },
      session_id: 'session_id',
      sort: 'best',
    });
  });
});
