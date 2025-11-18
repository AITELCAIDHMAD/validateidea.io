export default function RenderSVG({ name, format = "svg", className, context, color }: { name: string, format?: string, className?: string, context?: string, color?: string }) {
    let parsedName = name ? name.toLowerCase().replace("headless", "")
        .replace("browser", "").replace("os", "").replace("device", "").trim().replace(/\s+/g, "-").replace(".", "-") : "nothing";
    if (parsedName === "other" && context) {
        parsedName = `other-${context}`
    }

    const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = "/svg/desktop.svg"; // Default fallback icon
    };

    return (
        <img
            src={`/svg/${parsedName}.${format}`}
            alt={name || "nothing"}
            className={`w-[20px] h-[20px] mr-[8px] ${className}`}
            onError={handleError}
            style={{ color: color || 'currentColor' }}
        />
    )
}