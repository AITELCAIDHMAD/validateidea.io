import { SettingOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function SettingButton({ onClick, title, label = "Settings", size = 'middle', type = 'dashed' }: { onClick: () => void, title?: string, label?: string, size?: 'small' | 'middle' | 'large', type?: 'dashed' | 'primary' | 'link' | 'text' | 'default' | 'ghost' }) {
    return (
        <Button
            data-tooltip-id="global"
            data-tooltip-content={title}
            icon={<SettingOutlined />}
            onClick={onClick}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            size={size}
            title={title}
            type={type as any}
        >
            {label !== null && label !== undefined ? label : "Settings"}
        </Button>
    )
}