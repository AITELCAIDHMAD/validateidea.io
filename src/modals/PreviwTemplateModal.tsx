import { DesktopOutlined, MobileOutlined, TabletOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { useState } from "react";
import GenericModal from "../ui-components/GenericModal";
import IframeViewer from "../ui-components/IframeViewer";

interface PreviewTemplateModalProps {
    onClose: () => void;
    template: {
        name: string;
        html: string;
    } | null;
}

type DeviceType = 'mobile' | 'tablet' | 'desktop';

export default function PreviewTemplateModal({ onClose, template }: PreviewTemplateModalProps) {
    const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');

    const deviceButtons = [
        { type: 'mobile' as DeviceType, icon: <MobileOutlined />, label: 'Mobile' },
        { type: 'tablet' as DeviceType, icon: <TabletOutlined />, label: 'Tablet' },
        { type: 'desktop' as DeviceType, icon: <DesktopOutlined />, label: 'Desktop' }
    ];

    return (
        <GenericModal
            onCancel={onClose}
            footer={null}
            width="95vw"
            title={
                <div className="flex flex-col items-center gap-4 pr-8">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                        Preview: {template?.name}
                    </h3>
                </div>
            }
        >
            <div className="flex flex-col gap-4">
                <div className="flex justify-center gap-2">
                    {deviceButtons.map((device) => (
                        <button
                            key={device.type}
                            onClick={() => setSelectedDevice(device.type)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${selectedDevice === device.type
                                ? 'bg-blue-500 text-white shadow-md'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                        >
                            {device.icon}
                            <span className="hidden sm:inline">{device.label}</span>
                        </button>
                    ))}
                </div>
                <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-2 min-h-[70vh] flex items-center justify-center">
                    {template?.html && template.html.length > 0 ? (
                        <div key={selectedDevice} className="w-full h-full flex items-center justify-center">
                            <IframeViewer
                                html={template.html}
                                viewport={selectedDevice}
                            />
                        </div>
                    ) : template ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <Spin size="large" />
                        </div>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                            No template selected
                        </div>
                    )}
                </div>
            </div>
        </GenericModal>
    );
}
