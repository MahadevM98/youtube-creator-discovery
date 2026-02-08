import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';

export default function BlogIndex() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <SEO
                title="Blog - Influencer Marketing Insights"
                description="Latest strategies, guides, and insights for YouTube influencer marketing and creator discovery."
                url="https://mwebsdiscovery.com/blog"
            />

            <Header />

            <main className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-4">
                        The Discovery Blog
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Actionable insights for agencies and brands scaling their YouTube influencer marketing.
                    </p>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                >
                    {blogPosts.map((post) => (
                        <motion.article
                            key={post.slug}
                            variants={fadeInUp}
                            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="flex-1 p-6 flex flex-col">
                                <div className="text-sm text-orange-600 font-medium mb-3">
                                    {post.readTime}
                                </div>
                                <Link to={`/blog/${post.slug}`} className="block mt-2 mb-3">
                                    <h3 className="text-xl font-bold text-slate-900 hover:text-orange-600 transition-colors line-clamp-2 leading-tight">
                                        {post.title}
                                    </h3>
                                </Link>
                                <p className="text-base text-slate-500 line-clamp-3 flex-1 mb-4 leading-relaxed">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 w-full">
                                    <span className="text-sm text-slate-400">{post.date}</span>
                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                                    >
                                        Read more <span aria-hidden="true">&rarr;</span>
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
