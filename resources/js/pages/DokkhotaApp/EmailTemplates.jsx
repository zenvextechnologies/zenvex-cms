import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const EmailTemplates = () => {
    const isDesktop = useIsDesktop(768);
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('সব');

    useEffect(() => {
        axios.get('/api/email-templates')
            .then(res => {
                // Parse categories from title (e.g. "1. Job Search: Title")
                const fetchedTemplates = res.data.templates.map(t => {
                    let cat = 'General';
                    const parts = t.title.split(':');
                    if (parts.length > 1) {
                        const preColon = parts[0].split('.');
                        if (preColon.length > 1) {
                            cat = preColon[1].trim();
                        } else {
                            cat = preColon[0].trim();
                        }
                    }
                    return { ...t, category: cat };
                });
                setTemplates(fetchedTemplates);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load email templates", err);
                setLoading(false);
            });
    }, []);

    const categories = ['সব', ...new Set(templates.map(t => t.category))];
    const filteredTemplates = activeCategory === 'সব' ? templates : templates.filter(t => t.category === activeCategory);

    const handleCopy = (content) => {
        navigator.clipboard.writeText(content);
        alert("কপি হয়েছে!");
    };

    return (
        <Layout>
            <div className="flex flex-col min-h-screen w-full">
                {/* Custom TopAppBar */}
                <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-3xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[rgba(237,233,254,0.5)] to-transparent border-b border-zinc-100">
                    <button 
                        onClick={() => window.history.back()}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-[#C6FF00] hover:bg-[#C6FF00]/10 active:scale-95 transition-all"
                    >
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-2xl font-black tracking-tighter text-[#C6FF00] uppercase font-heading">
                        ইমেল টেমপ্লেট
                    </h1>
                    <div className="w-10" />
                </header>

                <main className="flex-1 pt-24 pb-8 px-4 space-y-12">
                    {/* Introduction Header */}
                    <section className="relative bg-zinc-50 rounded-xl p-8 overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#C6FF00] opacity-20 rounded-full blur-3xl" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                            <div className="flex-1">
                                <h2 className="text-3xl font-black text-zinc-900 mb-4 leading-tight font-heading">
                                    পেশাদার যোগাযোগ এখন আরও সহজ
                                </h2>
                                <p className="text-lg text-zinc-500 font-medium max-w-2xl">
                                    আমাদের প্রস্তুত করা ইমেল টেমপ্লেটগুলো ব্যবহার করে আত্মবিশ্বাসের সাথে ইন্টার্নশিপের আবেদন, নেটওয়ার্কিং এবং ফলো-আপ করুন।
                                </p>
                            </div>
                            <div className="w-32 h-32 md:w-48 md:h-48 relative flex-shrink-0">
                                <img 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaP6ljoNDCrUN4HXkidrtMmu8FX8l1O24h_uB96qsdlBMel0IKr5vpMhlgZdBxpDK-StsIER0ASXOQlwhBZx-GSZ9b6tG-jwWZ3IHU5LBSjmhAUsBcJKzuBrcAKXIO1WymUzascMKdlcqi0hBNN-UFTv8UMHi6Ownv2EVHJV6Z0w9YiM6H3FYd7zKAkhSt6wHSZ5ADCS9Ma5-6xqAz1Ji9LhUsR4BITXQ-SgBPgHZ3XpvEL9wYKzFhfMsAsgCJDjddL7ndWbod" 
                                    className="w-full h-full object-cover rounded-full shadow-[0_25px_25px_rgba(0,0,0,0.15)] mix-blend-multiply border-4 border-white/50"
                                    alt="Email Intro"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Template Categories */}
                    <section className="flex overflow-x-auto pb-4 gap-3 -mx-4 px-4 scrollbar-none">
                        {categories.map((cat, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-3 rounded-full font-black text-sm uppercase tracking-wider flex-shrink-0 transition-colors ${
                                    activeCategory === cat 
                                    ? 'bg-[#C6FF00] text-black shadow-md' 
                                    : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </section>

                    {/* Template Grid */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {loading ? (
                            <div className="flex items-center justify-center w-full py-10">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#C6FF00]"></div>
                            </div>
                        ) : (
                            filteredTemplates.map((template, idx) => {
                                const fullContent = `Subject: ${template.subject}\n\n${template.body}`;
                                const displayTitle = template.title.split(':').length > 1 ? template.title.split(':')[1].trim() : template.title;
                                
                                return (
                                <article 
                                    key={template.id} 
                                    className="flex flex-col bg-white rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-shadow border border-zinc-100"
                                >
                                    <div className={`absolute top-0 right-0 w-24 h-24 ${idx % 2 === 0 ? "bg-[#C6FF00]/10" : "bg-zinc-100"} rounded-bl-full z-0`} />
                                    <div className="relative z-10 flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-xl font-black text-zinc-900 pr-4 font-heading">{displayTitle}</h3>
                                            <div className={`w-10 h-10 flex items-center justify-center rounded-full ${idx % 2 === 0 ? "bg-[#C6FF00]/10 text-[#C6FF00]" : "bg-zinc-100 text-zinc-400"}`}>
                                                <span className="material-symbols-outlined">mail</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-zinc-500 font-medium mb-6 line-clamp-3">
                                            {template.description}
                                        </p>
                                    </div>
                                    <div className="relative z-10 flex gap-3 mt-auto pt-4 border-t border-zinc-100">
                                        <button 
                                            onClick={() => handleCopy(fullContent)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-brand-secondary-container text-brand-on-secondary-container font-black text-sm py-2.5 px-4 rounded-full hover:bg-zinc-200 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-sm">content_copy</span>
                                            কপি করুন
                                        </button>
                                        <a href={`mailto:?subject=${encodeURIComponent(template.subject)}&body=${encodeURIComponent(template.body)}`}
                                            className="flex-1 flex items-center justify-center bg-gradient-to-r from-[#C6FF00] to-[#4C6400] text-black font-black text-sm py-2.5 px-4 rounded-full shadow-sm hover:shadow-md transition-all"
                                        >
                                            ব্যবহার করুন
                                        </a>
                                    </div>
                                </article>
                                );
                            })
                        )}
                    </section>
                </main>
            </div>
        </Layout>
    );
};

export default EmailTemplates;
