import { afterEach, describe, expect, it, vi } from 'vitest';
import { projects } from './projects';
import { getProjectPageContent, parseProjectRepository } from './releases';

describe('parseProjectRepository', () => {
  it('extracts a GitHub repository without a branch', () => {
    expect(parseProjectRepository('https://github.com/octocat/Hello-World')).toEqual({
      path: 'octocat/Hello-World',
      ref: undefined,
    });
  });

  it('preserves branch names that contain slashes', () => {
    expect(
      parseProjectRepository('https://github.com/octocat/Hello-World/tree/feature/dark-mode'),
    ).toEqual({ path: 'octocat/Hello-World', ref: 'feature/dark-mode' });
  });

  it('decodes escaped branch separators', () => {
    expect(
      parseProjectRepository('https://github.com/octocat/Hello-World/tree/feature%2Fdark-mode'),
    ).toEqual({ path: 'octocat/Hello-World', ref: 'feature/dark-mode' });
  });

  it.each([
    undefined,
    'http://github.com/octocat/Hello-World',
    'https://example.com/octocat/Hello-World',
    'https://github.com/octocat',
    'not a URL',
  ])('rejects an invalid repository URL: %s', (url) => {
    expect(parseProjectRepository(url)).toBeNull();
  });
});

describe('getProjectPageContent', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('cleans the README, resolves its links and lowers its headings', async () => {
    const readme =
      '<h1>Title</h1><h5>Deep</h5><script>alert(1)</script>' +
      '<a href="docs/a.md" onclick="x()">Doc</a><a href="javascript:x()">Bad</a>' +
      '<img src="docs/a.png"><img src="/octocat/demo/raw/main/b.png">';
    vi.stubGlobal('fetch', async (input: string | URL) => {
      const url = String(input);
      if (url.endsWith('/readme')) return new Response(readme);
      return Response.json(url.includes('/releases') ? [] : { default_branch: 'main' });
    });

    const { readmeHtml } = await getProjectPageContent({
      ...projects[0],
      repository: 'https://github.com/octocat/demo',
    });

    expect(readmeHtml).toContain('<h3>Title</h3><h6>Deep</h6>');
    expect(readmeHtml).toContain('href="https://github.com/octocat/demo/blob/main/docs/a.md"');
    expect(readmeHtml).toContain(
      '"https://raw.githubusercontent.com/octocat/demo/main/docs/a.png"',
    );
    expect(readmeHtml).toContain('"https://github.com/octocat/demo/raw/main/b.png"');
    expect(readmeHtml).not.toMatch(/script|onclick/);
  });
});
