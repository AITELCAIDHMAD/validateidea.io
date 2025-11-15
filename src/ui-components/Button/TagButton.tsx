import { Button, Tag } from "antd";
import { SettingOutlined } from "@ant-design/icons";

export default function TagButton({onClick, text, color}: {onClick?: () => void, text: string, color: string }) {
    return (
        <Tag
            onClick={onClick ? onClick : undefined}
            className={`text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 ${color}`}
        >
            {text}
        </Tag>
    )
}