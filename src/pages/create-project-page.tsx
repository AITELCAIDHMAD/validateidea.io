import { ArrowLeftOutlined, ArrowRightOutlined, SaveOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobal } from "../context/globalContext";
import CustomizeTemplateAI from "../modals/project-steps/CustomizeTemplateAI";
import EditTemplateStep2 from "../modals/project-steps/EditTemplateStep";
import ProjectDetailsStep from "../modals/project-steps/ProjectDetailsStep";
import SelectTemplateStep, { Template } from "../modals/project-steps/SelectTemplateStep";
import { showSuccess } from "../notification/notification";

export default function CreateProjectPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [templateData, setTemplateData] = useState<Template | null>(null);
    const navigate = useNavigate();
    const setCollapsed = useGlobal((state) => state.setCollapsed);
    const steps = [
        {
            title: 'Select Template',
            content: <SelectTemplateStep onSelect={setTemplateData} />,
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


    useEffect(() => {
        setCollapsed(true);
    }, [currentStep]);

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
        setCollapsed(false);
        navigate('/project');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">

            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Project</h1>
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

                <div className="bg-white dark:bg-gray-800  rounded-lg shadow-md">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{steps[currentStep].title}</h2>
                    <div className="mb-6">
                        {steps[currentStep].content}
                    </div>

                </div>
            </div>
        </div>
    )
}