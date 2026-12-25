import { describe, expect, it } from 'vitest';
import { profilePage, projectPage, serializeJsonLd } from './structuredData';

const project = {
  url: 'https://example.com/projects/demo',
  name: 'Demo',
  description: 'Example project.',
  technologies: ['Python', 'Docker'],
};

describe('structured data', () => {
  it('identifies the same person on the profile and on the projects', () => {
    const person = { url: 'https://example.com', jobTitle: 'Dev', description: '', topics: [] };
    const profile = profilePage(person, 'es');
    expect(profile.mainEntity['@id']).toBe(projectPage(project, 'es').author['@id']);
    expect(profile.mainEntity.sameAs.every((url) => url.startsWith('https://'))).toBe(true);
  });

  it('includes the repository only when it is public', () => {
    expect(projectPage(project, 'es')).not.toHaveProperty('codeRepository');
    expect(
      projectPage({ ...project, repository: 'https://github.com/octocat/demo' }, 'es'),
    ).toHaveProperty('codeRepository', 'https://github.com/octocat/demo');
  });
});

describe('serializeJsonLd', () => {
  it('cannot close the script element and keeps the value', () => {
    const data = { name: '</script><b>' };
    expect(serializeJsonLd(data)).not.toContain('<');
    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });
});
