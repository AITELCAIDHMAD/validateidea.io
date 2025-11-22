import { UploadOutlined } from '@ant-design/icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Collapse, Input, Upload } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useTheme } from '../../context/ThemeContext';
import { fetchServer2 } from '../../fetchServer';
import { Template } from './SelectTemplateStep';

const projectDetailsSchema = z.object({
    projectName: z.string().min(1, 'Project name is required').max(100, 'Project name must be less than 100 characters'),
    subdomain: z.string()
        .min(1, 'Subdomain is required')
        .max(63, 'Subdomain must be less than 63 characters')
        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/, 'Subdomain must contain only lowercase letters, numbers, and hyphens'),
    description: z.string().max(500, 'Description must be less than 500 characters').optional(),
    visibility: z.enum(['public', 'private']),
    seoTitle: z.string().max(60, 'SEO title must be less than 60 characters').optional(),
    seoDescription: z.string().max(160, 'SEO description must be less than 160 characters').optional(),
    seoKeywords: z.string().max(200, 'SEO keywords must be less than 200 characters').optional(),

    formConfirmationMessage: z.string().max(1000, 'Form confirmation message must be less than 1000 characters').optional(),
});

type ProjectDetailsFormData = z.infer<typeof projectDetailsSchema>;

interface ProjectDetailsStepProps {
    onDataChange: (data: Partial<Template>) => void;
    projectData: Template;
}

export default function ProjectDetailsStep({ onDataChange, projectData }: ProjectDetailsStepProps) {
    const { darkMode } = useTheme();
    const isInitialMount = useRef(true);
    const [subdomainError, setSubdomainError] = useState<string | null>(null);
    const [isCheckingSubdomain, setIsCheckingSubdomain] = useState(false);
    const subdomainCheckTimeout = useRef<NodeJS.Timeout | null>(null);

    const {
        control,
        formState: { errors },
        watch,
        setValue,
    } = useForm<ProjectDetailsFormData>({
        resolver: zodResolver(projectDetailsSchema),
        defaultValues: {
            subdomain: projectData?.subdomain || '',

            visibility: projectData?.visibility || 'public',
            seoTitle: projectData?.seoTitle || '',
            seoDescription: projectData?.seoDescription || '',
            seoKeywords: projectData?.seoKeywords || '',
            formConfirmationMessage: projectData?.formConfirmationMessage,
        },
        mode: 'onChange',
    });

    const checkSubdomainExists = async (subdomain: string) => {
        if (!subdomain || subdomain === projectData?.subdomain) {
            setSubdomainError(null);
            return;
        }

        setIsCheckingSubdomain(true);

        onDataChange({
            isSubdomainAvailableMessage: undefined,
        });

        try {
            const response: any = await fetchServer2('/api/validateideaProject/checkProjectSubDomainExists', {
                subdomain: subdomain,
            });

            if (response.error) {
                setSubdomainError('Failed to check subdomain availability. Please try again.');
                return;
            }

            if (response.exists) {
                setSubdomainError('This subdomain is already taken. Please choose another one.');
                onDataChange({
                    isSubdomainAvailableMessage: undefined,
                });
            } else {
                setSubdomainError(null);
                onDataChange({
                    isSubdomainAvailableMessage: "✓ Subdomain is available",
                });
            }
        } catch (error) {
            console.error('Error checking subdomain:', error);
            setSubdomainError('Failed to check subdomain availability. Please try again.');
        } finally {
            setIsCheckingSubdomain(false);
        }
    };

    // Watch subdomain changes and debounce the check
    const subdomain = watch('subdomain');
    useEffect(() => {
        if (subdomainCheckTimeout.current) {
            clearTimeout(subdomainCheckTimeout.current);
        }

        if (subdomain) {
            subdomainCheckTimeout.current = setTimeout(() => {
                checkSubdomainExists(subdomain);
            }, 500);
        }

        return () => {
            if (subdomainCheckTimeout.current) {
                clearTimeout(subdomainCheckTimeout.current);
            }
        };
    }, [subdomain]);

    // Watch form changes and notify parent
    const formData = watch();
    useEffect(() => {
        // Skip the initial mount to prevent triggering onDataChange with default values
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        if (onDataChange) {
            onDataChange({
                subdomain: formData.subdomain,
                visibility: formData.visibility,
                seoTitle: formData.seoTitle,
                seoDescription: formData.seoDescription,
                seoKeywords: formData.seoKeywords,
                formConfirmationMessage: formData.formConfirmationMessage,
            });
        }
    }, [formData.subdomain, formData.visibility, formData.seoTitle, formData.seoDescription, formData.seoKeywords]);


    return (
        <div className="w-full max-w-xl mx-auto h-full space-y-6 px-8 py-10 ">
            <Collapse
                defaultActiveKey={['1']}
                className={darkMode ? '[&_.ant-collapse-header]:bg-gray-800 [&_.ant-collapse-header]:text-gray-100 [&_.ant-collapse-content]:bg-gray-800 [&_.ant-collapse-content]:border-gray-700' : ''}
                items={[
                    {
                        key: '1',
                        label: 'Project Details',
                        children: (
                            <div className="space-y-6">


                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Subdomain <span className="text-red-500">*</span>
                                    </label>
                                    <Controller
                                        name="subdomain"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="your-subdomain"
                                                size="large"
                                                addonAfter=".validateidea.io"
                                                status={errors.subdomain || subdomainError ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600 [&_.ant-input-group-addon]:bg-gray-700 [&_.ant-input-group-addon]:text-gray-100 [&_.ant-input-group-addon]:border-gray-600' : ''}
                                                suffix={isCheckingSubdomain ? <span className="text-xs text-gray-400">Checking...</span> : null}
                                            />
                                        )}
                                    />
                                    {errors.subdomain && (
                                        <p className="text-red-500 text-sm mt-1">{errors.subdomain.message}</p>
                                    )}
                                    {subdomainError && !errors.subdomain && (
                                        <p className="text-red-500 text-sm mt-1">{subdomainError}</p>
                                    )}
                                    {!errors.subdomain && !subdomainError && !isCheckingSubdomain && subdomain && subdomain !== projectData?.subdomain && (
                                        <p className="text-green-500 text-sm mt-1">✓ Subdomain is available</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Your project will be available at: https://{watch('subdomain') || 'your-subdomain'}.validateidea.io
                                    </p>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Form Confirmation Message
                                    </label>
                                    <Controller
                                        name="formConfirmationMessage"
                                        control={control}
                                        render={({ field }) => (
                                            <Input.TextArea
                                                {...field}
                                                placeholder={formData.formConfirmationMessage}
                                                size="large"
                                                rows={3}
                                                maxLength={1000}
                                                showCount
                                                status={errors.formConfirmationMessage ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.formConfirmationMessage && (
                                        <p className="text-red-500 text-sm mt-1">{errors.formConfirmationMessage.message}</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Message shown to users after they submit a form
                                    </p>
                                </div>


                            </div>
                        ),
                    },
                ]}
            />

            <Collapse
                className={darkMode ? '[&_.ant-collapse-header]:bg-gray-800 [&_.ant-collapse-header]:text-gray-100 [&_.ant-collapse-content]:bg-gray-800 [&_.ant-collapse-content]:border-gray-700' : ''}
                items={[
                    {
                        key: '2',
                        label: 'SEO & Meta Tags',
                        children: (
                            <div className="space-y-6">
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        SEO Title
                                    </label>
                                    <Controller
                                        name="seoTitle"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter SEO title (optional)"
                                                size="large"
                                                maxLength={60}
                                                showCount
                                                status={errors.seoTitle ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.seoTitle && (
                                        <p className="text-red-500 text-sm mt-1">{errors.seoTitle.message}</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        The title that appears in search engine results (recommended: 50-60 characters)
                                    </p>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        SEO Description
                                    </label>
                                    <Controller
                                        name="seoDescription"
                                        control={control}
                                        render={({ field }) => (
                                            <Input.TextArea
                                                {...field}
                                                placeholder="Enter SEO description (optional)"
                                                rows={3}
                                                maxLength={160}
                                                showCount
                                                status={errors.seoDescription ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.seoDescription && (
                                        <p className="text-red-500 text-sm mt-1">{errors.seoDescription.message}</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        The description that appears in search engine results (recommended: 150-160 characters)
                                    </p>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        SEO Keywords
                                    </label>
                                    <Controller
                                        name="seoKeywords"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter keywords separated by commas (optional)"
                                                size="large"
                                                maxLength={200}
                                                showCount
                                                status={errors.seoKeywords ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.seoKeywords && (
                                        <p className="text-red-500 text-sm mt-1">{errors.seoKeywords.message}</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Keywords related to your project, separated by commas (e.g., &quot;web design, portfolio, creative&quot;)
                                    </p>
                                </div>
                            </div>
                        ),
                    },
                ]}
            />

            <Collapse
                className={darkMode ? '[&_.ant-collapse-header]:bg-gray-800 [&_.ant-collapse-header]:text-gray-100 [&_.ant-collapse-content]:bg-gray-800 [&_.ant-collapse-content]:border-gray-700' : ''}
                items={[
                    {
                        key: '3',
                        label: 'Branding',
                        children: (
                            <div className="space-y-6">
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Favicon
                                    </label>
                                    <Upload
                                        listType="picture-card"
                                        maxCount={1}
                                        accept="image/*"
                                        className={darkMode ? '[&_.ant-upload]:bg-gray-700 [&_.ant-upload]:border-gray-600' : ''}
                                    >
                                        <div>
                                            <UploadOutlined className={darkMode ? 'text-gray-300' : ''} />
                                            <div className={`mt-2 ${darkMode ? 'text-gray-300' : ''}`}>Upload Favicon</div>
                                        </div>
                                    </Upload>
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Recommended size: 32x32px or 16x16px
                                    </p>
                                </div>
                            </div>
                        ),
                    },
                ]}
            />
        </div>
    );
}
