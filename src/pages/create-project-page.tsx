import { ArrowLeftOutlined, ArrowRightOutlined, SaveOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import PricingModal from "../modals/PricingModal";
import CustomizeTemplateAI from "../modals/project-steps/CustomizeTemplateAI";
import EditTemplateStep2 from "../modals/project-steps/EditTemplateStep";
import ProjectDetailsStep from "../modals/project-steps/ProjectDetailsStep";
import SelectTemplateStep, { isValidTemplate, Template, TemplateFormData } from "../modals/project-steps/SelectTemplateStep";
import { showSuccess } from "../notification/notification";



export default function CreateProjectPage() {
    const [openPricingModal, setOpenPricingModal] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const { userData } = useAuth();
    const [currentStep, setCurrentStep] = useState(0);
    const templateData = useGlobal((state) => state.templateData);
    const setTemplateData = useGlobal((state) => state.setTemplateData);
    const navigate = useNavigate();
    const setCollapsed = useGlobal((state) => state.setCollapsed);

    const setFetchAgainUserData = useGlobal((state) => state.setFetchAgainUserData);
    const steps = [
        {
            title: 'Select Template',
            content: <SelectTemplateStep templateData={templateData} onSelect={(template) => {
                setTemplateData(template);
                // move to next step
                setCurrentStep(currentStep + 1);
            }} />,
        },
        {
            title: 'Project Details',
            content: <ProjectDetailsStep onDataChange={(data) => setTemplateData({ ...templateData, ...data } as Template)} projectData={templateData as unknown as Template} />,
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

    const handleFinish = async () => {

        setIsLoading(true);
        if (!userData?.isPaid) {

            const user = await fetchServer2('/api/validateideaUser/get2', {
                userId: userData?.userId,
                userEmail: userData?.userEmail,
            });

            if (user.error) return;



            if (!user?.isPaid) {
                setOpenPricingModal(true);
                return;
            }
        }

        const response: any = await fetchServer2('/api/validateideaProject/createProject', templateData as any);

        setIsLoading(false);

        if (response.error) {
            return;
        }


        await setFetchAgainUserData(new Date().getTime());




        showSuccess('Project created successfully');
        setCollapsed(false);
        navigate('/project');

    };

    return (
        <div className="w-full h-full px-6 py-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto">

            <div >


                <div className="flex justify-between items-center py-[10px]">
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
                            disabled={!isValidTemplate(templateData as TemplateFormData)}
                        >
                            Next
                        </Button>
                            : <Button
                                type="primary"
                                onClick={handleFinish}
                                icon={<SaveOutlined />}
                                disabled={templateData === null || isLoading}
                                loading={isLoading}
                            >
                                Finish
                            </Button>
                        }
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800  rounded-lg shadow-md">
                    <div className="w-full h-full">
                        {steps[currentStep].content}
                    </div>

                </div>
            </div>
            {openPricingModal && <PricingModal onClose={() => setOpenPricingModal(false)} />}
        </div >
    )
}