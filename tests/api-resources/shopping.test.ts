// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource shopping', () => {
  test('search: only required params', async () => {
    const responsePromise = client.shopping.search({ search_queries: ['Sony WH-1000XM5'] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.shopping.search({
      search_queries: ['Sony WH-1000XM5'],
      advanced_settings: { location: 'us', max_results: 1 },
      client_model: 'claude-opus-4-7',
      condition: 'new',
      max_price: 1,
      min_price: 0,
      mode: 'advanced',
      objective: 'objective',
      session_id: 'session_id',
    });
  });
});
