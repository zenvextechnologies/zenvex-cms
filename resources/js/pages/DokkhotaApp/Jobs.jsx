import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Jobs = () => {
    const isDesktop = useIsDesktop(768);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/jobs')
            .then(res => res.json())
            .then(data => {
                if (data.jobs) {
                    setJobs(data.jobs);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching jobs:", err);
                setLoading(false);
            });
    }, []);

    return (
        <Layout>
            <div className="pb-8 space-y-8">
                {/* Welcome Section with Organic Shape */}
                <div className="relative overflow-hidden bg-brand-primary-container rounded-xl p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <div className="relative z-10">
                        <h2 className="font-heading font-black text-4xl text-black leading-none mb-4">
                            নতুন সুযোগ <br/>খুঁজছেন?
                        </h2>
                        <p className="text-brand-on-primary-container font-semibold max-w-[200px]">
                            আপনার পছন্দের ক্যাটাগরিতে সেরা চাকরির আপডেট পান প্রতিদিন।
                        </p>
                    </div>
                    <div className="absolute -right-10 -bottom-10 w-48 h-48 opacity-20">
                        <span className="material-symbols-outlined fill-icon text-[12rem]">work</span>
                    </div>
                </div>

                {/* Feed List */}
                <div className="space-y-12">
                    {loading ? (
                        <p className="text-brand-on-surface-variant">লোড হচ্ছে...</p>
                    ) : jobs.length > 0 ? (
                        jobs.map((job) => (
                            <article 
                                key={job.id}
                                className="group relative bg-brand-surface-container-lowest rounded-xl border-4 border-black transition-all duration-200"
                            >
                                {job.is_hot && (
                                    <div className="absolute -top-4 -left-4 bg-brand-secondary-container text-brand-on-secondary-container px-4 py-1 font-bold rounded-lg border-2 border-black z-20 -rotate-2">
                                        HOT VACANCY
                                    </div>
                                )}
                                <div className="p-6 pt-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-black font-heading font-black text-2xl uppercase mb-1">
                                                {job.company}
                                            </h3>
                                            <p className="text-brand-primary-dim font-heading font-bold text-lg">
                                                {job.title}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        <span className="bg-brand-surface-container text-brand-on-surface-variant px-3 py-1 rounded-full text-xs font-bold border border-black/20">
                                            {job.type}
                                        </span>
                                        <span className="bg-brand-surface-container text-brand-on-surface-variant px-3 py-1 rounded-full text-xs font-bold border border-black/20">
                                            {job.location}
                                        </span>
                                        <span className="bg-brand-surface-container text-brand-on-surface-variant px-3 py-1 rounded-full text-xs font-bold border border-black/20">
                                            {job.salary}
                                        </span>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {job.tags && job.tags.map((tag, idx) => (
                                            <span key={idx} className="bg-brand-primary-container text-black px-2 py-0.5 rounded-md text-xs font-bold">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 items-center">
                                        <a 
                                            href={job?.link || null} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className={`flex-1 text-center bg-brand-primary-fixed text-black font-heading font-black py-4 rounded-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 ${
                                                job?.link 
                                                ? 'hover:translate-x-1 hover:translate-y-1 hover:shadow-none' 
                                                : 'opacity-50 cursor-not-allowed pointer-events-none'
                                            }`}
                                        >
                                            আবেদন করুন
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <p className="text-brand-on-surface-variant">কোনো চাকরি পাওয়া যায়নি।</p>
                    )}
                </div>
            </div>

            {/* Floating Action Button */}
            <button className="fixed bottom-28 right-6 w-16 h-16 bg-[#C6FF00] text-black rounded-2xl flex items-center justify-center border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] z-40 active:translate-y-1 active:shadow-none transition-all duration-200">
                <span className="material-symbols-outlined text-3xl font-bold">notifications_active</span>
            </button>
        </Layout>
    );
};

export default Jobs;
