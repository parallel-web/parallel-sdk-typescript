// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource places', () => {
  test('search: only required params', async () => {
    const responsePromise = client.places.search({ query: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.places.search({
      query: 'x',
      advanced_settings: { max_results: 1 },
      client_model: 'claude-opus-4-7',
      latitude: -90,
      location: { country_code: 'US', near: '94086' },
      longitude: -180,
      max_distance_km: 1,
      max_results: 1,
      mode: 'fast',
      open_now: true,
      session_id: 'session_id',
    });
  });
});
