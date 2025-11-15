import { EditOutlined } from "@ant-design/icons";
import { Button } from "antd";

export default function EditButton({ onClick }: { onClick: () => void }) {
    return (
        <Button data-tooltip-id="global" data-tooltip-content="Edit" icon={<EditOutlined />} onClick={onClick} className="text-blue-500 hover:text-blue-700">
            Edit
        </Button>
    )
}