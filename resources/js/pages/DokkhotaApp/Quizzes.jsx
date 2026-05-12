import React, { useState, useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Quizzes = () => {
    const { subscriber } = usePage().props;
    const isDesktop = useIsDesktop(768);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/quizzes/categories')
            .then(res => {
                setCategories(res.data.categories || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load quizzes categories", err);
                // Fallback dummy data
                setCategories(['সিভি (CV), রেজ্যুমে এবং ইন্টারভিউ প্রস্তুতি']);
                setLoading(false);
            });
    }, []);

    const dailyQuiz = {
        id: 'daily',
        title: 'প্রতিদিনের মিক্স চ্যালেঞ্জ',
        description: 'বিভিন্ন বিষয় থেকে ১৫টি র‍্যান্ডম প্রশ্ন।',
    };

    return (
        <Layout>
            <div className="pb-8 space-y-8">
                {/* Hero / Stats Section */}
                <section className="mt-2 relative overflow-hidden rounded-xl bg-brand-secondary-container p-6 shadow-[0_10px_40px_-10px_rgba(44,47,48,0.1)]">
                    <div className="absolute top-0 right-0 w-48 h-48 opacity-20 transform translate-x-12 -translate-y-12">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuGaDSaeVoxHnmBT2qFoh-OZ9YDztMx5bKRxLpFbMnH08x8mfN6AaFuxiufqHEXVQ-k8RHcJOuuPippUwhaQNpTi5rSivHIezbNghspQKjnQZoqfy74erQwkvmph7BFPJPIMKy0ABOtLD9l4hHhXlj4jNOYueZR23V06SeDP0LobvnZa9dCVTB5fY2olJAc73oX-5TwcbYX22zhRNutINcPb9nuurWC6Mwj5o5PQcjniuPEHbHV4tVUTXXeszHxMCVKE6nqNeB" 
                            className="w-full h-full object-cover mix-blend-overlay"
                            alt="Overlay"
                        />
                    </div>
                    <h2 className="text-3xl font-bold text-brand-on-secondary-container mb-6 relative z-10 font-heading">
                        কুইজ মাস্টারি
                    </h2>
                    <div className="grid grid-cols-3 gap-4 relative z-10">
                        <div className="bg-[rgba(245,246,247,0.5)] backdrop-blur-[12px] rounded-lg p-4 flex flex-col items-center justify-center text-center">
                            <span className="material-symbols-outlined fill-icon text-4xl text-brand-primary mb-2">star</span>
                            <span className="text-2xl font-bold text-brand-on-secondary-container font-heading">{subscriber?.xp || 0}</span>
                            <span className="text-sm font-medium text-[rgba(79,67,104,0.8)] uppercase tracking-wider">এক্সপি</span>
                        </div>
                        <div className="bg-[rgba(245,246,247,0.5)] backdrop-blur-[12px] rounded-lg p-4 flex flex-col items-center justify-center text-center">
                            <span className="material-symbols-outlined fill-icon text-4xl text-brand-secondary mb-2">military_tech</span>
                            <span className="text-2xl font-bold text-brand-on-secondary-container font-heading">{subscriber?.badges_count || 0}</span>
                            <span className="text-sm font-medium text-[rgba(79,67,104,0.8)] uppercase tracking-wider">ব্যাজ</span>
                        </div>
                        <div className="bg-[rgba(245,246,247,0.5)] backdrop-blur-[12px] rounded-lg p-4 flex flex-col items-center justify-center text-center">
                            <span className="material-symbols-outlined fill-icon text-4xl text-brand-error-container mb-2">local_fire_department</span>
                            <span className="text-2xl font-bold text-brand-on-secondary-container font-heading">{subscriber?.streak || 0}</span>
                            <span className="text-sm font-medium text-[rgba(79,67,104,0.8)] uppercase tracking-wider">স্ট্রিক</span>
                        </div>
                    </div>
                </section>

                {/* Daily Challenge Card */}
                {loading ? (
                    <p className="text-brand-on-surface-variant">লোড হচ্ছে...</p>
                ) : dailyQuiz && (
                    <section className="bg-brand-surface-container-highest rounded-xl p-6 relative overflow-hidden shadow-[0_10px_40px_-10px_rgba(44,47,48,0.1)]">
                        <div className="absolute -top-6 -right-4 w-32 h-32 flex items-center justify-center z-0">
                            <div className="absolute inset-0 bg-brand-primary-container opacity-60 rounded-full blur-[16px]" />
                            <img 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRK6nR3p7lKIyrMzqoBsK45cZz1DPFyW5UCAqYpWARjrJYWvXqy3Y7J_GVxDv5q95yhc0B-q2ux3VunPAiGd8GwhUOP6XXE5nJIbVnSwTDL97HDdkgfb70VrAoTTCGSklzHdJgtzW1lw1xuRi5DNMtYXJH55zLgukj1XmvNOSsSQC_R58GAqA_6kiAuYBXAVrYM773heY2ZqQ__enIvndLavbM-yBoHYZcQ-RgEmVcLXucg_xLk33U_SgDzW_JRdgjqSe4fRyC" 
                                className="w-16 h-16 rounded-full object-cover mix-blend-multiply drop-shadow-[4px_4px_0px_rgba(44,47,48,1)] relative z-10"
                                alt="Daily"
                            />
                        </div>
                        <div className="relative z-10 max-w-[80%]">
                            <div className="inline-flex items-center gap-2 bg-brand-primary-container text-brand-on-primary-fixed px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                                <span className="material-symbols-outlined text-[16px]">bolt</span>
                                প্রতিদিনের চ্যালেঞ্জ
                            </div>
                            <h3 className="text-2xl font-bold text-brand-on-surface mb-2 font-heading">{dailyQuiz.title}</h3>
                            <p className="text-brand-on-surface-variant text-sm mb-6">{dailyQuiz.description}</p>
                            <button 
                                onClick={() => router.visit(`/quiz/${dailyQuiz.id}`)}
                                className="bg-brand-primary text-brand-on-primary font-bold py-6 px-6 rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
                            >
                                চ্যালেঞ্জ শুরু করুন
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                    </section>
                )}

                {/* Categories List */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-brand-on-surface border-b-2 border-brand-primary-container pb-2 inline-block font-heading">
                        বিভাগসমূহ
                    </h2>
                    {loading ? null : categories.map((cat, idx) => (
                        <div 
                            key={idx}
                            onClick={() => router.visit(`/quiz/${encodeURIComponent(cat)}`)}
                            className="bg-brand-surface-container-low rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-brand-surface-container transition-colors group border border-brand-surface-container-high hover:border-brand-primary-container/30 shadow-sm"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined fill-icon">category</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-brand-on-surface font-heading">{cat}</h3>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-brand-on-surface-variant group-hover:text-brand-primary transition-colors">
                                chevron_right
                            </span>
                        </div>
                    ))}
                </section>
            </div>
        </Layout>
    );
};

export default Quizzes;
