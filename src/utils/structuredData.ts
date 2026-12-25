import { site } from '../data/site';

const PERSON_ID = `${site.url}/#person`;

export interface PersonDetails {
  url: string;
  jobTitle: string;
  description: string;
  topics: string[];
}

export interface ProjectDetails {
  url: string;
  name: string;
  description: string;
  technologies: string[];
  repository?: string;
}

/** Describes the home page as the profile of the site author. */
export function profilePage(person: PersonDetails, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: person.url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: site.author,
      alternateName: site.alias,
      url: site.url,
      jobTitle: person.jobTitle,
      description: person.description,
      knowsAbout: person.topics,
      sameAs: [site.github, site.linkedin],
    },
  };
}

/**
 * Describes a project page.
 *
 * Why it exists: the author shares its `@id` with the home page, which lets search
 * engines relate every project to the same person. `codeRepository` is omitted when
 * the source is not public.
 */
export function projectPage(project: ProjectDetails, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    url: project.url,
    name: project.name,
    description: project.description,
    inLanguage: locale,
    keywords: project.technologies.join(', '),
    ...(project.repository && { codeRepository: project.repository }),
    author: { '@type': 'Person', '@id': PERSON_ID, name: site.author, url: site.url },
  };
}

/**
 * Serializes data for a `<script type="application/ld+json">` element.
 *
 * Why it exists: `JSON.stringify` keeps `<`, so a text containing `</script>` would
 * close the element and inject markup. Escaping it keeps the JSON equivalent.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
