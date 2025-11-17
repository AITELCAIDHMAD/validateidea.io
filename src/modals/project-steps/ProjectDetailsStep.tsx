import { UploadOutlined } from '@ant-design/icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Collapse, Input, Radio, Upload } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useTheme } from '../../context/ThemeContext';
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
});

type ProjectDetailsFormData = z.infer<typeof projectDetailsSchema>;

interface ProjectDetailsStepProps {
    onDataChange?: (data: ProjectDetailsFormData) => void;
    projectData?: Template | null;
}

export default function ProjectDetailsStep({ onDataChange, projectData }: ProjectDetailsStepProps) {
    const { darkMode } = useTheme();

    const {
        control,
        formState: { errors },
        watch,
        setValue,
    } = useForm<ProjectDetailsFormData>({
        resolver: zodResolver(projectDetailsSchema),
        defaultValues: {
            projectName: projectData?.projectName || '',
            subdomain: projectData?.subdomain || '',
            description: projectData?.description || '',
            visibility: projectData?.visibility as 'public' | 'private' || 'public',
            seoTitle: projectData?.seoTitle || '',
            seoDescription: projectData?.seoDescription || '',
            seoKeywords: projectData?.seoKeywords || '',
        },
        mode: 'onChange',
    });



    // Watch form changes and notify parent
    const formData = watch();
    if (onDataChange) {
        onDataChange(formData);
    }


    return (
        <div className="w-full max-w-xl mx-auto h-full space-y-6 px-8 py-10 ">
            <Collapse
                defaultActiveKey={['1']}
                className={darkMode ? '[&_.ant-collapse-header]:bg-gray-800 [&_.ant-collapse-header]:text-gray-100 [&_.ant-collapse-content]:bg-gray-800 [&_.ant-collapse-content]:border-gray-700' : ''}
                items={[
                    {
                        key: '1',
                        label: 'Project Details (Optional)',
                        children: (
                            <div className="space-y-6">
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Project Name
                                    </label>
                                    <Controller
                                        name="projectName"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter project name"
                                                size="large"
                                                status={errors.projectName ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.projectName && (
                                        <p className="text-red-500 text-sm mt-1">{errors.projectName.message}</p>
                                    )}
                                </div>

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
                                                status={errors.subdomain ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600 [&_.ant-input-group-addon]:bg-gray-700 [&_.ant-input-group-addon]:text-gray-100 [&_.ant-input-group-addon]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.subdomain && (
                                        <p className="text-red-500 text-sm mt-1">{errors.subdomain.message}</p>
                                    )}
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Your project will be available at: https://{watch('subdomain') || 'your-subdomain'}.validateidea.io
                                    </p>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Description
                                    </label>
                                    <Controller
                                        name="description"
                                        control={control}
                                        render={({ field }) => (
                                            <Input.TextArea
                                                {...field}
                                                placeholder="Enter project description (optional)"
                                                rows={4}
                                                maxLength={500}
                                                showCount
                                                status={errors.description ? 'error' : ''}
                                                className={darkMode ? '[&_.ant-input]:bg-gray-700 [&_.ant-input]:text-gray-100 [&_.ant-input]:border-gray-600' : ''}
                                            />
                                        )}
                                    />
                                    {errors.description && (
                                        <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                        Visibility <span className="text-red-500">*</span>
                                    </label>
                                    <Controller
                                        name="visibility"
                                        control={control}
                                        render={({ field }) => (
                                            <Radio.Group {...field} size="large" className="w-full">
                                                <Radio value="public" className={`block mb-2 ${darkMode ? 'text-gray-200' : ''}`}>
                                                    <span className={darkMode ? 'text-gray-200' : ''}>Public</span>
                                                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Anyone can view this project
                                                    </p>
                                                </Radio>
                                                <Radio value="private" className={darkMode ? 'text-gray-200' : ''}>
                                                    <span className={darkMode ? 'text-gray-200' : ''}>Private</span>
                                                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Only you can view this project
                                                    </p>
                                                </Radio>
                                            </Radio.Group>
                                        )}
                                    />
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
                        label: 'SEO & Meta Tags (Optional)',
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
                                        Logo
                                    </label>
                                    <Upload
                                        listType="picture-card"
                                        maxCount={1}
                                        accept="image/*"
                                        className={darkMode ? '[&_.ant-upload]:bg-gray-700 [&_.ant-upload]:border-gray-600' : ''}
                                    >
                                        <div>
                                            <UploadOutlined className={darkMode ? 'text-gray-300' : ''} />
                                            <div className={`mt-2 ${darkMode ? 'text-gray-300' : ''}`}>Upload Logo</div>
                                        </div>
                                    </Upload>
                                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Recommended size: 200x200px
                                    </p>
                                </div>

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
