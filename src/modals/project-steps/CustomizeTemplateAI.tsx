import { ReloadOutlined, SendOutlined } from '@ant-design/icons';
import { Button, Card, Input, Select, Spin } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { BASE_URL } from '../../config/config-front-end';
import { useAuth } from '../../context/AuthContext';
import { AIModel, AIProvider } from '../../context/globalContext';
import { getDataFromStore } from '../../fetchServer';
import { beautifyHTML } from '../../helper/helper-front-end';
import { Template } from './SelectTemplateStep';
import PreviewIframe2 from './previewIframe2';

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
        { value: 'claude-sonnet-4-5', label: 'Claude 4.5 Sonnet' },
        { value: 'claude-haiku-4-5', label: 'Claude 4.5 Haiku' },
        { value: 'claude-opus-4-1', label: 'Claude 4.5 Opus' },

        { value: 'claude-sonnet-3-7', label: 'Claude 3.7 Sonnet' },
        { value: 'claude-haiku-3-7', label: 'Claude 3.7 Haiku' },
        { value: 'claude-opus-3-7', label: 'Claude 3 Opus' },

        // Coding-specialized
        { value: 'claude-sonnet-3-7-coder', label: 'Claude 3.7 Sonnet Coder' },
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

    const accumulatedHtmlRef = useRef('');
    const updateIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const { userData } = useAuth();
    const [isFirstTime, setIsFirstTime] = useState(true);
    // Load saved provider from localStorage or default to 'builtin'
    const [aiProvider, setAiProvider] = useState<AIProvider>(() => {
        const saved = localStorage.getItem('ai_provider');
        return (saved as AIProvider) || 'builtin';
    });

    // Load saved model from localStorage or default to first model of provider
    const [selectedModel, setSelectedModel] = useState<AIModel>(() => {
        const savedProvider = localStorage.getItem('ai_provider') as AIProvider || 'builtin';
        const savedModel = localStorage.getItem('ai_model');

        if (savedModel) {
            const model = AI_MODELS[savedProvider].find(m => m.value === savedModel);
            if (model) return model as AIModel;
        }

        return AI_MODELS[savedProvider][0] as AIModel;
    });

    const [apiKeys, setApiKeys] = useState<Record<AIProvider, string>>({
        openai: localStorage.getItem('apiKey_openai') || '',
        gemini: localStorage.getItem('apiKey_gemini') || '',
        anthropic: localStorage.getItem('apiKey_anthropic') || '',
        builtin: 'my-api-key',
    });

    const currentApiKey = apiKeys[aiProvider];

    const handleApiKeyChange = (value: string) => {
        const newApiKeys = { ...apiKeys, [aiProvider]: value };
        setApiKeys(newApiKeys);
        localStorage.setItem(`apiKey_${aiProvider}`, value);
    };

    const handleProviderChange = (value: AIProvider) => {
        setAiProvider(value);
        localStorage.setItem('ai_provider', value);

        const firstModel = AI_MODELS[value][0] as AIModel;
        setSelectedModel(firstModel);
        localStorage.setItem('ai_model', firstModel.value);
    };

    const handleModelChange = (value: AIModel) => {
        setSelectedModel(value);
        localStorage.setItem('ai_model', value.value);
    };

    // Cleanup interval on unmount
    useEffect(() => {
        return () => {
            if (updateIntervalRef.current) {
                clearInterval(updateIntervalRef.current);
            }
        };
    }, []);

    const handleCustomize = async () => {
        if (!prompt.trim()) {
            setError('Please enter a customization prompt');
            return;
        }

        if (aiProvider !== 'builtin' && !currentApiKey.trim()) {
            setError('Please provide an API key for the selected provider');
            return;
        }

        setIsLoading(true);
        setError('');
        accumulatedHtmlRef.current = '';

        // Clear any existing interval
        if (updateIntervalRef.current) {
            clearInterval(updateIntervalRef.current);
        }

        // Set up interval to update preview every 5 seconds
        updateIntervalRef.current = setInterval(() => {
            if (accumulatedHtmlRef.current) {
                setPreviewHtml(accumulatedHtmlRef.current);
            }
        }, 100);

        try {

            const { userData, selectedDomain, startDate, endDate, selectedTimeName, selectedFilters, organizationId, role } = getDataFromStore();

            // Use streaming response
            const response = await fetch(`${BASE_URL}/api/ai/generateLandingPage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-User-Id': encodeURIComponent(userData?.userId || ""),
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string),
                    'X-SelectedFilters': encodeURIComponent(selectedFilters as string),
                    'X-Organization-Id': encodeURIComponent(organizationId as string)
                },
                body: JSON.stringify({
                    prompt: `improve this landing page with user prompt: ${prompt}, return full html as text, do not include any code block markers: ${templateData?.html}`,
                    provider: aiProvider,
                    model: selectedModel.value,
                    apiKey: currentApiKey,
                    organizationId: userData?.organizationId,
                }),
            });

            if (!response.ok || !response.body) {
                setError('Failed to customize template. Please try again.');
                return;
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n');


                setIsFirstTime(false);

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6).trim();
                        if (data === '[DONE]') break;

                        try {
                            const parsed = JSON.parse(data);
                            if (parsed.content) {
                                accumulatedHtmlRef.current += parsed.content;
                            }
                        } catch (e) {
                            // Skip invalid JSON
                        }
                    }
                }
            }

            // Clear interval and do final update
            if (updateIntervalRef.current) {
                clearInterval(updateIntervalRef.current);
                updateIntervalRef.current = null;
            }

            // Final update with complete HTML
            setPreviewHtml(accumulatedHtmlRef.current);

            if (onCustomize) {
                onCustomize(beautifyHTML(accumulatedHtmlRef.current));
            }
        } catch (err) {
            setError('Failed to customize template. Please try again.');
            console.error('Customization error:', err);
        } finally {
            setIsLoading(false);
            // Clear interval on error or completion
            if (updateIntervalRef.current) {
                clearInterval(updateIntervalRef.current);
                updateIntervalRef.current = null;
            }
        }
    };

    const handleReset = () => {
        setPreviewHtml(templateData?.html || '');
        setPrompt('');
        setError('');
        accumulatedHtmlRef.current = '';
        if (updateIntervalRef.current) {
            clearInterval(updateIntervalRef.current);
            updateIntervalRef.current = null;
        }
    };

    return (
        <div className="w-full h-full px-6 py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        Customize with AI
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        Describe your changes and let AI transform your template
                    </p>
                </div>

                {/* Side by Side Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Side - AI Editor (1/3) */}
                    <div className="lg:col-span-1">
                        <Card
                            className="shadow-lg border-0 rounded-xl overflow-hidden h-full"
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
                                <div className="grid grid-cols-1 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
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
                                            value={selectedModel.value}
                                            onChange={(value) => {
                                                const model = AI_MODELS[aiProvider].find(m => m.value === value);
                                                if (model) handleModelChange(model as AIModel);
                                            }}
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
                                            value={currentApiKey}
                                            onChange={(e) => handleApiKeyChange(e.target.value)}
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
                    </div>

                    {/* Right Side - Preview Section (2/3) */}
                    {showPreview && (
                        <div className="lg:col-span-2">
                            <Card

                                className="shadow-lg border-0 rounded-xl overflow-hidden h-full"
                            >
                                <div className="relative">

                                    {isLoading && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-lg z-10">
                                            <Spin size="large" />
                                        </div>
                                    )}

                                    <div className="flex flex-col border rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-2xl">
                                        {/* Mac-style window controls */}
                                        <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                                            <div className="flex gap-2">
                                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                            </div>
                                            <div className="flex-1 text-center text-sm text-gray-600 dark:text-gray-400 font-medium">
                                                Preview
                                            </div>
                                        </div>
                                        {/* Content area */}
                                        <div style={{ minHeight: '500px', maxHeight: '700px', overflow: 'auto' }}>
                                            <PreviewIframe2 html={previewHtml} isFirstTime={isFirstTime} />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
