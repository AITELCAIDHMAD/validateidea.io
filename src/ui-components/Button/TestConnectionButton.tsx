import { CheckOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function TestConnectionButton({ onClick, title, loading, disabled, label = "Test Connection", size = 'middle', type = 'dashed' }: { onClick: () => void, title?: string, loading?: boolean, disabled?: boolean, label?: string, size?: 'small' | 'middle' | 'large', type?: 'dashed' | 'primary' | 'link' | 'text' | 'default' | 'ghost' }) {
    return (
        <Button data-tooltip-id="global" data-tooltip-content={title} icon={<CheckOutlined />} onClick={onClick} className="text-green-500 hover:text-green-700" size={size} type={type as any} loading={loading} disabled={disabled}>
            {label !== null && label !== undefined ? label : "Test Connection"}
        </Button>
    )
}