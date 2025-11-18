import { DeleteOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function DeleteButton({ onClick, title, label = "Delete", size = 'middle', type = 'dashed', tooltip }: { onClick: () => void, title?: string, label?: string, size?: 'small' | 'middle' | 'large', type?: 'dashed' | 'primary' | 'link' | 'text' | 'default' | 'ghost', tooltip?: string }) {
    return (
        <Button
            data-tooltip-id="global"
            data-tooltip-content={tooltip}
            icon={<DeleteOutlined />}
            onClick={onClick}
            className="text-red-500 hover:text-red-700"
            size={size}
            type={type as any}
        >
            {label !== null && label !== undefined ? label : "Delete"}
        </Button>
    )
}