import { vi } from 'vitest';

import { test } from './stories';

vi.mock('virtual:insights-frontmatter', async importOriginal => {
  const { default: posts } = await importOriginal<typeof import('virtual:insights-frontmatter')>();
  return {
    default: Object.fromEntries(Object.entries(posts).map(([slug, post]) => [slug, { ...post, draft: false }])),
  };
});

test('4.1.1 published articles appear in Insights and open with their full text', async ({ app }) => {
  const title = 'What an AI agent actually does all day';
  await app.expectPageShows('/insights', [title]);
  await app.expectPageShows('/insights/what-an-agent-actually-does', [title, 'This one starts with a Tuesday.']);
});
