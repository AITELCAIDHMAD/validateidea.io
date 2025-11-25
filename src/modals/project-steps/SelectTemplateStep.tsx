import { CheckOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Spin, Tag } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { FRONT_END_URL } from '../../config/config-front-end';
import { useAuth } from '../../context/AuthContext';
import { CustomDomain, useGlobal } from '../../context/globalContext';
import { useTheme } from '../../context/ThemeContext';
import GenericModal from '../../ui-components/GenericModal';
import PreviewTemplateModal from '../PreviwTemplateModal';
import { STATIC_TEMPLATES } from './staticTemplate';

export interface Template {
    _id?: string;
    id: string;
    name: string;
    html: string;
    tags: string[];
    subdomain: string;
    visibility: 'public' | 'private';
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    favicon: string;
    formConfirmationMessage?: string;

    createdAt?: string;
    updatedAt?: string;


    isSubdomainAvailableMessage?: string;
    customDomains?: CustomDomain[];
}

const templateSchema = z.object({
    id: z.string().min(1, 'ID is required'),
    name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
    html: z.string().min(1, 'HTML is required'),
    tags: z.array(z.string()).min(1, 'Tags are required'),
    subdomain: z.string()
        .min(1, 'Subdomain is required')
        .max(63, 'Subdomain must be less than 63 characters')
        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/, 'Subdomain must contain only lowercase letters, numbers, and hyphens'),
    visibility: z.enum(['public', 'private']).default('public'),
    seoTitle: z.string().max(60, 'SEO title must be less than 60 characters').optional(),
    seoDescription: z.string().max(160, 'SEO description must be less than 160 characters').optional(),
    seoKeywords: z.string().max(200, 'SEO keywords must be less than 200 characters').optional(),
    favicon: z.string().optional(),
    formConfirmationMessage: z.string().max(1000, 'Form confirmation message must be less than 1000 characters').optional(),
    isSubdomainAvailableMessage: z.string().min(1, 'Subdomain availability message is required'),
});

export type TemplateFormData = z.infer<typeof templateSchema>;

export const isValidTemplate = (template: TemplateFormData): boolean => {
    const result = templateSchema.safeParse(template);
    if (!result.success) {
        return false;
    }
    return true;
};


interface SelectTemplateStepProps {
    onSelect: (template: Template) => void;
}

export default function SelectTemplateStep({ onSelect }: SelectTemplateStepProps) {
    const { darkMode } = useTheme();
    const templateData = useGlobal((state) => state.templateData);
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(templateData?.id || null);
    const [searchText, setSearchText] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [previewTemplate, setPreviewTemplate] = useState<Template | null>(templateData || null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    const listDomainObject = useGlobal(state => state.listDomainObject);


    const { userData } = useAuth();
    const allTags = ['Mobile App', 'SaaS', 'Agency', 'Portfolio', 'E-commerce', 'Business', 'Restaurant', 'Fitness', 'Real Estate', 'Education', 'Photography', 'Events', 'Travel', 'Modern', 'Minimalist', 'Creative', 'Professional', 'Healthcare', 'Finance', 'Technology', 'Consulting', 'Entertainment'];

    const [templates, setTemplates] = useState<Template[]>([]);
    const [displayCount, setDisplayCount] = useState(10);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const observerTarget = useRef<HTMLDivElement>(null);


    const fetchTemplates = async (id: string) => {
        const response = await fetch(`${FRONT_END_URL}/templates/${id}/finalized.html`);
        return await response.text();
    };

    useEffect(() => {
        const loadInitialTemplates = async () => {
            setIsLoading(true);
            const initialTemplates = STATIC_TEMPLATES.slice(0, 10);
            const loadedTemplates: Template[] = [];

            for (const template of initialTemplates) {
                const html = await fetchTemplates(template.id);

                loadedTemplates.push({ ...template, html });
            }

            setTemplates(loadedTemplates);
            setIsLoading(false);
            setHasMore(STATIC_TEMPLATES.length > 10);
        };

        loadInitialTemplates();
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    loadMoreTemplates();
                }
            },
            { threshold: 0.1 }
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [hasMore, isLoading, templates.length]);

    const loadMoreTemplates = async () => {
        if (isLoading || !hasMore) return;

        setIsLoading(true);
        const currentCount = templates.length;
        const nextBatch = STATIC_TEMPLATES.slice(currentCount, currentCount + 10);

        if (nextBatch.length === 0) {
            setHasMore(false);
            setIsLoading(false);
            return;
        }

        const loadedTemplates: Template[] = [];

        for (const template of nextBatch) {
            const html = await fetchTemplates(template.id);
            loadedTemplates.push({ ...template, html });
        }

        setTemplates((prev) => [...prev, ...loadedTemplates]);
        setIsLoading(false);

        if (currentCount + nextBatch.length >= STATIC_TEMPLATES.length) {
            setHasMore(false);
        }
    };




    const filteredTemplates = templates.filter((template) => {
        const matchesSearch = template.name.toLowerCase().includes(searchText.toLowerCase());
        const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => template.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    const handleTemplateSelect = (template: Template) => {
        setSelectedTemplate(template.id);

        template.formConfirmationMessage = 'Thank you for your submission! you have been added to the waitlist.';
        template.subdomain = template.subdomain + '-' + userData?.count?.toString() + '' + listDomainObject.length;
        template.isSubdomainAvailableMessage = '✓ Subdomain is available';
        onSelect(template);
    };

    const handleTagClick = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    const handlePreview = (template: Template, e: React.MouseEvent) => {
        e.stopPropagation();
        setPreviewTemplate(template);
        setIsPreviewOpen(true);
    };

    return (
        <div className="w-full h-full px-6 py-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto">
            <div className="max-w-[1400px] mx-auto">
                {/* Header Section */}
                <div className="mb-12 text-center space-y-4 animate-fade-in">
                    <div className="inline-block">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/50 dark:border-blue-500/30 mb-4">
                            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></span>
                            <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Premium Templates
                            </span>
                        </div>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 tracking-tight">
                        Choose Your Perfect Template
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Discover stunning, professionally crafted templates to bring your vision to life
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="mb-10 space-y-6">
                    {/* Search Bar */}
                    <div className="flex justify-center">
                        <div className="relative w-full max-w-2xl group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                            <Input
                                placeholder="Search for your ideal template..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                prefix={<SearchOutlined className="text-gray-400 text-lg" />}
                                className={`relative w-full h-14 text-base rounded-2xl border-2 shadow-lg backdrop-blur-sm transition-all duration-300 ${darkMode
                                    ? 'bg-gray-800/80 text-gray-100 border-gray-700 hover:border-blue-500 focus:border-purple-500'
                                    : 'bg-white/80 border-gray-200 hover:border-blue-400 focus:border-purple-400'
                                    }`}
                                size="large"
                            />
                        </div>
                    </div>

                    {/* Tags Filter */}
                    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                Filter by Category
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {allTags.map((tag) => (
                                <Tag
                                    key={tag}
                                    onClick={() => handleTagClick(tag)}
                                    className={`cursor-pointer transition-all duration-300 px-3 py-1 rounded-lg text-xs font-medium border ${selectedTags.includes(tag)
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-purple-500/30'
                                        : 'bg-white/80 text-gray-700 border-gray-200 hover:border-blue-400 hover:shadow-sm hover:scale-105 dark:bg-gray-700/80 dark:text-gray-300 dark:border-gray-600 dark:hover:border-blue-500'
                                        }`}
                                >
                                    {tag}
                                </Tag>
                            ))}
                        </div>
                        {selectedTags.length > 0 && (
                            <div className="mt-4 flex items-center gap-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {selectedTags.length} filter{selectedTags.length > 1 ? 's' : ''} active
                                </span>
                                <button
                                    onClick={() => setSelectedTags([])}
                                    className="text-sm text-blue-600 hover:text-purple-600 dark:text-blue-400 dark:hover:text-purple-400 font-medium transition-colors"
                                >
                                    Clear all
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {filteredTemplates.map((template, index) => (
                        <div
                            key={template.id}
                            className={`group rounded-xl cursor-pointer overflow-hidden transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 ${selectedTemplate === template.id
                                ? 'ring-4 ring-blue-500 shadow-2xl shadow-blue-500/40 dark:ring-blue-400 dark:shadow-blue-400/30'
                                : 'ring-1 ring-gray-200/50 hover:ring-blue-400/50 hover:shadow-2xl dark:ring-gray-700/50 dark:hover:ring-blue-500/50'
                                } bg-white dark:bg-gray-800 backdrop-blur-sm`}
                            style={{
                                animationDelay: `${index * 50}ms`,
                                animation: 'fadeInUp 0.6s ease-out forwards',
                            }}
                        >
                            <div className="relative overflow-hidden">
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 flex items-center justify-center gap-3">
                                    <Button
                                        type="primary"
                                        size="large"
                                        icon={<EyeOutlined />}
                                        onClick={(e) => handlePreview(template, e)}
                                        className="shadow-2xl bg-white/95 text-blue-600 hover:bg-white hover:text-purple-600 border-0 rounded-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300"
                                    >
                                        Preview
                                    </Button>
                                    <Button
                                        type="primary"
                                        size="large"
                                        icon={<CheckOutlined />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleTemplateSelect(template);
                                        }}
                                        className="shadow-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 rounded-xl transform hover:scale-110 transition-all duration-300"
                                    >
                                        Select
                                    </Button>
                                </div>

                                {/* Selected Badge */}
                                {selectedTemplate === template.id && (
                                    <div className="absolute top-4 left-4 z-20 animate-bounce-in">
                                        <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 backdrop-blur-sm">
                                            <CheckOutlined className="text-sm" />
                                            <span>Selected</span>
                                        </div>
                                    </div>
                                )}

                                {/* Template Preview */}
                                <div className="overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-950 relative aspect-[16/9]">
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none"></div>
                                    <img
                                        src={`${FRONT_END_URL}/templates/${template.id}/screenshot.png`}
                                        className="w-full h-full object-cover object-top"
                                        alt={template.name}
                                    />
                                </div>
                            </div>

                            {/* Template Info */}
                            <div className="p-6 space-y-4">
                                <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300 line-clamp-1">
                                    {template.name}
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {template.tags.slice(0, 3).map((tag) => (
                                        <Tag
                                            key={tag}
                                            className="text-xs px-3 py-1 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/50 dark:from-blue-900/30 dark:to-purple-900/30 dark:text-blue-400 dark:border-blue-500/30 font-medium"
                                        >
                                            {tag}
                                        </Tag>
                                    ))}
                                    {template.tags.length > 3 && (
                                        <Tag className="text-xs px-3 py-1 rounded-lg bg-gray-100 text-gray-600 border border-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:border-gray-600 font-medium">
                                            +{template.tags.length - 3} more
                                        </Tag>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredTemplates.length === 0 && !isLoading && (
                    <div className="text-center py-24 animate-fade-in">
                        <div className="inline-block p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl mb-6">
                            <div className="text-7xl mb-4 animate-bounce">🔍</div>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-3">
                            No templates found
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                            Try adjusting your search or filters to discover more templates
                        </p>
                        <Button
                            type="primary"
                            size="large"
                            onClick={() => {
                                setSearchText('');
                                setSelectedTags([]);
                            }}
                            className="bg-gradient-to-r from-blue-500 to-purple-500 border-0 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}

                {/* Loading State */}
                {isLoading && (
                    <div className="text-center py-16 animate-fade-in">
                        <div className="inline-block p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl">
                            <Spin size="large" />
                        </div>
                        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 font-medium">
                            Loading amazing templates...
                        </p>
                    </div>
                )}

                <div ref={observerTarget} className="h-10" />
            </div>

            {/* Preview Modal */}
            {isPreviewOpen && <GenericModal
                onCancel={() => setIsPreviewOpen(false)}
                title={
                    <div className="flex items-center gap-3 py-2">
                        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {previewTemplate?.name}
                        </div>
                    </div>
                }
                width="90%"
                footer={null}
            >
                {previewTemplate && (
                    <div className="w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700">
                        <PreviewTemplateModal onClose={() => setIsPreviewOpen(false)} template={previewTemplate} />
                    </div>
                )}
            </GenericModal>}

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fade-in {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                @keyframes bounce-in {
                    0% {
                        transform: scale(0.3);
                        opacity: 0;
                    }
                    50% {
                        transform: scale(1.05);
                    }
                    70% {
                        transform: scale(0.9);
                    }
                    100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                .animate-bounce-in {
                    animation: bounce-in 0.6s ease-out;
                }
            `}</style>
        </div>
    );
}
