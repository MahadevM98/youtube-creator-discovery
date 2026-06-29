import { useParams, Link, Navigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import DOMPurify from 'dompurify';

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const post = blogPosts.find(p => p.slug === slug);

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
                    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://mwebs.io" },
                    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://mwebs.io/blog" },
                    { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://mwebs.io/blog/${post.slug}` }
                ]
            },
            {
                "@type": "BlogPosting",
                "headline": post.title,
                "description": post.excerpt,
                "author": { "@type": "Organization", "name": post.author },
                "datePublished": post.date,
                "mainEntityOfPage": { "@type": "WebPage", "@id": `https://mwebs.io/blog/${post.slug}` }
            }
        ]
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <SEO
                title={post.title}
                description={post.excerpt}
                keywords={post.keywords}
                url={`https://mwebs.io/blog/${post.slug}`}
                type="article"
                structuredData={structuredData}
            />

            <Header />

            <main className="container mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                <Link to="/blog" className="inline-flex items-center text-sm text-slate-400 hover:text-orange-500 mb-8 transition-colors">
                    <ArrowLeft className="mr-1.5 h-4 w-4" />
                    Back to blog
                </Link>

                <article>
                    <header className="mb-8">
                        <div className="flex items-center gap-3 text-sm text-slate-400 mb-3">
                            <span className="text-orange-500 font-medium">{post.readTime}</span>
                            <span>·</span>
                            <span>{post.date}</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                            {post.title}
                        </h1>
                    </header>

                    <div
                        className="blog-content prose prose-slate max-w-none text-slate-700 leading-relaxed"
                        // Security: Sanitize HTML content to prevent XSS vulnerabilities from unverified blog data.
                        // Configure to allow iframes for embedded YouTube videos.
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(post.content, {
                                ADD_TAGS: ['iframe'],
                                ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling']
                            })
                        }}
                    />

                    <div className="mt-14 pt-8 border-t border-slate-200">
                        <div className="bg-slate-50 rounded-xl p-6 md:p-8 text-center border border-slate-200">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to find creators faster?</h3>
                            <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
                                Stop searching manually. Get instant access to millions of YouTube channels.
                            </p>
                            <Link to="/login" className="inline-flex h-10 items-center justify-center rounded-lg bg-orange-500 px-6 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors">
                                Try Mwebs Discovery
                            </Link>
                        </div>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
