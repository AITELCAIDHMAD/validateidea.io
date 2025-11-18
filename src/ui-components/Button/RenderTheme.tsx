import { Tag } from "antd";

export default function RenderTheme({ theme, isServer = false }: { theme: number, isServer?: boolean }) {
    return (
        <div className="text-gray-900 dark:text-gray-100">

            {isServer ? (
                "-"
            ) : (
                <Tag color={theme === 1 ? 'blue' : 'green'} className="text-[12px] gap-[4px]">
                    {theme === 1 ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </Tag>
            )}
        </div>
    )
}