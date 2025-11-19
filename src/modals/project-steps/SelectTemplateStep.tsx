import { CheckOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Spin, Tag } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { FRONT_END_URL } from '../../config/config-front-end';
import { useTheme } from '../../context/ThemeContext';
import IframeViewer from '../../ui-components/IframeViewer';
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


    createdAt?: string;
    updatedAt?: string;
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
    description: z.string().max(500, 'Description must be less than 500 characters').optional(),
    visibility: z.enum(['public', 'private']).default('public'),
    seoTitle: z.string().max(60, 'SEO title must be less than 60 characters').optional(),
    seoDescription: z.string().max(160, 'SEO description must be less than 160 characters').optional(),
    seoKeywords: z.string().max(200, 'SEO keywords must be less than 200 characters').optional(),
    favicon: z.string().optional(),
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
    templateData: Template | null;
}

export default function SelectTemplateStep({ templateData, onSelect }: SelectTemplateStepProps) {
    const { darkMode } = useTheme();
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(templateData?.id || null);
    const [searchText, setSearchText] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [previewTemplate, setPreviewTemplate] = useState<Template | null>(templateData || null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    const allTags = ['Mobile App', 'SaaS', 'Agency', 'Portfolio', 'E-commerce', 'Business', 'Restaurant', 'Fitness', 'Real Estate', 'Education', 'Photography', 'Events', 'Travel', 'Modern', 'Minimalist', 'Creative', 'Professional'];

    const [templates, setTemplates] = useState<Template[]>([]);
    const [displayCount, setDisplayCount] = useState(10);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const observerTarget = useRef<HTMLDivElement>(null);


    const fetchTemplates = async (id: string) => {
        const response = await fetch(`${FRONT_END_URL}/templates/${id}/finalized.html`);
        const data = await response.text();
        return data;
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
        const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => template.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    const handleTemplateSelect = (template: Template) => {
        setSelectedTemplate(template.id);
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
        <div className="w-full h-full px-8 py-10 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            <div className="max-w-7xl mx-auto">
                <div className="mb-10 text-center">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                        Choose Your Perfect Template
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Select a stunning template to kickstart your project
                    </p>
                </div>

                <div className="mb-8 space-y-4">
                    <div className="flex justify-center">
                        <Input.Search
                            placeholder="Search templates..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className={`w-full max-w-md shadow-lg rounded-full ${darkMode ? 'dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700' : 'bg-white'}`}
                            size="large"
                            style={{ borderRadius: '9999px' }}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center">
                        {allTags.map((tag) => (
                            <Tag
                                key={tag}
                                onClick={() => handleTagClick(tag)}
                                className={`cursor-pointer transition-all duration-300 px-4 py-1.5 rounded-full text-sm font-medium ${selectedTags.includes(tag)
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg scale-105'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:shadow-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:border-blue-500'
                                    }`}
                            >
                                {tag}
                            </Tag>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTemplates.map((template) => (
                        <div
                            key={template.id}
                            className={`group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${selectedTemplate === template.id
                                ? 'border-2 border-blue-500 shadow-2xl shadow-blue-500/30'
                                : 'ring-1 ring-gray-200 hover:ring-blue-400 hover:shadow-2xl dark:ring-gray-700 dark:hover:ring-blue-500'
                                } bg-white dark:bg-gray-800`}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center gap-3">
                                    <Button
                                        type="primary"
                                        size="large"
                                        icon={<EyeOutlined />}
                                        onClick={(e) => handlePreview(template, e)}
                                        className="shadow-lg bg-white text-blue-600 hover:bg-blue-500 hover:text-white border-0"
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
                                        className="shadow-lg bg-gradient-to-r from-blue-500 to-purple-500 border-0"
                                    >
                                        Select
                                    </Button>
                                </div>

                                {selectedTemplate === template.id && (
                                    <div className="absolute top-3 left-3 z-20">
                                        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                                            <span>✓</span> Selected
                                        </div>
                                    </div>
                                )}

                                <div className="overflow-hidden bg-gray-100 dark:bg-gray-900">
                                    <IframeViewer html={template.html} viewport="mobile" maxHight={400} />
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {template.name}
                                </h3>

                                <div className="flex flex-wrap gap-1.5">
                                    {template.tags.slice(0, 3).map((tag) => (
                                        <Tag
                                            key={tag}
                                            className="text-xs px-2 py-0.5 rounded-md bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border-blue-200 dark:from-gray-700 dark:to-gray-700 dark:text-blue-400 dark:border-gray-600"
                                        >
                                            {tag}
                                        </Tag>
                                    ))}
                                    {template.tags.length > 3 && (
                                        <Tag className="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:border-gray-600">
                                            +{template.tags.length - 3}
                                        </Tag>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTemplates.length === 0 && !isLoading && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            No templates found
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">
                            Try adjusting your search or filters
                        </p>
                    </div>
                )}

                {isLoading && (
                    <div className="text-center py-10">
                        <Spin size="large" />
                        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading more templates...</p>
                    </div>
                )}

                <div ref={observerTarget} className="h-10" />
            </div>

            <Modal
                title={
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {previewTemplate?.name}
                    </div>
                }
                open={isPreviewOpen}
                onCancel={() => setIsPreviewOpen(false)}
                width="90%"
                footer={[
                    <Button
                        key="close"
                        onClick={() => setIsPreviewOpen(false)}
                        size="large"
                        className="rounded-lg"
                    >
                        Close
                    </Button>,
                    <Button
                        key="select"
                        type="primary"
                        size="large"
                        onClick={() => {
                            if (previewTemplate) {
                                handleTemplateSelect(previewTemplate);
                                setIsPreviewOpen(false);
                            }
                        }}
                        className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 border-0 shadow-lg"
                    >
                        Select Template
                    </Button>
                ]}
                className={darkMode ? 'dark:bg-gray-800' : ''}
                style={{ top: 20 }}
            >
                {previewTemplate && (
                    <div className="w-full rounded-lg overflow-hidden shadow-2xl">
                        <IframeViewer html={previewTemplate.html} viewport="desktop" />
                    </div>
                )}
            </Modal>
        </div>
    );
}
