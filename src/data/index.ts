import type { Lang } from '../i18n/ui';
import * as en from './site';
import * as es from './site.es';
import * as pt from './site.pt';

const byLang = { en, es, pt };

export function getData(lang: Lang) {
  const d = byLang[lang];
  return {
    site: { ...en.site, ...d.site },
    focusAreas: d.focusAreas,
    experience: d.experience,
    education: d.education,
    aboutParagraphs: d.aboutParagraphs,
    stats: d.stats,
    skills: d.skills,
    certifications: en.certifications,
  };
}
