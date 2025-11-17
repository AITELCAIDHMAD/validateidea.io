import { ArrowLeftOutlined, ArrowRightOutlined, SaveOutlined } from "@ant-design/icons";
import { Breadcrumb, Button } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomizeTemplateAI from "../modals/project-steps/CustomizeTemplateAI";
import EditTemplateStep2 from "../modals/project-steps/EditTemplateStep";
import ProjectDetailsStep from "../modals/project-steps/ProjectDetailsStep";
import SelectTemplateStep, { Template } from "../modals/project-steps/SelectTemplateStep";
import { showSuccess } from "../notification/notification";

export default function CreateProjectPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [templateData, setTemplateData] = useState<Template | null>(null);
    const navigate = useNavigate();

    const steps = [
        {
            title: 'Select Template',
            content: <SelectTemplateStep />,
            onSelect: (template: Template) => {
                setTemplateData(template);
            },
        },
        {
            title: 'Project Details',
            content: <ProjectDetailsStep projectData={templateData} />,
        },

        {
            title: 'Customize Template',
            content: <CustomizeTemplateAI templateData={templateData} />,
        },
        {
            title: 'Edit Template',
            content: <EditTemplateStep2 templateData={templateData} />,
        },
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleFinish = () => {
        showSuccess('Project created successfully');
        navigate('/project');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            <Breadcrumb items={[
                {
                    title: 'Home',
                    href: '/dashboard',
                },
                {
                    title: 'Projects',
                    href: '/project',
                },
                {
                    title: 'Create Project',
                    href: '/project/create',
                },
            ]} />
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Project</h1>
                        <p className="text-gray-600 dark:text-gray-400">Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}</p>
                    </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                    <div>
                        {currentStep > 0 && <Button
                            onClick={handlePrevious}
                            disabled={currentStep === 0}
                            icon={<ArrowLeftOutlined />}
                        >
                            Previous
                        </Button>
                        }
                    </div>
                    <div>
                        {currentStep < steps.length - 1 ? <Button
                            type="primary"
                            onClick={handleNext}
                            icon={<ArrowRightOutlined />}
                        >
                            Next
                        </Button>
                            : <Button
                                type="primary"
                                onClick={handleFinish}
                                icon={<SaveOutlined />}
                            >
                                Finish
                            </Button>
                        }
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{steps[currentStep].title}</h2>
                    <div className="mb-6">
                        {steps[currentStep].content}
                    </div>

                </div>
            </div>
        </div>
    )
}