import { Button, Form, Input, Select, Steps, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useGlobal } from '../context/globalContext';
import { fetchServer2 } from '../fetchServer';
import { showError, showSuccess } from '../notification/notification';
import GenericModal from '../ui-components/GenericModal';


const IP_ADDRESS = '192.12.12.23';

interface AddDomainModalProps {
    data: any;
    onClose: () => void;
    onComplete?: (data: any) => void;
}

export default function AddDomainModal({ data, onClose, onComplete }: AddDomainModalProps) {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [domainData, setDomainData] = useState<{ domain: string; landingPageId: number; landingPageName: string; isSubdomain: boolean } | null>(null);


    const listDomains = useGlobal(state => state.listDomain);

    useEffect(() => {
        if (data) {
            form.setFieldsValue({
                isSubdomain: data.isSubdomain,
                domain: data?.domain,
                landingPageId: data?.landingPageId,
                landingPageName: data?.landingPageName
            });
        }
    }, [data]);

    const isSubdomain = (domain: string): boolean => {
        const parts = domain.split('.');
        return parts.length > 2;
    };

    const handleStepOne = async (values: any) => {
        const domain = values.domain.trim();
        const isSub = isSubdomain(domain);
        const selectedLandingPage = listDomains.find(lp => lp === values.domain);

        setDomainData({
            domain,
            landingPageId: values.landingPageId,
            landingPageName: selectedLandingPage || '',
            isSubdomain: isSub
        });

        setCurrentStep(1);
    };

    const handleStepTwo = async () => {
        setLoading(true);
        try {
            const selectedLandingPage = listDomains.find(lp => lp === domainData?.domain);
            const recordType = domainData?.isSubdomain ? 'CNAME' : 'A';
            const recordValue = domainData?.isSubdomain
                ? selectedLandingPage
                : IP_ADDRESS;

            const payload = {
                _id: data?._id,
                domain: domainData?.domain,
                landingPageId: domainData?.landingPageId,
                landingPageName: domainData?.landingPageName,
                recordType,
                recordValue,
                isSubdomain: domainData?.isSubdomain
            };

            // TODO: Add API call to create domain
            const response: any = await fetchServer2('/api/validateideaCustomDomain/createCustomDomain', payload);
            if (response.error) {
                showError('Failed to add domain');
                return;
            }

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
                            options={listDomains.map(lp => ({
                                label: lp,
                                value: lp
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
                                        ? listDomains.find(lp => lp === domainData.domain)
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
