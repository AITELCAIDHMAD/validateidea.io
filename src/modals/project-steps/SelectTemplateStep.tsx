import { Input, Tag } from 'antd';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Template {
    id: string;
    name: string;
    html: string;
    tags: string[];
}

interface SelectTemplateStepProps {
    onSelect?: (template: Template) => void;
}

export default function SelectTemplateStep({ onSelect }: SelectTemplateStepProps) {
    const { darkMode } = useTheme();
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
    const [searchText, setSearchText] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const allTags = ['Mobile App', 'SaaS', 'Agency', 'Portfolio', 'E-commerce', 'Business', 'Restaurant', 'Fitness', 'Real Estate', 'Education', 'Photography', 'Events', 'Travel', 'Modern', 'Minimalist', 'Creative', 'Professional'];

    // Mock templates data - replace with actual data
    const templates: Template[] = [
        {
            id: '1',
            name: 'Modern Landing Page',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px;"><h2>Modern Design</h2><p>Clean and professional layout</p></div>',
            tags: ['Business', 'Modern', 'Professional'],
        },
        {
            id: '2',
            name: 'Minimalist Template',
            html: '<div style="padding: 20px; background: #f8f9fa; border: 2px solid #dee2e6; border-radius: 8px;"><h2>Minimalist</h2><p>Simple and elegant design</p></div>',
            tags: ['Portfolio', 'Minimalist'],
        },
        {
            id: '3',
            name: 'Creative Portfolio',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; border-radius: 8px;"><h2>Creative</h2><p>Bold and artistic layout</p></div>',
            tags: ['Portfolio', 'Creative'],
        },
        {
            id: '4',
            name: 'Business Professional',
            html: '<div style="padding: 20px; background: #2c3e50; color: white; border-radius: 8px;"><h2>Professional</h2><p>Corporate and trustworthy</p></div>',
            tags: ['Business', 'Professional'],
        },
        {
            id: '5',
            name: 'Tech Startup',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; border-radius: 8px;"><h2>Tech Startup</h2><p>Modern and innovative</p></div>',
            tags: ['SaaS', 'Modern'],
        },
        {
            id: '6',
            name: 'E-commerce Store',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: white; border-radius: 8px;"><h2>E-commerce</h2><p>Product-focused design</p></div>',
            tags: ['E-commerce', 'Business'],
        },
        {
            id: '7',
            name: 'Agency Showcase',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); color: #333; border-radius: 8px;"><h2>Agency</h2><p>Creative agency presentation</p></div>',
            tags: ['Agency', 'Creative'],
        },
        {
            id: '8',
            name: 'SaaS Product',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #5f72bd 0%, #9b23ea 100%); color: white; border-radius: 8px;"><h2>SaaS</h2><p>Software as a service platform</p></div>',
            tags: ['SaaS', 'Modern', 'Professional'],
        },
        {
            id: '9',
            name: 'Restaurant Menu',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%); color: white; border-radius: 8px;"><h2>Restaurant</h2><p>Delicious menu showcase</p></div>',
            tags: ['Restaurant', 'Business'],
        },
        {
            id: '10',
            name: 'Fitness & Wellness',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #56ab2f 0%, #a8e063 100%); color: white; border-radius: 8px;"><h2>Fitness</h2><p>Health and wellness focus</p></div>',
            tags: ['Fitness', 'Modern'],
        },
        {
            id: '11',
            name: 'Real Estate',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #3a7bd5 0%, #00d2ff 100%); color: white; border-radius: 8px;"><h2>Real Estate</h2><p>Property listings showcase</p></div>',
            tags: ['Real Estate', 'Business', 'Professional'],
        },
        {
            id: '12',
            name: 'Education Platform',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #f857a6 0%, #ff5858 100%); color: white; border-radius: 8px;"><h2>Education</h2><p>Learning management system</p></div>',
            tags: ['Education', 'Modern'],
        },
        {
            id: '13',
            name: 'Photography Studio',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #434343 0%, #000000 100%); color: white; border-radius: 8px;"><h2>Photography</h2><p>Visual storytelling</p></div>',
            tags: ['Photography', 'Portfolio', 'Minimalist'],
        },
        {
            id: '14',
            name: 'Event Management',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%); color: #333; border-radius: 8px;"><h2>Events</h2><p>Conference and event planning</p></div>',
            tags: ['Events', 'Business'],
        },
        {
            id: '15',
            name: 'Travel & Tourism',
            html: '<div style="padding: 20px; background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%); color: white; border-radius: 8px;"><h2>Travel</h2><p>Explore destinations worldwide</p></div>',
            tags: ['Travel', 'Modern'],
        },
    ];

    const filteredTemplates = templates.filter((template) => {
        const matchesSearch = template.name.toLowerCase().includes(searchText.toLowerCase());
        const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => template.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    const handleTemplateSelect = (template: Template) => {
        setSelectedTemplate(template.id);
        if (onSelect) {
            onSelect(template);
        }
    };

    const handleTagClick = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    return (
        <div className="w-full h-full">
            <div className="mb-6 flex gap-4 items-center">
                <Input.Search
                    placeholder="Search templates..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className={`flex-shrink-0 w-64 max-w-[200px] ${darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}`}
                    size="large"
                />
                <div className="flex flex-wrap gap-2 flex-1">
                    {allTags.map((tag) => (
                        <Tag
                            key={tag}
                            onClick={() => handleTagClick(tag)}
                            className={`cursor-pointer transition-all ${selectedTags.includes(tag)
                                ? 'bg-blue-500 text-white border-blue-500'
                                : darkMode
                                    ? 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-blue-500'
                                    : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-500'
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
                            ? darkMode
                                ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                                : 'border-blue-500 shadow-lg shadow-blue-500/20'
                            : darkMode
                                ? 'border-gray-700 hover:border-blue-500'
                                : 'border-gray-200 hover:border-blue-500'
                            } ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
                    >
                        <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                            <div className="flex justify-between items-start">
                                <h3 className={`font-semibold text-lg ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                                    {template.name}
                                </h3>
                                <div className="flex flex-wrap gap-1 justify-end">
                                    {template.tags.map((tag) => (
                                        <Tag key={tag} className={darkMode ? 'bg-gray-700 text-gray-300 border-gray-600' : ''}>
                                            {tag}
                                        </Tag>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="p-4">
                            <div
                                className="w-full h-48 overflow-hidden rounded-md"
                                dangerouslySetInnerHTML={{ __html: template.html }}
                            />
                        </div>
                    </div>
                ))}
            </div>
            {filteredTemplates.length === 0 && (
                <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    No templates found matching your criteria
                </div>
            )}
        </div>
    );
}
