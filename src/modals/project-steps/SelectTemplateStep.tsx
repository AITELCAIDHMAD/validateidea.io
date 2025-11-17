import { EyeOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import IframeViewer from '../../ui-components/IframeViewer';
import { STATIC_TEMPLATES } from './staticTemplate';

export interface Template {
    id: string;
    name: string;
    html: string;
    tags: string[];
    projectName: string;
    subdomain: string;
    description: string;
    visibility: string;
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    logo: string;
    favicon: string;
}

interface SelectTemplateStepProps {
    onSelect: (template: Template) => void;
}

export default function SelectTemplateStep({ onSelect }: SelectTemplateStepProps) {
    const { darkMode } = useTheme();
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
    const [searchText, setSearchText] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    const allTags = ['Mobile App', 'SaaS', 'Agency', 'Portfolio', 'E-commerce', 'Business', 'Restaurant', 'Fitness', 'Real Estate', 'Education', 'Photography', 'Events', 'Travel', 'Modern', 'Minimalist', 'Creative', 'Professional'];

    const [templates, setTemplates] = useState<Template[]>([]);


    const fetchTemplates = async (id) => {
        const response = await fetch(`http://localhost:5173/templates/${id}.html`);
        const data = await response.text();
        return data;
    };

    useEffect(() => {

        STATIC_TEMPLATES.forEach(async (template, index) => {
            const html = await fetchTemplates(template.id);
            template.html = html;
            setTemplates(prev => [...prev, template]);

            if (index === 0) {
                onSelect(template);
            }

        });


    }, []);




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
        <div className="w-full h-full">
            <div className="mb-6 flex gap-4 items-center">
                <Input.Search
                    placeholder="Search templates..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className={`flex-shrink-0 w-64 max-w-[200px] ${darkMode ? 'dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600' : ''}`}
                    size="large"
                />
                <div className="flex flex-wrap gap-2 flex-1">
                    {allTags.map((tag) => (
                        <Tag
                            key={tag}
                            onClick={() => handleTagClick(tag)}
                            className={`cursor-pointer transition-all ${selectedTags.includes(tag)
                                ? 'bg-blue-500 text-white border-blue-500'
                                : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-500 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-blue-500'
                                }`}
                        >
                            {tag}
                        </Tag>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
                {filteredTemplates.map((template) => (
                    <div
                        key={template.id}
                        onClick={() => handleTemplateSelect(template)}
                        className={`cursor-pointer rounded-lg border-2 transition-all duration-200 ${selectedTemplate === template.id
                            ? 'border-green-500 shadow-lg shadow-green-500/20'
                            : 'border-gray-200 hover:border-gray-500 dark:border-gray-700 dark:hover:border-gray-500'
                            } bg-white dark:bg-gray-800`}
                    >
                        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex justify-between items-start">
                                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
                                    {template.name}
                                </h3>
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="text"
                                        icon={<EyeOutlined />}
                                        onClick={(e) => handlePreview(template, e)}
                                        className="dark:text-gray-300 dark:hover:text-blue-400"
                                    />
                                    <div className="flex flex-wrap gap-1 justify-end">
                                        {template.tags.map((tag) => (
                                            <Tag key={tag} className="dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600">
                                                {tag}
                                            </Tag>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-4">
                            <IframeViewer html={template.html} viewport="mobile" maxHight={400} />
                        </div>
                    </div>
                ))}
            </div>
            {filteredTemplates.length === 0 && (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No templates found matching your criteria
                </div>
            )}

            <Modal
                title={previewTemplate?.name}
                open={isPreviewOpen}
                onCancel={() => setIsPreviewOpen(false)}
                width="90%"
                footer={[
                    <Button key="close" onClick={() => setIsPreviewOpen(false)}>
                        Close
                    </Button>,
                    <Button
                        key="select"
                        type="primary"
                        onClick={() => {
                            if (previewTemplate) {
                                handleTemplateSelect(previewTemplate);
                                setIsPreviewOpen(false);
                            }
                        }}
                    >
                        Select Template
                    </Button>
                ]}
                className={darkMode ? 'dark:bg-gray-800' : ''}
            >
                {previewTemplate && (
                    <div className="w-full">
                        <IframeViewer html={previewTemplate.html} viewport="desktop" />
                    </div>
                )}
            </Modal>
        </div>
    );
}
