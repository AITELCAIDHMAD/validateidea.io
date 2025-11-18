import { SaveOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function SaveButton({ onClick, loading, disabled, tooltip, label = "Save", size = 'middle', type = 'primary', id }: { onClick: () => void, loading?: boolean, disabled?: boolean, tooltip?: string, label?: string, size?: 'small' | 'middle' | 'large', type?: 'dashed' | 'primary' | 'link' | 'text' | 'default' | 'ghost', id?: string }) {
    return (
        <Button id={id} variant={type as any} data-tooltip-id="global" data-tooltip-content={tooltip} icon={<SaveOutlined />} onClick={onClick} size={size} type={type as any} loading={loading} disabled={disabled} className={`bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 px-[16px] py-[8px] h-auto font-bold shadow-md rounded-md transition-all duration-200 flex items-center gap-[8px] hover:scale-105 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        >
            {label !== null && label !== undefined ? label : "Save"}
        </Button>
    )
}