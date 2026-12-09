// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource hotels', () => {
  test('search: only required params', async () => {
    const responsePromise = client.hotels.search({
      check_in_date: '2019-12-27',
      check_out_date: '2019-12-27',
      location: { country_code: 'JP', near: 'Shinjuku, Tokyo' },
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
    const response = await client.hotels.search({
      check_in_date: '2019-12-27',
      check_out_date: '2019-12-27',
      location: { country_code: 'JP', near: 'Shinjuku, Tokyo' },
      adults: 1,
      advanced_settings: { max_results: 1 },
      children_ages: [0],
      client_model: 'claude-opus-4-7',
      currency: 'USD',
      free_cancellation: true,
      hotel_classes: [1],
      max_price: 1,
      min_price: 0,
      min_rating: 1,
      mode: 'advanced',
      property_types: ['hotel'],
      rooms: 1,
      session_id: 'session_id',
      sort: 'relevance',
    });
  });
});
