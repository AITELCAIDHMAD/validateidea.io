import { ReloadOutlined, SendOutlined } from '@ant-design/icons';
import { Button, Card, Input, Spin } from 'antd';
import { useState } from 'react';
import { Template } from './SelectTemplateStep';

const { TextArea } = Input;

interface CustomizeTemplateAIProps {
    showPreview?: boolean;
    templateData: Template | null;
    onCustomize?: (customizedHtml: string) => void;
    darkMode?: boolean;
}

export default function CustomizeTemplateAI({
    showPreview = true,
    templateData,
    onCustomize,
    darkMode = false
}: CustomizeTemplateAIProps) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [previewHtml, setPreviewHtml] = useState(templateData?.html || '');
    const [error, setError] = useState('');

    const handleCustomize = async () => {
        if (!prompt.trim()) {
            setError('Please enter a customization prompt');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            // TODO: Replace with actual AI API call
            // Example: const response = await fetch('/api/customize-template', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ html: templateHtml, prompt })
            // });
            // const result = await response.json();

            // Simulated delay for demo purposes
            await new Promise(resolve => setTimeout(resolve, 2000));

            // For now, just return the original HTML
            // Replace this with actual AI-customized HTML
            const customizedHtml = templateData?.html || '';

            setPreviewHtml(customizedHtml);

            if (onCustomize) {
                onCustomize(customizedHtml);
            }
        } catch (err) {
            setError('Failed to customize template. Please try again.');
            console.error('Customization error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setPreviewHtml(templateData?.html || '');
        setPrompt('');
        setError('');
    };

    return (
        <div className={`space-y-6 ${darkMode ? 'dark' : ''}`}>
            <Card
                title="Customization your template with AI"
                className={darkMode ? 'dark:bg-gray-800 dark:border-gray-700 [&_.ant-card-head]:bg-gray-800 [&_.ant-card-head]:border-gray-700 [&_.ant-card-head-title]:text-gray-100' : ''}
            >
                <div className="space-y-4">
                    <div>
                        <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            Customization Prompt
                        </label>
                        <TextArea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Describe how you want to customize the template (e.g., 'Change the color scheme to dark blue and add a contact form')"
                            rows={4}
                            disabled={isLoading}
                            className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                        />
                        {error && (
                            <p className="text-red-500 text-sm mt-2">{error}</p>
                        )}
                        <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            Be specific about colors, layout changes, content modifications, or features you want to add
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            type="primary"
                            icon={<SendOutlined />}
                            onClick={handleCustomize}
                            loading={isLoading}
                            disabled={!prompt.trim()}
                            size="large"
                        >
                            {isLoading ? 'Customizing...' : 'Customize Template'}
                        </Button>
                        <Button
                            icon={<ReloadOutlined />}
                            onClick={handleReset}
                            disabled={isLoading}
                            size="large"
                        >
                            Reset
                        </Button>
                    </div>
                </div>
            </Card>

            {showPreview && <Card
                title="Preview"
                className={darkMode ? 'dark:bg-gray-800 dark:border-gray-700 [&_.ant-card-head]:bg-gray-800 [&_.ant-card-head]:border-gray-700 [&_.ant-card-head-title]:text-gray-100' : ''}
            >
                <div className="relative">
                    {isLoading && (
                        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
                            <Spin size="large" tip="Customizing your template..." />
                        </div>
                    )}
                    <div
                        className={`border rounded-lg overflow-hidden ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}
                        style={{ minHeight: '400px', maxHeight: '600px', overflow: 'auto' }}
                    >
                        <iframe
                            srcDoc={previewHtml}
                            title="Template Preview"
                            style={{
                                width: '100%',
                                height: '600px',
                                border: 'none',
                                backgroundColor: 'white'
                            }}
                        />
                    </div>
                </div>
            </Card>
            }
        </div>
    );
}
