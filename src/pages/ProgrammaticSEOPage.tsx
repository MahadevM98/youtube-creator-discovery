import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Search, Globe, Users, Zap } from 'lucide-react';
import SEO from '../components/SEO';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { countries, niches, languages, type ProgrammaticPageData } from '../data/programmaticData';

interface ProgrammaticSEOPageProps {
  type: 'country' | 'niche' | 'language';
}

export default function ProgrammaticSEOPage({ type }: ProgrammaticSEOPageProps) {
  const { slug } = useParams<{ slug: string }>();

  let data: ProgrammaticPageData | undefined;
  let related: ProgrammaticPageData[] = [];

  if (type === 'country') {
    data = countries.find((c) => c.slug === slug);
    related = countries.filter((c) => c.slug !== slug).slice(0, 6);
  } else if (type === 'niche') {
    data = niches.find((n) => n.slug === slug);
    related = niches.filter((n) => n.slug !== slug).slice(0, 6);
  } else if (type === 'language') {
    data = languages.find((l) => l.slug === slug);
    related = languages.filter((l) => l.slug !== slug).slice(0, 6);
  }

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const title = type === 'country'
    ? `Find YouTube creators in ${data.label} | Top influencers`
    : type === 'niche'
      ? `Find ${data.label} YouTube creators | Top influencers`
      : `Find ${data.label}-speaking YouTube creators`;

  const description = `The best tool to find YouTube creators in ${data.label}. Search ${data.count} active channels using live YouTube API data. Filter by engagement, subscribers, and more.`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": title,
    "description": description,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": `Top ${data.label} creators`,
          "url": `https://mwebs.io/creators/${type === 'country' ? 'location' : type}/${slug}`
        }
      ]
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white overflow-x-hidden">
      <SEO
        title={title}
        description={description}
        keywords={`find youtube creators ${data.label}, ${data.label} influencers, youtube influencer search ${data.label}, find ${data.label} youtubers`}
        structuredData={structuredData}
      />

      <Header />

      <main>
        {/* Hero */}
        <section className="pt-20 pb-14 md:pt-28 md:pb-20 bg-slate-50">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="container mx-auto max-w-3xl px-4 text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-5 leading-tight"
            >
              Find top <span className="text-orange-500">{data.label}</span>{' '}
              <br className="hidden md:block" />YouTube creators
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-base md:text-lg text-slate-500 mb-8 max-w-xl mx-auto leading-relaxed"
            >
              Search through <strong className="text-slate-700">{data.count}</strong> active channels in {data.label} directly via the YouTube API. Filter by engagement, views, and more.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex justify-center">
              <Link to="/login">
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-orange-500 px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600">
                  <Search className="h-4 w-4" />
                  Search {data.label} creators
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="py-14 bg-white">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { label: 'Searchable channels', value: data.count, icon: Users },
                { label: 'Data freshness', value: 'Live API', icon: Zap },
                { label: 'Search depth', value: 'Unlimited', icon: Globe },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center p-5 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <div className="h-10 w-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-3">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label} in {data!.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Mwebs */}
        <section className="py-14 md:py-20 bg-slate-50">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">
              Why use Mwebs to find {data.label} influencers?
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: "Live API data",
                  desc: `Don't rely on stale databases. We connect directly to the YouTube API, ensuring you see real-time subscriber counts and view metrics for ${data.label} channels.`
                },
                {
                  title: "Find contact info",
                  desc: `Easily find contact information for ${data.label} channels. Streamline your outreach without manually visiting hundreds of "About" pages.`
                },
                {
                  title: "Deep analytics",
                  desc: `Analyze average views, engagement rates, and upload frequency for ${data.label} creators to predict campaign performance before you spend a dime.`
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="py-14 bg-white border-t border-slate-100">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Explore other {type === 'country' ? 'locations' : type === 'niche' ? 'niches' : 'languages'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/creators/${type === 'country' ? 'location' : type}/${item.slug}`}
                  className="block p-3 rounded-lg border border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-colors text-center"
                >
                  <span className="text-sm font-medium text-slate-700">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-slate-900 text-white text-center">
          <div className="container mx-auto max-w-2xl px-4">
            <h2 className="text-2xl font-bold mb-4">Ready to find {data.label} creators?</h2>
            <p className="text-slate-400 mb-6">
              Start searching today and build your influencer list in minutes.
            </p>
            <Link to="/login">
              <button className="inline-flex items-center gap-2 bg-orange-500 text-white px-7 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                Get started now <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
