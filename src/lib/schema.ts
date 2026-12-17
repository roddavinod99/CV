import { person } from '../data/person';
import { site } from '../data/site';

export const PERSON_ID = 'https://roddavinod99.github.io/CV/#person';
const HOME_URL = 'https://roddavinod99.github.io/CV/';
const PORTRAIT_URL = 'https://roddavinod99.github.io/CV/Image/vinod-kumar-rodda-520.png';

export type PersonGraphKind = 'home' | 'subpage';

export type JsonLdObject = Record<string, unknown>;

export function personGraph(
  kind: PersonGraphKind,
  canonicalUrl: string,
  dateModified?: string,
): JsonLdObject[] {
  const postalAddress = {
    '@type': 'PostalAddress',
    addressLocality: person.address.locality,
    addressRegion: person.address.region,
    addressCountry: person.address.country,
  };

  const webSite: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: HOME_URL,
    description:
      'Portfolio of Vinod Kumar Rodda, Quality Analyst specialising in call quality auditing, RCA and process improvement.',
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };

  const personObject: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.description,
    address: postalAddress,
    email: `mailto:${person.email}`,
    telephone: person.phoneDisplay,
    url: HOME_URL,
    image: PORTRAIT_URL,
    sameAs: person.sameAs,
    knowsAbout: person.knowsAbout,
    worksFor: {
      '@type': 'Organization',
      name: person.worksFor,
      location: {
        '@type': 'Place',
        address: postalAddress,
      },
    },
  };

  const graph: JsonLdObject[] = [webSite, personObject];

  if (kind === 'home') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonicalUrl,
      mainEntity: { '@id': PERSON_ID },
      ...(dateModified ? { dateModified } : {}),
    });
  }

  return graph;
}
