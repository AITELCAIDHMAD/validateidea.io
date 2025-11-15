import { isEmpty } from "../helper/helper-front-end";
import RenderSVG from "./Button/RenderSVG";

export default function RenderResolution({ resolution }: { resolution: string | null | undefined }) {
    // Handle null, undefined, or empty resolution2
    if (isEmpty(resolution)) {
        return (
            <div className="grid grid-cols-[auto_1fr] items-center gap-[4px]">
                <span className="text-[14px]">-</span>
            </div>
        );
    }

    const getDeviceType = (resolution: string): 'mobile' | 'tablet' | 'desktop' => {
        // Handle case where resolution doesn't contain 'x' or has invalid format
        if (!resolution.includes('x')) {
            return 'desktop';
        }

        const parts = resolution.split('x');
        if (parts.length < 2) {
            return 'desktop';
        }

        const width = Number(parts[0]);

        // Handle case where width is NaN or invalid
        if (isNaN(width) || width <= 0) {
            return 'desktop';
        }

        if (width <= 768) {
            return 'mobile';
        } else if (width <= 1024) {
            return 'tablet';
        } else {
            return 'desktop';
        }
    };

    const svgName: 'mobile' | 'tablet' | 'desktop' = getDeviceType(resolution || '');


    return (
        <div className="flex items-center gap-[4px]" data-tooltip-id="global" data-tooltip-content={resolution}>
            <RenderSVG name={svgName} context="device" format="svg" className="w-[200px] h-[200px] mr-[8px] " />
            <span className="text-[14px] whitespace-nowrap">{resolution}</span>
        </div>
    )
}