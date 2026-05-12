import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from './Layout';

export default function Profile() {
    // Note: We access auth/subscriber from Inertia page props.
    // If they are not passed to this page specifically, we can access them globally if shared.
    const { auth, subscriber } = usePage().props;
    
    // We assume the subscriber details might be in `subscriber` or we use a fallback
    const effectiveSubscriber = subscriber || {};
    
    const logoutForm = useForm({});

    const handleLogout = (e) => {
        e.preventDefault();
        if (window.confirm('আপনি কি লগ আউট করতে চান?')) {
            logoutForm.post('/logout');
        }
    };

    // Use current date for "শিক্ষা শুরু" if no created_at is available
    const joinDate = effectiveSubscriber?.created_at 
        ? new Date(effectiveSubscriber.created_at) 
        : new Date();
        
    const formattedJoinDate = joinDate.toLocaleDateString('bn-BD', { month: 'long', year: 'numeric' });
    
    const toBn = (num) => {
        const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return String(num).replace(/[0-9]/g, (w) => bnDigits[w]);
    };
    
    // Default avatar if none
    const currentAvatarUrl = effectiveSubscriber?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuCt_38UGu1z4Z2tDpI-UMqNWYaWXeHi1IkfR2GeZrPPtK9T7E8LslhKTjyH5NGlZl9uKN35-6eKGRHRzRemSG2GED877zBcwnHopG0h0cazGkcVd_zH5FLnXX8hb5Sqo378CXx_E50DrVS_Sry-8Yh2mpNgOkmWqmhsddD04gKJxkxte3ZALdoDs2gJQAFiqiUAVxhy0Y1QJbLnGSo2ClI0GFmfxRfY5C4Z-I6BZnNtG9h6BmscOp7_5gHGrUMQzVTtBqSv-oXw";

    return (
        <Layout>
            <Head title="প্রোফাইল" />

            {/* User Hero Section (Cutout/Collage Style) */}
            <section className="relative mt-8">
                {/* Organic Blob Background */}
                <div className="absolute inset-0 bg-brand-primary rounded-xl -rotate-3 opacity-20 translate-y-2 translate-x-1" />
                <div className="absolute inset-0 bg-brand-secondary-container rounded-[3rem] rotate-2 -translate-y-4 shadow-xl" />
                <div className="relative bg-brand-surface-container-highest rounded-[3rem] p-8 flex flex-col items-center text-center shadow-[8px_8px_0px_0px_rgba(44,47,48,1)] overflow-visible">
                    {/* Cutout Avatar */}
                    <div className="relative w-32 h-32 mb-4 -mt-16 z-10">
                        <div className="absolute inset-0 bg-brand-primary-container rounded-full translate-x-2 translate-y-2 mix-blend-multiply" />
                        <img 
                            src={currentAvatarUrl} 
                            alt="Profile" 
                            className="w-32 h-32 rounded-full object-cover border-4 border-brand-surface shadow-[4px_4px_0px_0px_rgba(44,47,48,1)] relative z-10" 
                        />
                        {/* Badge Overlay */}
                        <div className="absolute bottom-0 right-0 bg-brand-primary text-brand-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-brand-surface z-20">
                            <span className="material-symbols-outlined text-sm fill-icon">verified</span>
                        </div>
                    </div>
                    <h2 className="font-heading text-3xl font-bold text-brand-on-surface tracking-tight">
                        {effectiveSubscriber?.name || 'Subscriber'}
                    </h2>
                    <p className="text-brand-on-surface-variant text-sm mt-1 font-medium bg-brand-surface/50 px-3 py-1 rounded-full backdrop-blur-sm border border-brand-outline-variant/15">
                        শিক্ষা শুরু: {formattedJoinDate}
                    </p>
                </div>
            </section>

            {/* Stats Row */}
            <section className="grid grid-cols-3 gap-3 mt-8">
                {/* Stat 1 */}
                <div className="bg-brand-surface-container-low rounded-xl p-4 flex flex-col items-center text-center border border-brand-outline-variant/15 hover:-translate-y-1 transition-transform">
                    <div className="bg-brand-secondary-container text-brand-primary p-2 rounded-full mb-2">
                        <span className="material-symbols-outlined fill-icon">star</span>
                    </div>
                    <p className="font-heading font-bold text-lg text-brand-on-surface">{toBn(effectiveSubscriber?.xp || 0)}</p>
                    <p className="text-xs text-brand-on-surface-variant font-medium">এক্সপি</p>
                </div>
                {/* Stat 2 */}
                <div className="bg-brand-surface-container-low rounded-xl p-4 flex flex-col items-center text-center border border-brand-outline-variant/15 hover:-translate-y-1 transition-transform">
                    <div className="bg-brand-primary-container text-brand-primary p-2 rounded-full mb-2 shadow-[2px_2px_0px_0px_rgba(44,47,48,1)]">
                        <span className="material-symbols-outlined fill-icon">emoji_events</span>
                    </div>
                    <p className="font-heading font-bold text-lg text-brand-on-surface">{toBn(effectiveSubscriber?.badges_count || 0)}</p>
                    <p className="text-xs text-brand-on-surface-variant font-medium">ব্যাজ</p>
                </div>
                {/* Stat 3 */}
                <div className="bg-brand-surface-container-low rounded-xl p-4 flex flex-col items-center text-center border border-brand-outline-variant/15 hover:-translate-y-1 transition-transform">
                    <div className="bg-brand-error-container text-brand-on-error-container p-2 rounded-full mb-2">
                        <span className="material-symbols-outlined fill-icon">local_fire_department</span>
                    </div>
                    <p className="font-heading font-bold text-lg text-brand-on-surface">{toBn(effectiveSubscriber?.streak || 0)}</p>
                    <p className="text-xs text-brand-on-surface-variant font-medium">স্ট্রিক</p>
                </div>
            </section>

            {/* Profile Menu List */}
            {/* <section className="bg-brand-surface-container-low rounded-[2rem] p-2 space-y-1 border border-brand-outline-variant/15 mt-8">
                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-brand-surface-container-highest transition-colors group">
                    <div className="flex items-center space-x-4">
                        <div className="bg-brand-secondary-container text-brand-on-secondary-container p-2 rounded-full group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">workspace_premium</span>
                        </div>
                        <span className="font-bold text-brand-on-surface text-base">আমার সার্টিফিকেট</span>
                    </div>
                    <span className="material-symbols-outlined text-brand-outline">chevron_right</span>
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-brand-surface-container-highest transition-colors group">
                    <div className="flex items-center space-x-4">
                        <div className="bg-brand-primary-container text-brand-on-primary-container p-2 rounded-full group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">track_changes</span>
                        </div>
                        <span className="font-bold text-brand-on-surface text-base">শেখার লক্ষ্য</span>
                    </div>
                    <span className="material-symbols-outlined text-brand-outline">chevron_right</span>
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-brand-surface-container-highest transition-colors group">
                    <div className="flex items-center space-x-4">
                        <div className="bg-brand-surface text-brand-on-surface p-2 rounded-full group-hover:scale-110 transition-transform shadow-sm">
                            <span className="material-symbols-outlined">settings</span>
                        </div>
                        <span className="font-bold text-brand-on-surface text-base">একাউন্ট সেটিংস</span>
                    </div>
                    <span className="material-symbols-outlined text-brand-outline">chevron_right</span>
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-brand-surface-container-highest transition-colors group">
                    <div className="flex items-center space-x-4">
                        <div className="bg-brand-surface-variant text-brand-on-surface-variant p-2 rounded-full group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">support_agent</span>
                        </div>
                        <span className="font-bold text-brand-on-surface text-base">সাহায্য ও সাপোর্ট</span>
                    </div>
                    <span className="material-symbols-outlined text-brand-outline">chevron_right</span>
                </button>
            </section> */}

            {/* Logout Button */}
            <section className="pt-4">
                <button 
                    onClick={handleLogout}
                    disabled={logoutForm.processing}
                    className="w-full bg-brand-surface-container-low text-brand-error hover:bg-brand-error-container hover:text-brand-on-error-container font-heading font-bold text-lg py-4 rounded-[3rem] transition-colors flex items-center justify-center space-x-2 border border-brand-error/20 border-dashed"
                >
                    <span className="material-symbols-outlined">logout</span>
                    <span>{logoutForm.processing ? 'লগ আউট হচ্ছে...' : 'লগ আউট'}</span>
                </button>
            </section>
        </Layout>
    );
}
