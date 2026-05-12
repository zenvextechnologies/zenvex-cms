import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Dictionary = () => {
    const isDesktop = useIsDesktop(768);
    const [terms, setTerms] = useState([]);
    const [loading, setLoading] = useState(true);

    const [activeCategory, setActiveCategory] = useState('সবগুলো');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        axios.get('/api/dictionary')
            .then(res => {
                setTerms(res.data.terms);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load dictionary data", err);
                setLoading(false);
            });
    }, []);

    const categories = ['সবগুলো', ...new Set(terms.map(t => t.category).filter(Boolean))];
    const filteredTerms = terms.filter(t => {
        const matchesCategory = activeCategory === 'সবগুলো' || t.category === activeCategory;
        const matchesSearch = t.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (t.explanation && t.explanation.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <Layout>
            <div className="flex flex-col min-h-screen w-full">
                {/* Custom TopAppBar */}
                <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-2xl shadow-[0_10px_30px_-15px_rgba(198,255,0,0.3)] bg-gradient-to-b from-[rgba(224,207,252,0.2)] to-transparent border-b border-zinc-100">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => window.history.back()}
                            className="text-[#C6FF00] hover:scale-105 active:scale-95 transition-transform"
                        >
                            <span className="material-symbols-outlined text-3xl">arrow_back</span>
                        </button>
                        <h1 className="text-2xl font-black tracking-tight text-[#C6FF00] uppercase font-heading">
                            ব্যবহারিক অভিধান
                        </h1>
                    </div>
                </header>

                <main className="flex-1 pt-24 pb-8 px-4 space-y-12">
                    {/* Hero/Search Section */}
                    <section className="relative">
                        <div className="absolute inset-[-1rem] bg-brand-primary-container opacity-20 blur-3xl rounded-[4rem] z-0" />
                        <div className="relative z-10 bg-zinc-100 rounded-xl p-8 flex flex-col gap-6 shadow-2xl overflow-hidden group">
                            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#C6FF00] rounded-full blur-3xl opacity-40 group-hover:scale-125 transition-transform duration-1000" />
                            <h2 className="text-4xl font-black text-zinc-900 z-10 relative leading-tight font-heading">
                                শব্দের অর্থ খুঁজুন<br/><span className="text-[#C6FF00]">দ্রুত ও সহজে</span>
                            </h2>
                            <div className="relative z-10 w-full max-w-xl flex items-center group">
                                <span className="material-symbols-outlined absolute left-6 text-zinc-400 z-20">search</span>
                                <input 
                                    type="text"
                                    className="w-full pl-16 pr-24 py-5 rounded-full bg-white border-none focus:ring-2 focus:ring-[#C6FF00] outline-none shadow-lg text-lg font-bold placeholder-zinc-300 transition-all"
                                    placeholder="টার্ম খুঁজুন..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <button className="absolute right-2 bg-[#C6FF00] text-black px-6 py-3 rounded-full font-black hover:scale-105 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
                                    খুঁজুন
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Featured Categories */}
                    <section className="space-y-4">
                        <h3 className="text-xl font-black text-zinc-900 font-heading">ক্যাটাগরি</h3>
                        <div className="flex flex-wrap gap-3">
                            {categories.map((cat, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`rounded-full px-6 py-3 font-black text-sm transition-transform shadow-sm ${
                                        activeCategory === cat 
                                        ? 'bg-brand-secondary-container text-brand-on-secondary-container hover:scale-105' 
                                        : 'bg-white text-zinc-800 border border-zinc-100 hover:bg-zinc-100'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Dictionary List */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {loading ? (
                            <div className="col-span-full flex items-center justify-center py-10">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#C6FF00]"></div>
                            </div>
                        ) : (
                            filteredTerms.map((item, idx) => (
                                <article 
                                    key={item.id} 
                                    className="bg-white rounded-lg p-6 relative overflow-hidden group hover:-translate-y-1 transition-all shadow-sm border border-zinc-100 flex flex-col h-full"
                                >
                                    <div className={`absolute top-0 right-0 w-16 h-16 ${idx % 2 === 0 ? "bg-brand-secondary-container" : "bg-brand-primary-container opacity-50"} rounded-bl-full -mt-8 -mr-8 group-hover:scale-150 transition-transform duration-500 z-0`} />
                                    <div className="relative z-10 flex flex-col h-full gap-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-2xl font-black text-zinc-900 mb-1 font-heading">{item.word}</h3>
                                                <p className="text-[#C6FF00] font-black text-lg">{item.meaning}</p>
                                            </div>
                                            <button className="text-zinc-400 hover:text-[#C6FF00] transition-colors">
                                                <span className="material-symbols-outlined">bookmark_add</span>
                                            </button>
                                        </div>
                                        <p 
                                            className="text-zinc-500 text-base leading-relaxed font-medium mt-auto"
                                            dangerouslySetInnerHTML={{ __html: item.explanation }}
                                        />
                                        {item.category && (
                                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100">
                                                <span className="px-3 py-1 bg-zinc-50 text-zinc-500 text-xs font-black uppercase tracking-wider rounded-full">
                                                    {item.category}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </article>
                            ))
                        )}
                    </section>

                </main>
            </div>
        </Layout>
    );
};

export default Dictionary;
