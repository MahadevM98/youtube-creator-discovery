import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Search, Globe, Users, Zap, Terminal } from 'lucide-react';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import { fadeInUp, staggerContainer, buttonClick } from '../lib/animations';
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
    ? `Find YouTube Creators in ${data.label} | Top Influencers`
    : type === 'niche'
    ? `Find ${data.label} YouTube Creators | Top Influencers`
    : `Find ${data.label} Speaking YouTube Creators`;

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
          "name": `Top ${data.label} Creators`,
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

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-primary">
              <Terminal className="h-5 w-5 text-orange-600" />
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-900">Mwebs Discovery</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <button className="text-sm font-medium text-slate-600 hover:text-orange-600">Login</button>
            </Link>
            <Link to="/login">
              <button className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="pt-20 pb-16 md:pt-32 md:pb-24 bg-slate-50">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="container mx-auto max-w-4xl px-4 text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6"
            >
              Find Top <span className="text-orange-600">{data.label}</span> <br className="hidden md:block" /> YouTube Creators
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Stop searching manually. Search through <strong>{data.count}</strong> active channels in {data.label} directly via the YouTube API. Filter by engagement, views, and more.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex justify-center">
              <Link to="/login">
                <motion.button
                  variants={buttonClick}
                  whileHover="whileHover"
                  whileTap="whileTap"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-orange-600 px-8 text-lg font-bold text-white shadow-lg transition-colors hover:bg-orange-700"
                >
                  <Search className="h-5 w-5" />
                  Search {data.label} Creators
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Searchable Channels', value: data.count, icon: Users },
                { label: 'Data Freshness', value: 'Live API', icon: Zap },
                { label: 'Search Depth', value: 'Unlimited', icon: Globe },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                  <div className="h-12 w-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500">{stat.label} in {data!.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Mwebs for this Niche */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
              Why use Mwebs to find {data.label} Influencers?
            </h2>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Live API Data</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Don't rely on stale databases. We connect directly to the YouTube API using your key (or ours), ensuring you see real-time subscriber counts and view metrics for <strong>{data.label}</strong> channels.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Find Contact Info</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Easily find contact information for {data.label} channels. Streamline your outreach process without manually visiting hundreds of "About" pages.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Deep Analytics</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Analyze average views, engagement rates, and upload frequency for {data.label} creators to predict campaign performance before you spend a dime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Categories */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="container mx-auto max-w-5xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              Explore other {type === 'country' ? 'Locations' : type === 'niche' ? 'Niches' : 'Languages'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/creators/${type === 'country' ? 'location' : type}/${item.slug}`}
                  className="block p-4 rounded-lg border border-slate-200 hover:border-orange-500 hover:bg-orange-50 transition-colors text-center"
                >
                  <span className="text-sm font-medium text-slate-700">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-slate-900 text-white text-center">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="text-3xl font-bold mb-6">Ready to find {data.label} creators?</h2>
            <p className="text-slate-300 mb-8 text-lg">
              Start your free search today and build your influencer list in minutes.
            </p>
            <Link to="/login">
              <button className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-orange-700 transition-colors text-lg">
                Get Started Now <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
