export default function RenderIcon({name,format="svg",className,context}: {name: string,format?: string,className?: string,context?: string}) {
    let parsedName = name ? name.toLowerCase()
    .replace("browser", "").replace("os", "").replace("device", "").trim().replace(/\s+/g, "-").replace(".", "-") : "nothing";
    if(parsedName === "other" && context) {
        parsedName = `other-${context}`
    }

    const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = "/svg/desktop.svg"; // Default fallback icon
    };

    return (
        <img 
            src={`/svg/${parsedName}.${format}`} 
            alt={name || "nothing"} 
            className={`${className}`}
            onError={handleError}
        />
    )
}