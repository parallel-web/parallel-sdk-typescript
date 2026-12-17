// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource images', () => {
  test('search: only required params', async () => {
    const responsePromise = client.images.search({ search_queries: ['string'] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.images.search({
      search_queries: ['string'],
      advanced_settings: {
        location: 'us',
        max_results: 1,
        source_policy: {
          exclude_domains: ['reddit.com', 'youtube.com/shorts', '.ai'],
          include_domains: ['wikipedia.org', 'docs.python.org/3', '.edu'],
        },
      },
      client_model: 'claude-opus-4-7',
      mode: 'fast',
      objective: 'objective',
      session_id: 'session_id',
    });
  });
});
