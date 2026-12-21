import { AUTHOR, SITE, SAME_AS } from './consts';

// 作者的結構化資料（schema.org Person），全站共用同一個 @id
export const personId = `${SITE.url}/about/#person`;
export const websiteId = `${SITE.url}/#website`;

const org = (name: string) => ({ '@type': 'Organization', name });

export const personLd = {
  '@type': 'Person',
  '@id': personId,
  name: AUTHOR.name,
  alternateName: AUTHOR.alternateNames,
  honorificSuffix: '醫師',
  jobTitle: AUTHOR.jobTitle,
  image: `${SITE.url}${AUTHOR.image}`,
  description: `${AUTHOR.jobTitle}，${AUTHOR.current.join('；')}。`,
  worksFor: [{
    '@type': 'MedicalOrganization',
    name: '台北醫學大學附設醫院預防醫學暨社區醫學部',
    url: AUTHOR.departmentUrl,
    parentOrganization: org('台北醫學大學附設醫院'),
  }],
  affiliation: [org('中華職業醫學會')],
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: '台北醫學大學' }],
  hasOccupation: {
    '@type': 'Occupation',
    name: '醫師',
    occupationalCategory: '家庭醫學',
    skills: AUTHOR.specialties.join('、'),
  },
  hasCredential: AUTHOR.credentialDetails.map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c.name,
    credentialCategory: '專科醫師證書',
    identifier: c.number,
    recognizedBy: org(c.issuer),
  })),
  knowsAbout: AUTHOR.specialties,
  knowsLanguage: ['zh-Hant', 'en'],
  url: `${SITE.url}/about/`,
  sameAs: SAME_AS,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'ORCID',
    value: AUTHOR.orcid,
    url: `https://orcid.org/${AUTHOR.orcid}`,
  },
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: SITE.name,
  alternateName: [SITE.enName, SITE.zhName],
  url: `${SITE.url}/`,
  inLanguage: SITE.lang,
  description: SITE.description,
  author: { '@id': personId },
  publisher: { '@id': personId },
};
