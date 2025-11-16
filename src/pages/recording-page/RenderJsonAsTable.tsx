import { Popover, Typography } from "antd";
import { isEmpty } from "../../helper/helper-front-end";

export default function RenderJsonAsTable({ customData, placement = "rightTop" }: { customData: Record<string, any>, placement?: "rightTop" | "right" | "left" | "top" | "bottom" }) {

    if (isEmpty(customData) || Object.keys(customData)?.length === 0) {
        return <div className="text-gray-900 dark:text-gray-100">-</div>;
    }


    const content = (
        <div className="max-h-[300px] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-main-dark2 border-b border-gray-100 dark:border-gray-700 px-[16px] py-[8px] flex">
                <div className="w-1/2 text-left text-gray-600 dark:text-gray-400 font-medium">Key</div>
                <div className="w-1/2 text-left text-gray-600 dark:text-gray-400 font-medium">Value</div>
            </div>
            <div className="px-[16px]">
                {Object.entries(customData).map(([key, value]) => (
                    <div key={key} className="flex py-[8px] border-b border-gray-100 dark:border-gray-700">
                        <Typography.Text className="w-1/2 text-left dark:text-gray-300 font-bold">{key}</Typography.Text>
                        <Typography.Text className="w-1/2 text-left dark:text-gray-300">{String(value) || '-'}</Typography.Text>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <Popover
            content={content}
            trigger="hover"
            placement={placement || "rightTop"}
            overlayClassName="w-[300px]"
            overlayStyle={{
                backgroundColor: 'var(--bg-color)',
                borderColor: 'var(--border-color)'
            }}
        >
            <div className="cursor-help decoration-dotted underline  flex items-center justify-start">
                <svg className="inline-block w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
                {Object.keys(customData).length > 0 ? Object.keys(customData).length + " custom properties" : "-"}
            </div>
        </Popover>
    );
}