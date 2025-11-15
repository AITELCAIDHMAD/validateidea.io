import { Tag } from "antd";
export default function RenderDomain({ name, color }: { name: string, color?: string }) {
    return (
        <Tag color={color} >{name}</Tag>
    )
}