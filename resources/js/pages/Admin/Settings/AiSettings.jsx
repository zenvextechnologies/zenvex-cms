import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminShell from '../../../layouts/AdminShell';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Bot, Save } from 'lucide-react';

export default function AiSettings({ ai }) {
    const { data, setData, post, processing, errors } = useForm({
        api_url: ai.api_url || '',
        api_key: ai.api_key || '',
        model_name: ai.model_name || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('settings.ai.save'));
    };

    return (
        <AdminShell title="AI Settings">
            <Head title="AI Settings" />

            <div className="mx-auto max-w-2xl space-y-6">
                <div className="rounded-3xl shadow-sm overflow-hidden border-none ring-1 ring-[hsl(var(--border))] bg-[hsl(var(--card))]">
                    <div className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--primary)/0.8)] text-[hsl(var(--primary-foreground))] p-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 rounded-2xl">
                                <Bot className="size-8" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold uppercase tracking-tight">AI Configuration</h3>
                                <p className="text-white/80 uppercase text-[10px] font-black tracking-widest mt-1">Configure KrishiShathi AI Engine</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="api_url" className="text-xs font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))] ml-1 block">API URL</label>
                                <Input
                                    id="api_url"
                                    type="text"
                                    value={data.api_url}
                                    onChange={(e) => setData('api_url', e.target.value)}
                                    className={`h-12 rounded-2xl px-6 ${errors.api_url ? 'border-red-500' : 'border-[hsl(var(--border))]'}`}
                                    placeholder="https://api.longcat.chat/openai/v1/chat/completions"
                                />
                                {errors.api_url && <p className="text-sm text-red-500 mt-1">{errors.api_url}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="api_key" className="text-xs font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))] ml-1 block">API Key</label>
                                <Input
                                    id="api_key"
                                    type="password"
                                    value={data.api_key}
                                    onChange={(e) => setData('api_key', e.target.value)}
                                    className={`h-12 rounded-2xl px-6 ${errors.api_key ? 'border-red-500' : 'border-[hsl(var(--border))]'}`}
                                    placeholder="Enter your API key"
                                />
                                {errors.api_key && <p className="text-sm text-red-500 mt-1">{errors.api_key}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="model_name" className="text-xs font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))] ml-1 block">Model Name</label>
                                <Input
                                    id="model_name"
                                    type="text"
                                    value={data.model_name}
                                    onChange={(e) => setData('model_name', e.target.value)}
                                    className={`h-12 rounded-2xl px-6 ${errors.model_name ? 'border-red-500' : 'border-[hsl(var(--border))]'}`}
                                    placeholder="e.g. LongCat-Flash-Chat"
                                />
                                {errors.model_name && <p className="text-sm text-red-500 mt-1">{errors.model_name}</p>}
                            </div>

                            <div className="pt-4">
                                <Button 
                                    type="submit" 
                                    disabled={processing}
                                    className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-base gap-3 shadow-sm hover:scale-[1.01] transition-all"
                                >
                                    <Save className="size-5" />
                                    Save Settings
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AdminShell>
    );
}
