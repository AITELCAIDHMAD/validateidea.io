import { CheckOutlined, CopyOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";

export default function CopyButtonAnimation({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 2000); // Reset after 2 seconds
    };

    return (
        <Button
            data-tooltip-id="global"
            data-tooltip-content="Copy"
            type="text"
            className={`absolute top-2 right-2 transition-all duration-200 ${copied ? 'text-green-500' : ''
                }`}
            onClick={handleCopy}
            icon={copied ? <CheckOutlined /> : <CopyOutlined />}
        >
            {copied ? 'Copied!' : 'Copy'}
        </Button>
    )
}