// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Parallel from 'parallel-web';

const client = new Parallel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource decisions', () => {
  test('create: only required params', async () => {
    const responsePromise = client.decisions.create({
      questions: {
        has_cli: { instructions: 'Does Clay offer an official command-line interface (CLI)?', type: 'noul' },
      },
      state: { company: null, website: null },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.decisions.create({
      questions: {
        has_cli: {
          instructions: 'Does Clay offer an official command-line interface (CLI)?',
          type: 'noul',
          criteria: { false: 'false', true: 'true' },
        },
      },
      state: { company: null, website: null },
      advanced_settings: {
        after_date: '2026-11-03',
        include_excerpts: true,
        location: 'us',
      },
      mode: 'fast',
    });
  });
});
