import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';

export default function BlogIndex() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "The Discovery Blog",
        "description": "Actionable insights for agencies and brands scaling their YouTube influencer marketing.",
        "url": "https://mwebs.io/blog",
        "publisher": {
            "@type": "Organization",
            "name": "Mwebs.io"
        }
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <SEO
                title="Blog — Influencer marketing insights"
                description="Latest strategies, guides, and insights for YouTube influencer marketing and creator discovery."
                url="https://mwebs.io/blog"
                structuredData={structuredData}
            />

            <Header />

            <main className="container mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
                        The Discovery Blog
                    </h1>
                    <p className="text-base text-slate-500 max-w-lg mx-auto">
                        Actionable insights for agencies and brands scaling their YouTube influencer marketing.
                    </p>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {blogPosts.map((post) => (
                        <motion.article
                            key={post.slug}
                            variants={fadeInUp}
                            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
                        >
                            <div className="flex-1 p-5 flex flex-col">
                                <span className="text-xs text-orange-500 font-medium mb-2">
                                    {post.readTime}
                                </span>
                                <Link to={`/blog/${post.slug}`} className="block mb-2">
                                    <h2 className="text-lg font-semibold text-slate-900 hover:text-orange-500 transition-colors line-clamp-2 leading-snug">
                                        {post.title}
                                    </h2>
                                </Link>
                                <p className="text-sm text-slate-500 line-clamp-3 flex-1 mb-4 leading-relaxed">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                                    <span className="text-xs text-slate-400">{post.date}</span>
                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="text-xs font-medium text-orange-500 hover:text-orange-600 flex items-center gap-1"
                                    >
                                        Read more →
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}
