import { ReloadOutlined, SendOutlined } from '@ant-design/icons';
import { Button, Card, Input, Select, Spin } from 'antd';
import { useState } from 'react';
import { AIModel, AIProvider, useGlobal } from '../../context/globalContext';
import { fetchServer2 } from '../../fetchServer';
import { Template } from './SelectTemplateStep';

const { TextArea } = Input;



const AI_MODELS = {
    openai: [
        { value: 'gpt-4o', label: 'GPT-4o' },
        { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
        { value: 'gpt-4.1', label: 'GPT-4.1' },
        { value: 'gpt-4.1-mini', label: 'GPT-4.1 Mini' },

        // OpenAI reasoning models
        { value: 'o1', label: 'O1' },
        { value: 'o1-mini', label: 'O1 Mini' },

        // Coding-specialized
        { value: 'gpt-4o-coder', label: 'GPT-4o Coder' },
    ],

    gemini: [
        { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
        { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
        { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },

        // Coding-specialized
        { value: 'gemini-1.5-pro-code', label: 'Gemini 1.5 Pro Code' },
    ],

    anthropic: [
        { value: 'claude-4.5-sonnet', label: 'Claude 4.5 Sonnet' },
        { value: 'claude-4.5-haiku', label: 'Claude 4.5 Haiku' },
        { value: 'claude-4.5-opus', label: 'Claude 4.5 Opus' },

        { value: 'claude-3.7-sonnet', label: 'Claude 3.7 Sonnet' },
        { value: 'claude-3.7-haiku', label: 'Claude 3.7 Haiku' },
        { value: 'claude-3-opus', label: 'Claude 3 Opus' },

        // Coding-specialized
        { value: 'claude-3.7-sonnet-coder', label: 'Claude 3.7 Sonnet Coder' },
    ],

    builtin: [
        { value: 'default', label: 'Default Model (Limited)' },
    ],
};

const AI_PROVIDERS = [
    { value: 'builtin', label: 'Built-in (Limited)' },
    { value: 'openai', label: 'OpenAI' },
    { value: 'gemini', label: 'Gemini' },
    { value: 'anthropic', label: 'Anthropic' },
];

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

    const aiProvider = useGlobal((state) => state.aiProvider);
    const setAiProvider = useGlobal((state) => state.setAiProvider);
    const selectedModel = useGlobal((state) => state.selectedModel);
    const setSelectedModel = useGlobal((state) => state.setSelectedModel);

    const apiKey = useGlobal((state) => state.apiKey);
    const setApiKey = useGlobal((state) => state.setApiKey);

    const handleProviderChange = (value: AIProvider) => {
        setAiProvider(value);
        setSelectedModel(AI_MODELS[value][0] as AIModel);
        setApiKey('');
    };

    const handleCustomize = async () => {
        if (!prompt.trim()) {
            setError('Please enter a customization prompt');
            return;
        }

        if (aiProvider !== 'builtin' && !apiKey.trim()) {
            setError('Please provide an API key for the selected provider');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response: any = await fetchServer2('/api/ai/generateLandingPage', {
                prompt: `${prompt}, without any code block markers, and keep the same structure for this html landing page: ${templateData?.html}`,
                provider: aiProvider,
                model: selectedModel,
                apiKey: aiProvider !== 'builtin' ? apiKey : undefined,
            });

            if (response.error) {
                setError('Failed to customize template. Please try again.');
                return;
            }

            const customizedHtml = response.html || templateData?.html || '';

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
        <div className="w-full h-full px-6 py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto">
            <div className="max-w-5xl mx-auto space-y-6">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        Customize with AI
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        Describe your changes and let AI transform your template
                    </p>
                </div>

                {/* Main Card */}
                <Card
                    className="shadow-lg border-0 rounded-xl overflow-hidden"
                    bodyStyle={{ padding: '2rem' }}
                >
                    <div className="space-y-6">
                        {/* Customization Prompt */}
                        <div>
                            <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                                What would you like to change?
                            </label>
                            <TextArea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g., Change the color scheme to dark blue, add a contact form, make the hero section more modern..."
                                rows={5}
                                disabled={isLoading}
                                className="rounded-lg text-base"
                                style={{ resize: 'none' }}
                            />
                            {error && (
                                <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                                    <span>⚠️</span>
                                    {error}
                                </p>
                            )}
                            <p className="text-xs mt-2 text-gray-500 dark:text-gray-400">
                                💡 Be specific about colors, layout, content, or features you want
                            </p>
                        </div>

                        {/* AI Provider and Model Selection */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                                    AI Provider
                                </label>
                                <Select
                                    value={aiProvider}
                                    onChange={handleProviderChange}
                                    disabled={isLoading}
                                    className="w-full"
                                    size="large"
                                    options={AI_PROVIDERS}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                                    Model
                                </label>
                                <Select
                                    value={selectedModel}
                                    onChange={setSelectedModel}
                                    disabled={isLoading}
                                    className="w-full"
                                    size="large"
                                    options={AI_MODELS[aiProvider]}
                                />
                            </div>
                        </div>

                        {/* API Key Input (only for external providers) */}
                        {aiProvider !== 'builtin' && (
                            <div className="pt-2">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                                    API Key
                                </label>
                                <Input.Password
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder={`Enter your ${aiProvider.toUpperCase()} API key`}
                                    disabled={isLoading}
                                    size="large"
                                    className="rounded-lg"
                                />

                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                icon={<ReloadOutlined />}
                                onClick={handleReset}
                                disabled={isLoading}
                                size="large"
                                className="rounded-lg"
                            >
                                Reset
                            </Button>
                            <Button
                                type="primary"
                                icon={<SendOutlined />}
                                onClick={handleCustomize}
                                loading={isLoading}
                                disabled={!prompt.trim()}
                                size="large"
                                className="rounded-lg flex-1 bg-gradient-to-r from-blue-600 to-purple-600 border-0 hover:from-blue-700 hover:to-purple-700"
                            >
                                {isLoading ? 'Customizing...' : 'Generate Customization'}
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Preview Section */}
                {showPreview && (
                    <Card
                        title={
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-semibold">Live Preview</span>
                                {isLoading && <Spin size="small" />}
                            </div>
                        }
                        className="shadow-lg border-0 rounded-xl overflow-hidden"
                    >
                        <div className="relative">
                            {isLoading && (
                                <div className="absolute inset-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
                                    <div className="text-center">
                                        <Spin size="large" />
                                        <p className="mt-4 text-gray-600 dark:text-gray-400 font-medium">
                                            Customizing your template...
                                        </p>
                                    </div>
                                </div>
                            )}
                            <div
                                className="border rounded-lg overflow-hidden bg-white"
                                style={{ minHeight: '500px', maxHeight: '700px', overflow: 'auto' }}
                            >
                                <iframe
                                    srcDoc={previewHtml}
                                    title="Template Preview"
                                    style={{
                                        width: '100%',
                                        height: '700px',
                                        border: 'none',
                                        backgroundColor: 'white'
                                    }}
                                />
                            </div>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
}
