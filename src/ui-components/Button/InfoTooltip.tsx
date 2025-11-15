import { InfoCircleOutlined } from "@ant-design/icons";

export default function InfoTooltip({ text, className }: { text: string, className?: string }) {
    return (
        <InfoCircleOutlined data-tooltip-id="global" data-tooltip-content={text} data-tooltip-float={true} className={className} />
    )
}   