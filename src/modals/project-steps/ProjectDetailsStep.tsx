import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Radio } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useTheme } from '../../context/ThemeContext';

const projectDetailsSchema = z.object({
    projectName: z.string().min(1, 'Project name is required').max(100, 'Project name must be less than 100 characters'),
    visibility: z.enum(['public', 'private']),
});

type ProjectDetailsFormData = z.infer<typeof projectDetailsSchema>;

interface ProjectDetailsStepProps {
    onDataChange?: (data: ProjectDetailsFormData) => void;
}

export default function ProjectDetailsStep({ onDataChange }: ProjectDetailsStepProps) {
    const { darkMode } = useTheme();

    const {
        control,
        formState: { errors },
        watch,
    } = useForm<ProjectDetailsFormData>({
        resolver: zodResolver(projectDetailsSchema),
        defaultValues: {
            projectName: '',
            visibility: 'public',
        },
        mode: 'onChange',
    });

    // Watch form changes and notify parent
    const formData = watch();
    if (onDataChange) {
        onDataChange(formData);
    }

    return (
        <div className="w-full h-full space-y-6">
            <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    Project Name <span className="text-red-500">*</span>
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
                    Visibility <span className="text-red-500">*</span>
                </label>
                <Controller
                    name="visibility"
                    control={control}
                    render={({ field }) => (
                        <Radio.Group {...field} size="large">
                            <Radio value="public" className={darkMode ? 'text-gray-200' : ''}>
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
    );
}
