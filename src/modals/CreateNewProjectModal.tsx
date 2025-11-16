import { Steps } from 'antd';
import { useState } from 'react';
import GenericModal from '../ui-components/GenericModal';
import CustomizeTemplateAI from './project-steps/CustomizeTemplateAI';
import EditTemplateStep2 from './project-steps/EditTemplateStep';
import ProjectDetailsStep from './project-steps/ProjectDetailsStep';
import SelectTemplateStep from './project-steps/SelectTemplateStep';

interface CreateNewProjectModalProps {
    open: boolean;
    onClose: () => void;
    onComplete?: (data: any) => void;
}

export default function CreateNewProjectModal({ open, onClose, onComplete }: CreateNewProjectModalProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [projectData, setProjectData] = useState<any>({});
    const [templateHtml, setTemplateHtml] = useState<string>('');
    const steps = [
        {
            title: 'Project Details',
            content: <ProjectDetailsStep />,
        },
        {
            title: 'Select Template',
            content: <SelectTemplateStep />,
            onSelect: (templateHtml: string) => {
                setTemplateHtml(templateHtml);
            },
        },
        {
            title: 'Customize Template',
            content: <CustomizeTemplateAI templateHtml={templateHtml} />,
        },
        {
            title: 'Edit Template',
            content: <EditTemplateStep2 />,
        },
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleFinish = () => {
        if (onComplete) {
            onComplete(projectData);
        }
        onClose();
    };

    return (
        <GenericModal
            title="Create New Project"
            onCancel={onClose}
            width={"100%"}
        >
            <div className="bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 p-[24px]">

                <br />
                <br />

                <div className="flex justify-between items-center mb-8">
                    {currentStep > 0 && (
                        <button
                            onClick={handlePrev}
                            className="px-4 py-2 rounded bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
                        >
                            Previous
                        </button>
                    )}

                    {currentStep === 0 && <div></div>}

                    {currentStep < steps.length - 1 ? (
                        <button
                            onClick={handleNext}
                            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                        >
                            Next
                        </button>
                    ) : (
                        <button
                            onClick={handleFinish}
                            className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"
                        >
                            Save
                        </button>
                    )}
                </div>

                <Steps
                    current={currentStep}
                    items={steps.map(step => ({ title: step.title }))}
                    className="mb-8 dark:[&_.ant-steps-item-title]:text-gray-300 dark:[&_.ant-steps-item-description]:text-gray-400"
                />

                <div className="min-h-[400px] mb-6">
                    {steps[currentStep].content}
                </div>
            </div>
        </GenericModal>
    );
}
