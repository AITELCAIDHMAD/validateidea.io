import { Button, Form, Input, message } from 'antd';
import { useState } from 'react';
import GenericModal from '../ui-components/GenericModal';

interface AddDomainModalProps {
    open: boolean;
    onClose: () => void;
    onComplete?: (data: any) => void;
}

export default function AddDomainModal({ open, onClose, onComplete }: AddDomainModalProps) {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values: any) => {
        setLoading(true);
        try {
            // TODO: Add API call to create domain
            console.log('Creating domain:', values);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            message.success('Domain added successfully');
            form.resetFields();
            onComplete?.(values);
            onClose();
        } catch (error) {
            message.error('Failed to add domain');
            console.error('Error adding domain:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <GenericModal
            title="Add New Domain" onCancel={handleCancel} footer={null} width={600}>
            <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-4">
                <Form.Item
                    label="Domain Name"
                    name="name"
                    rules={[
                        { required: true, message: 'Please enter domain name' },
                        {
                            pattern: /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?(\.[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?)*\.[a-zA-Z]{2,}$/,
                            message: 'Please enter a valid domain name'
                        }
                    ]}
                >
                    <Input
                        placeholder="example.com"
                        size="large"
                    />
                </Form.Item>

                <Form.Item
                    label="Description"
                    name="description"
                    rules={[
                        { required: true, message: 'Please enter description' }
                    ]}
                >
                    <Input.TextArea
                        placeholder="Enter domain description"
                        rows={4}
                        size="large"
                    />
                </Form.Item>

                <Form.Item className="mb-0 flex justify-end gap-2">
                    <Button onClick={handleCancel} size="large">
                        Cancel
                    </Button>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        size="large"
                    >
                        Add Domain
                    </Button>
                </Form.Item>
            </Form>
        </GenericModal>
    );
}
