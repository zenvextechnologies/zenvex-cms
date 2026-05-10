import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Tools = () => {
    const isDesktop = useIsDesktop(768);
    const [tools, setTools] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/tools')
            .then(res => {
                setTools(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load tools", err);
                // Fallback dummy data for visual restoration
                setTools([
                    { id: 2, title: 'সিভি মেকার', description: 'প্রফেশনাল সিভি তৈরি করুন মাত্র কয়েক মিনিটে। আমাদের স্মার্ট টেমপ্লেট দিয়ে আপনার ক্যারিয়ারের শুরুটা হোক দারুণ।', icon: 'mail', is_featured: true },
                    { id: 3, title: 'ইন্টারভিউ গাইড', description: 'সফল হওয়ার প্রস্তুতি।', icon: 'how_to_reg', is_featured: false },
                    { id: 1, title: 'ডিকশনারি', description: 'কঠিন শব্দের অর্থ।', icon: 'book', is_featured: false },
                    { id: 4, title: 'ইমেল টেমপ্লেট', description: 'প্রফেশনাল যোগাযোগের জন্য রেডিমেড ইমেল স্যাম্পল।', icon: 'mail', is_featured: false },
                ]);
                setLoading(false);
            });
    }, []);

    const featuredTool = tools.find(t => t.is_featured);
    const otherTools = tools.filter(t => !t.is_featured);

    return (
        <Layout>
            <div className="pb-8 space-y-8">
                {/* Hero Section: Featured Tool */}
                {loading ? (
                    <p className="text-brand-on-surface-variant">লোড হচ্ছে...</p>
                ) : featuredTool && (
                    <section className="relative bg-brand-surface-container-low rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
                        <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-primary rounded-full blur-3xl opacity-30 mix-blend-multiply" />
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-secondary-container rounded-full blur-3xl opacity-40 mix-blend-multiply" />
                        
                        <div className="p-8 relative z-10 flex flex-col md:flex-row items-center gap-8">
                            <div className="flex-1 space-y-4">
                                <div className="inline-block bg-brand-primary text-brand-on-primary-fixed px-3 py-1 rounded-full text-sm font-bold uppercase tracking-widest font-heading shadow-sm">
                                    Featured
                                </div>
                                <h2 className="font-heading text-4xl md:text-5xl font-black text-brand-on-surface leading-tight">
                                    {featuredTool.title}
                                </h2>
                                <p className="text-brand-on-surface-variant text-lg max-w-md">
                                    {featuredTool.description}
                                </p>
                                <button 
                                    className="mt-4 bg-brand-primary text-brand-on-primary-fixed font-bold font-heading text-lg py-4 px-8 rounded-full shadow-[0_10px_20px_rgba(198,255,0,0.3)] hover:scale-105 transition-transform flex items-center gap-2"
                                    onClick={() => router.visit('/email-templates')}
                                >
                                    শুরু করুন <span className="material-symbols-outlined fill-icon">arrow_forward</span>
                                </button>
                            </div>
                            
                            <div className="w-full md:w-1/2 flex justify-center">
                                <div className="relative w-64 h-64 md:w-80 md:h-80">
                                    <img 
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXt19TaaS8LfrM5-TtgBkewIlOU-uZ-aKBXo9OS3UVPNyHH-6L0Z2-y1jE73So4qL2DZRUcv5WkRcC9-JjBLFYgh4vM77YCaOdrDRLlV46j9h1zO_fIZ-x0t0KqHJQ2yzYrHUF1TByr2vTmALb0Yzf4ihLAm10W8ca_V2nLo0uYlym1UauEM0anMo9CRqnne8nQWgGQVV_9zFAxGqLKKef4hXkhsdxv4UlMt9Qip3KPOnWSe14IzoL8TTEA_NTk2w_gDUABE-2" 
                                        className="w-full h-full object-cover rounded-xl shadow-[20px_20px_0px_var(--dokkhota-primary)] -rotate-3 hover:rotate-0 transition-transform duration-300 border-4 border-brand-surface"
                                        alt="Featured Tool"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Tool Categories */}
                <section className="space-y-6">
                    <h3 className="font-heading text-2xl font-bold text-brand-on-surface border-l-4 border-brand-primary pl-4">
                        আরও সরঞ্জাম
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {loading ? (
                            <p className="text-brand-on-surface-variant">লোড হচ্ছে...</p>
                        ) : (
                            otherTools.map((tool, idx) => {
                                let linkTarget = '/dictionary';
                                if (tool.title === 'ইন্টারভিউ গাইড') linkTarget = '/interview-guide';
                                if (tool.title === 'ইমেল টেমপ্লেট') linkTarget = '/email-templates';
                                return (
                                    <div 
                                        key={tool.id} 
                                        onClick={() => router.visit(linkTarget)}
                                        className="group block bg-brand-surface-container-highest rounded-lg p-6 relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                                    >
                                        <div className={`absolute top-0 right-0 w-32 h-32 ${idx % 2 === 0 ? "bg-brand-secondary-container" : "bg-brand-primary-container"} rounded-bl-full opacity-20 group-hover:scale-110 transition-transform duration-200`} />
                                        <div className="w-14 h-14 bg-brand-surface rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-brand-primary transition-colors duration-200 relative z-10">
                                            <span className="material-symbols-outlined text-3xl text-brand-on-surface group-hover:text-brand-on-primary-fixed">{tool.icon}</span>
                                        </div>
                                        <h4 className="font-heading text-xl font-bold text-brand-on-surface mb-2 relative z-10">{tool.title}</h4>
                                        <p className="text-brand-on-surface-variant relative z-10">{tool.description}</p>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Tools;
