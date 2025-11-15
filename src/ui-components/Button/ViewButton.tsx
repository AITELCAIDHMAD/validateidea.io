import { EyeOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function ViewButton({ onClick }: { onClick: () => void }) {
    return (
        <Button data-tooltip-id="global" data-tooltip-content="View" icon={<EyeOutlined />} onClick={onClick} className="text-green-500 hover:text-green-700">
            View
        </Button>
    )
}