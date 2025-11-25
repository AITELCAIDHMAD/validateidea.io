import { ArrowLeftOutlined, ArrowRightOutlined, SaveOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import { isValidTemplate, TemplateFormData } from "../modals/project-steps/SelectTemplateStep";
import { showSuccess } from "../notification/notification";


export default function NavigationBar({ setCurrentStep, currentStep, steps, isLoading, userData, setOpenPricingModal, setIsLoading }: { setCurrentStep: (step: number) => void, currentStep: number, steps: any[], isLoading: boolean, userData: any, setOpenPricingModal: (open: boolean) => void, setIsLoading: (loading: boolean) => void }) {
    const setFetchAgainUserData = useGlobal((state) => state.setFetchAgainUserData);


    const templateData = useGlobal((state) => state.templateData);


    const setCollapsed = useGlobal((state) => state.setCollapsed);
    const navigate = useNavigate();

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

            setIsLoading(false);
            if (user.error) return;



            if (!user?.isPaid) {
                setOpenPricingModal(true);
                setIsLoading(false);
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
        <div className="flex justify-between items-center ">
            <div>
                {currentStep > 0 && <Button
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    icon={<ArrowLeftOutlined />}
                    className="font-bold"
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
                    className="font-bold"
                >
                    Next
                </Button>
                    : <Button
                        type="primary"
                        onClick={handleFinish}
                        icon={<SaveOutlined />}
                        disabled={templateData === null || isLoading}
                        loading={isLoading}
                        className="font-bold"
                    >
                        Finish
                    </Button>
                }
            </div>
        </div>)
}