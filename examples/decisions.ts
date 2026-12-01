#!/usr/bin/env -S yarn tsn -T

import Parallel from 'parallel-web';

async function main() {
  const client = new Parallel();
  const state: Parallel.DecisionCreateParams['state'] = {
    website: { url: 'https://example.com', expected_headings: ['Example Domain'] },
  };
  const questions: Parallel.DecisionCreateParams['questions'] = {
    page_title: {
      type: 'choice',
      instructions: 'Which title appears on the website in state?',
      criteria: { example_domain: 'Example Domain', other: 'A different title' },
    },
    example_domain: {
      type: 'noul',
      instructions: 'The website in state is intended for use in documentation examples.',
    },
  };

  const response = await client.decisions.create({ questions, state });
  console.log(response.answers);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
