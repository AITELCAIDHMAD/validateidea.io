import { CopyOutlined } from "@ant-design/icons";
import { Button } from "antd";


export default function DuplicateButton({ onClick, title, label = "Duplicate", loading, size = 'middle', type = 'dashed' }: { onClick: () => void, title?: string, label?: string, loading?: boolean, size?: 'small' | 'middle' | 'large', type?: 'dashed' | 'primary' | 'link' | 'text' | 'default' | 'ghost' }) {
    return (
        <Button data-tooltip-id="global" data-tooltip-content={title} loading={loading} icon={<CopyOutlined />} onClick={onClick} className="text-blue-500 hover:text-blue-700" size={size} type={type as any}>
            {label}
        </Button>
    )
}

