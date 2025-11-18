
export default function Favicon({ domain, size = 16 }: { domain: string, size?: number }) {
    if (!domain) {
        return <div className="w-[16px] h-[16px]" />;
    }

    return (
        <div className="w-[16px] h-[16px]">
            <img
                src={`https://${domain}/favicon.ico`}
                alt="favicon"
                width={size}
                height={size}
                style={{ borderRadius: 4 }}
                className="opacity-100"
                onError={(e) => {
                    // Fallback to Google favicon service if direct favicon fails
                    e.currentTarget.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
                }}
            />
        </div>
    );
}
