import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Dictionary = () => {
    const isDesktop = useIsDesktop(768);
    const [terms, setTerms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Use hardcoded mock data instead of failing API
        const mockTerms = [
            {
                id: 1,
                term: 'Agile Methodology',
                bengali: 'এজাইল মেথডলজি',
                definition: 'সফটওয়্যার ডেভেলপমেন্টের একটি পদ্ধতি যা ধাপে ধাপে এবং দ্রুত কাজে বিশ্বাসী। এর মূল লক্ষ্য হলো দ্রুত ফিডব্যাকের মাধ্যমে ক্রমাগত উন্নতি করা।',
                category: 'প্রজেক্ট ম্যানেজমেন্ট'
            },
            {
                id: 2,
                term: 'B2B',
                bengali: 'বিজনেস টু বিজনেস',
                definition: 'যখন একটি ব্যবসা সরাসরি অন্য একটি ব্যবসার কাছে পণ্য বা সেবা বিক্রি করে। উদাহরণস্বরূপ: পাইকারি বিক্রেতারা খুচরা বিক্রেতাদের কাছে পণ্য বিক্রি করে।',
                category: 'মার্কেটিং ও সেলস'
            },
            {
                id: 3,
                term: 'Onboarding',
                bengali: 'অনবোর্ডিং',
                definition: 'নতুন কর্মীদের কোম্পানিতে যুক্ত করার প্রক্রিয়া। এতে তাদের কোম্পানির নিয়মকানুন, কাজের ধরন এবং সংস্কৃতির সাথে পরিচিত করানো হয়।',
                category: 'হিউম্যান রিসোর্স'
            },
        ];

        setTimeout(() => {
            setTerms(mockTerms);
            setLoading(false);
        }, 300);
    }, []);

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
                            <button className="bg-brand-secondary-container text-brand-on-secondary-container rounded-full px-6 py-3 font-black text-sm hover:scale-105 transition-transform shadow-sm">সবগুলো</button>
                            <button className="bg-white text-zinc-800 rounded-full px-6 py-3 font-black text-sm border border-zinc-100 hover:bg-zinc-100 transition-colors shadow-sm">ব্যবসায়িক</button>
                            <button className="bg-white text-zinc-800 rounded-full px-6 py-3 font-black text-sm border border-zinc-100 hover:bg-zinc-100 transition-colors shadow-sm">প্রযুক্তি</button>
                            <button className="bg-white text-zinc-800 rounded-full px-6 py-3 font-black text-sm border border-zinc-100 hover:bg-zinc-100 transition-colors shadow-sm">ফ্রিল্যান্সিং</button>
                            <button className="bg-white text-zinc-800 rounded-full px-6 py-3 font-black text-sm border border-zinc-100 hover:bg-zinc-100 transition-colors shadow-sm">ডিজাইন</button>
                        </div>
                    </section>

                    {/* Dictionary List */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {loading ? (
                            <p className="text-zinc-500">লোড হচ্ছে...</p>
                        ) : (
                            terms.map((item, idx) => (
                                <article 
                                    key={item.id} 
                                    className="bg-white rounded-lg p-6 relative overflow-hidden group hover:-translate-y-1 transition-all shadow-sm border border-zinc-100"
                                >
                                    <div className={`absolute top-0 right-0 w-16 h-16 ${idx % 2 === 0 ? "bg-brand-secondary-container" : "bg-brand-primary-container opacity-50"} rounded-bl-full -mt-8 -mr-8 group-hover:scale-150 transition-transform duration-500 z-0`} />
                                    <div className="relative z-10 flex flex-col h-full gap-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-2xl font-black text-zinc-900 mb-1 font-heading">{item.term}</h3>
                                                <p className="text-[#C6FF00] font-black text-lg">{item.bengali}</p>
                                            </div>
                                            <button className="text-zinc-400 hover:text-[#C6FF00] transition-colors">
                                                <span className="material-symbols-outlined">bookmark_add</span>
                                            </button>
                                        </div>
                                        <p className="text-zinc-500 text-base leading-relaxed font-medium mt-auto">
                                            {item.definition}
                                        </p>
                                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100">
                                            <span className="px-3 py-1 bg-zinc-50 text-zinc-500 text-xs font-black uppercase tracking-wider rounded-full">
                                                {item.category}
                                            </span>
                                        </div>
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
