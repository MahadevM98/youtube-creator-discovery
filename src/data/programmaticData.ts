export interface ProgrammaticPageData {
  slug: string;
  label: string;
  type: 'country' | 'niche' | 'language';
  count: string; // Approximate searchable channels
  description?: string; // Custom description if needed
}

export const countries: ProgrammaticPageData[] = [
  { slug: 'united-states', label: 'United States', type: 'country', count: '2.5M+' },
  { slug: 'united-kingdom', label: 'United Kingdom', type: 'country', count: '450K+' },
  { slug: 'canada', label: 'Canada', type: 'country', count: '300K+' },
  { slug: 'germany', label: 'Germany', type: 'country', count: '250K+' },
  { slug: 'brazil', label: 'Brazil', type: 'country', count: '1.2M+' },
  { slug: 'india', label: 'India', type: 'country', count: '3.1M+' },
  { slug: 'australia', label: 'Australia', type: 'country', count: '180K+' },
  { slug: 'france', label: 'France', type: 'country', count: '220K+' },
  { slug: 'japan', label: 'Japan', type: 'country', count: '600K+' },
  { slug: 'south-korea', label: 'South Korea', type: 'country', count: '400K+' },
  { slug: 'spain', label: 'Spain', type: 'country', count: '150K+' },
  { slug: 'mexico', label: 'Mexico', type: 'country', count: '350K+' },
  { slug: 'indonesia', label: 'Indonesia', type: 'country', count: '800K+' },
];

export const niches: ProgrammaticPageData[] = [
  { slug: 'tech', label: 'Tech & Software', type: 'niche', count: '150K+' },
  { slug: 'gaming', label: 'Gaming', type: 'niche', count: '5M+' },
  { slug: 'beauty', label: 'Beauty & Fashion', type: 'niche', count: '800K+' },
  { slug: 'finance', label: 'Finance & Crypto', type: 'niche', count: '90K+' },
  { slug: 'fitness', label: 'Health & Fitness', type: 'niche', count: '200K+' },
  { slug: 'food', label: 'Food & Cooking', type: 'niche', count: '400K+' },
  { slug: 'travel', label: 'Travel & Vlogging', type: 'niche', count: '300K+' },
  { slug: 'education', label: 'Education', type: 'niche', count: '600K+' },
  { slug: 'business', label: 'Business & Entrepreneurship', type: 'niche', count: '120K+' },
  { slug: 'lifestyle', label: 'Lifestyle', type: 'niche', count: '1.5M+' },
  { slug: 'music', label: 'Music', type: 'niche', count: '2M+' },
  { slug: 'automotive', label: 'Automotive', type: 'niche', count: '100K+' },
];

export const languages: ProgrammaticPageData[] = [
  { slug: 'english', label: 'English', type: 'language', count: '10M+' },
  { slug: 'spanish', label: 'Spanish', type: 'language', count: '2.5M+' },
  { slug: 'hindi', label: 'Hindi', type: 'language', count: '3M+' },
  { slug: 'portuguese', label: 'Portuguese', type: 'language', count: '1.5M+' },
  { slug: 'german', label: 'German', type: 'language', count: '300K+' },
  { slug: 'french', label: 'French', type: 'language', count: '250K+' },
  { slug: 'japanese', label: 'Japanese', type: 'language', count: '650K+' },
  { slug: 'korean', label: 'Korean', type: 'language', count: '450K+' },
];

// Pre-index data for O(1) lookups
const countriesMap = new Map(countries.map(c => [c.slug, c]));
const nichesMap = new Map(niches.map(n => [n.slug, n]));
const languagesMap = new Map(languages.map(l => [l.slug, l]));

// Pre-compute related items
const countriesRelatedMap = new Map(countries.map(c => [c.slug, countries.filter(x => x.slug !== c.slug).slice(0, 6)]));
const nichesRelatedMap = new Map(niches.map(n => [n.slug, niches.filter(x => x.slug !== n.slug).slice(0, 6)]));
const languagesRelatedMap = new Map(languages.map(l => [l.slug, languages.filter(x => x.slug !== l.slug).slice(0, 6)]));

export const getAllProgrammaticPages = () => [...countries, ...niches, ...languages];

export const getProgrammaticPage = (slug: string, type: 'country' | 'niche' | 'language') => {
  if (type === 'country') return countriesMap.get(slug);
  if (type === 'niche') return nichesMap.get(slug);
  if (type === 'language') return languagesMap.get(slug);
  return null;
};

export const getProgrammaticPageWithRelated = (slug: string, type: 'country' | 'niche' | 'language') => {
  if (type === 'country') {
    return {
      data: countriesMap.get(slug),
      related: countriesRelatedMap.get(slug) || []
    };
  }
  if (type === 'niche') {
    return {
      data: nichesMap.get(slug),
      related: nichesRelatedMap.get(slug) || []
    };
  }
  if (type === 'language') {
    return {
      data: languagesMap.get(slug),
      related: languagesRelatedMap.get(slug) || []
    };
  }
  return { data: undefined, related: [] };
};
