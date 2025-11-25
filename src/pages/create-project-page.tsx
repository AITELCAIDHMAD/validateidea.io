import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useGlobal } from "../context/globalContext";
import PricingModal from "../modals/PricingModal";
import EditTemplateStep2 from "../modals/project-steps/EditTemplateStep";
import ProjectDetailsStep from "../modals/project-steps/ProjectDetailsStep";
import SelectTemplateStep from "../modals/project-steps/SelectTemplateStep";
import NavigationBar from "./NavigationBar";



export default function CreateProjectPage() {
    const [openPricingModal, setOpenPricingModal] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const { userData } = useAuth();
    const [currentStep, setCurrentStep] = useState(0);
    const setTemplateData = useGlobal((state) => state.setTemplateData);
    const navigate = useNavigate();
    const setCollapsed = useGlobal((state) => state.setCollapsed);

    const steps = [
        {
            title: 'Select Template',
            content: <SelectTemplateStep onSelect={(template) => {
                setTemplateData(template);
                // move to next step
                setCurrentStep(currentStep + 1);
            }} />,
        },
        {
            title: 'Project Details',
            content: <ProjectDetailsStep />,
        },
        {
            title: 'Edit Template',
            content: <EditTemplateStep2 />,
        },
    ];


    useEffect(() => {
        setCollapsed(true);
    }, [currentStep]);


    return (
        <div className="w-full h-full px-6 py-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto">

            <div >


                <NavigationBar setCurrentStep={setCurrentStep} currentStep={currentStep} steps={steps} isLoading={isLoading} userData={userData} setOpenPricingModal={setOpenPricingModal} setIsLoading={setIsLoading} />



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