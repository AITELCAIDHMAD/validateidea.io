import { Button, Form, Input, Select, Steps, Typography } from 'antd';
import { useState } from 'react';
import { showError, showSuccess } from '../notification/notification';
import GenericModal from '../ui-components/GenericModal';


const IP_ADDRESS = '192.12.12.23';

interface AddDomainModalProps {
    open: boolean;
    onClose: () => void;
    onComplete?: (data: any) => void;
}

export default function AddDomainModal({ open, onClose, onComplete }: AddDomainModalProps) {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [domainData, setDomainData] = useState<{ domain: string; landingPageId: number; landingPageName: string; isSubdomain: boolean } | null>(null);

    // Mock landing pages data - replace with actual data from API
    const landingPages = [
        { id: 1, name: 'Landing Page 1', cname: 'lp1.yourdomain.com' },
        { id: 2, name: 'Landing Page 2', cname: 'lp2.yourdomain.com' },
        { id: 3, name: 'Landing Page 3', cname: 'lp3.yourdomain.com' },
    ];

    const isSubdomain = (domain: string): boolean => {
        const parts = domain.split('.');
        return parts.length > 2;
    };

    const handleStepOne = async (values: any) => {
        const domain = values.domain.trim();
        const isSub = isSubdomain(domain);
        const selectedLandingPage = landingPages.find(lp => lp.id === values.landingPageId);

        setDomainData({
            domain,
            landingPageId: values.landingPageId,
            landingPageName: selectedLandingPage?.name || '',
            isSubdomain: isSub
        });

        setCurrentStep(1);
    };

    const handleStepTwo = async () => {
        setLoading(true);
        try {
            const selectedLandingPage = landingPages.find(lp => lp.id === domainData?.landingPageId);
            const recordType = domainData?.isSubdomain ? 'CNAME' : 'A';
            const recordValue = domainData?.isSubdomain
                ? selectedLandingPage?.cname
                : IP_ADDRESS;

            const payload = {
                domain: domainData?.domain,
                landingPageId: domainData?.landingPageId,
                landingPageName: domainData?.landingPageName,
                recordType,
                recordValue,
                isSubdomain: domainData?.isSubdomain
            };

            // TODO: Add API call to create domain
            console.log('Creating domain with DNS record:', payload);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            showSuccess('Domain added successfully');
            form.resetFields();
            setCurrentStep(0);
            setDomainData(null);
            onComplete?.(payload);
            onClose();
        } catch (error) {
            showError('Failed to add domain');
            console.error('Error adding domain:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        form.resetFields();
        setCurrentStep(0);
        setDomainData(null);
        onClose();
    };

    const handleBack = () => {
        setCurrentStep(0);
    };

    return (
        <GenericModal
            title="Add New Domain"
            onCancel={handleCancel}
            footer={null}
            width={600}
        >
            <Steps
                current={currentStep}
                className="mb-6"
                items={[
                    { title: 'Domain & Landing Page' },
                    { title: 'Setup DNS' }
                ]}
            />

            {currentStep === 0 && (
                <Form form={form} layout="vertical" onFinish={handleStepOne} className="mt-4">
                    <Form.Item
                        label="Domain Name"
                        name="domain"
                        rules={[
                            { required: true, message: 'Please enter domain name' },
                            {
                                pattern: /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?(\.[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?)*\.[a-zA-Z]{2,}$/,
                                message: 'Please enter a valid domain name'
                            }
                        ]}
                    >
                        <Input
                            placeholder="example.com or subdomain.example.com"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Select Landing Page"
                        name="landingPageId"
                        rules={[
                            { required: true, message: 'Please select a landing page' }
                        ]}
                    >
                        <Select
                            placeholder="Select a landing page"
                            size="large"
                            options={landingPages.map(lp => ({
                                label: lp.name,
                                value: lp.id
                            }))}
                        />
                    </Form.Item>

                    <Form.Item className="mb-0 flex justify-end gap-2">

                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                        >
                            Next
                        </Button>
                    </Form.Item>
                </Form>
            )}

            {currentStep === 1 && (
                <div className="mt-4">
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h3 className="text-base font-semibold mb-3">DNS Configuration Instructions</h3>

                        <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded border border-blue-200 dark:border-blue-800">
                            <div className="text-sm mb-1">
                                <strong>Record Type:</strong>
                                <Typography.Text copyable className="ml-2">
                                    {domainData?.isSubdomain ? 'CNAME' : 'A'}
                                </Typography.Text>
                            </div>
                            <div className="text-sm mb-1">
                                <strong>Name/Host:</strong>
                                <Typography.Text copyable className="ml-2">
                                    {domainData?.isSubdomain ? domainData.domain.split('.')[0] : '@'}
                                </Typography.Text>
                            </div>
                            <div className="text-sm">
                                <strong>Value:</strong>
                                <Typography.Text copyable className="ml-2">
                                    {domainData?.isSubdomain
                                        ? landingPages.find(lp => lp.id === domainData.landingPageId)?.cname
                                        : '192.12.12.23'}
                                </Typography.Text>
                            </div>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                            Note: DNS changes may take up to 48 hours to propagate.
                        </p>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <Button onClick={handleBack} size="large">
                            Back
                        </Button>

                        <Button
                            type="primary"
                            onClick={handleStepTwo}
                            loading={loading}
                            size="large"
                        >
                            Add Domain
                        </Button>
                    </div>
                </div>
            )}
        </GenericModal>
    );
}
