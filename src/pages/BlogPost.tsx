import { useParams, Link, Navigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const post = blogPosts.find(p => p.slug === slug);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://mwebsdiscovery.com"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Blog",
                        "item": "https://mwebsdiscovery.com/blog"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": post.title,
                        "item": `https://mwebsdiscovery.com/blog/${post.slug}`
                    }
                ]
            },
            {
                "@type": "BlogPosting",
                "headline": post.title,
                "description": post.excerpt,
                "author": {
                    "@type": "Organization",
                    "name": post.author
                },
                "datePublished": post.date,
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://mwebsdiscovery.com/blog/${post.slug}`
                }
            }
        ]
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <SEO
                title={post.title}
                description={post.excerpt}
                keywords={post.keywords}
                url={`https://mwebsdiscovery.com/blog/${post.slug}`}
                type="article"
                structuredData={structuredData}
            />

            <Header />

            <main className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
                <Link to="/blog" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-orange-600 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                </Link>

                <article className="blog-container">
                    <header className="mb-10">
                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4 font-medium uppercase tracking-wide">
                            <span className="text-orange-600">{post.readTime}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                            {post.title}
                        </h1>
                    </header>

                    {/* Render Content */}
                    <div
                        className="blog-content prose prose-lg prose-slate max-w-none text-slate-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    <div className="mt-16 pt-10 border-t border-slate-200">
                         <div className="bg-orange-50 rounded-2xl p-8 md:p-10 text-center shadow-inner border border-orange-100">
                            <h3 className="text-2xl font-bold text-slate-900 mb-3">Ready to find creators faster?</h3>
                            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto">Stop searching manually. Get instant access to millions of YouTube channels and automate your outreach.</p>
                            <Link to="/login" className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-600 px-8 text-base font-bold text-white shadow-lg hover:bg-orange-700 transition-colors transform hover:-translate-y-1">
                                Try Mwebs Discovery for Free
                            </Link>
                         </div>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
