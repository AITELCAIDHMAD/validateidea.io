import { Modal } from 'antd';
import CloseIcon from '../ui-components/Button/CloseIcon';

interface CustomPropertyModalProps {
    onClose: () => void;
}

export default function CustomPropertyModal({ onClose }: CustomPropertyModalProps) {
    return (
        <Modal
            maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
            closeIcon={<CloseIcon />}
            title="Configure Custom Properties"
            open={true}
            onCancel={onClose}
            footer={null}
            width={600}
            className="dark:bg-main-dark2"
        >
            <div className="p-[16px]">
                <div className="space-y-[16px]">
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-[8px] p-[16px]">
                        <h3 className="text-[16px] font-semibold text-blue-800 dark:text-blue-200 mb-[8px]">
                            How to Add Custom Properties
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 text-[14px] mb-[12px]">
                            use global variable <code className="text-blue-600 dark:text-blue-400 font-mono"> <span className='text-red-500'>bugRecorder</span></code> to add custom properties to your website.
                            <span className='text-red-500 dark:text-red-500 text-[12px]'> (camelCase with capital “R”)</span>
                        </p>

                        <div className="space-y-[12px]">
                            <div className="bg-gray-100 dark:bg-main-dark2 rounded-[6px] p-[12px] border">
                                <p className="text-[12px] text-gray-600 dark:text-gray-400 mb-[4px] font-medium">
                                    Method 1: Add Property
                                </p>
                                <code className="text-[14px] text-green-700 dark:text-green-300 font-mono">
                                    bugRecorder.add("key", "value")
                                </code>
                            </div>

                            <div className="bg-gray-100 dark:bg-main-dark2 rounded-[6px] p-[12px] border">
                                <p className="text-[12px] text-gray-600 dark:text-gray-400 mb-[4px] font-medium">
                                    Method 2: Set Property
                                </p>
                                <code className="text-[14px] text-green-700 dark:text-green-300 font-mono">
                                    bugRecorder.set("key", "value")
                                </code>
                            </div>
                        </div>

                        <div className="mt-[12px] p-[12px] bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-[6px]">
                            <p className="text-[14px] text-yellow-800 dark:text-yellow-200">
                                <strong>Note:</strong> the custom properties will automatically
                                appear in your dashboard and can be used for tracking and analytics.
                            </p>
                        </div>

                        <div className="mt-[12px]">
                            <p className="text-[12px] text-gray-600 dark:text-gray-400">
                                Example: <code className="text-blue-600 dark:text-blue-400 font-mono">bugRecorder.add("user_role", "admin")</code>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    )
}