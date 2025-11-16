import { Skeleton } from 'antd';
import { getCountry } from '../helper/flags-front-end';
import { calculateTimeAgo } from '../helper/helper-front-end';
import { capitalize } from '../helper/utils';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import { RecordingResult } from '../pages/recording-page/RecordingTable';
import Favicon from '../ui-components/Button/Favicon';
import RenderSVG from '../ui-components/Button/RenderSVG';
import RenderResolution from '../ui-components/RenderResoltion';


export default function UserDetails({ data, isLoading }: { data: RecordingResult | null, isLoading: boolean }) {
    const { isMobile, isTablet } = useDeviceDetection();

    if (isLoading) {
        return <Skeleton title={false} paragraph={{ rows: 2, width: "100%" }} active />
    }


    if (!data) {
        return <div className="w-full h-fit flex justify-center bg-gradient-to-br from-white to-gray-50 dark:from-main-dark2 dark:to-gray-900 shadow-xl rounded-[16px] border border-gray-100 dark:border-gray-800 backdrop-blur-sm">
            <div className="flex items-center justify-center px-[16px] py-[12px] w-full">
                <div className="flex items-center gap-[8px] bg-white/80 dark:bg-gray-800/80 px-[16px] py-[10px] rounded-[12px] shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]">
                    <svg className="w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-300 text-[13px] sm:text-[14px] font-medium tracking-wide">
                        No data available
                    </span>
                </div>
            </div>
        </div>
    }



    if (isMobile || isTablet) {
        return (<div className="w-full h-fit flex justify-center  shadow-lg rounded-[12px] border-0 mb-[5px]">
            <div className="flex flex-row flex-wrap items-center justify-center gap-[5px] px-[5px] sm:px-[5px]">
                <div className="flex items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[12px] sm:px-[16px] py-[8px] rounded-[8px]">
                    <span data-tooltip-id="global" data-tooltip-content={`${getCountry(data?.country)?.countryName} ${data?.city != "unknown" && `, ${data?.city}`}`} className="text-gray-900 dark:text-white text-[12px] sm:text-[14px] font-medium">
                        {getCountry(data?.country)?.flag || '🌐'} {getCountry(data?.country)?.countryName} {data?.city != "unknown" && `, ${data?.city}`}
                    </span>
                </div>

                {['browser', 'device', 'os'].map(type => (
                    type === 'viewport' ? <div key={type} className="flex justify-center items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[8px] py-[6px] rounded-[6px] shrink-0">
                        <RenderResolution resolution={data?.[type]} />
                    </div> : <div key={type} className="flex items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[12px] sm:px-[16px] py-[8px] rounded-[8px]">
                        <RenderSVG name={data?.[type]} context={type} />
                        <span data-tooltip-id="global" data-tooltip-content={data?.[type]} className="text-gray-900 dark:text-white text-[12px] sm:text-[14px] font-medium">
                            {capitalize(data?.[type])}
                        </span>
                    </div>
                ))}

                <div data-tooltip-id="global" data-tooltip-content={data?.timestamp} className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-[16px] py-[8px] rounded-[8px] text-[12px] sm:text-[14px] font-medium">
                    {calculateTimeAgo(data?.timestamp || new Date().toISOString())}
                </div>

                <div data-tooltip-id="global" data-tooltip-content={`Referrer: ${data?.referrer}`} className="bg-green-100 text-green-800 dark:bg-gray-900 dark:text-gray-300 w-[32px] h-[32px] flex items-center justify-center rounded-[6px] text-[11px] sm:text-[13px] font-medium shrink-0">
                    <Favicon domain={data?.referrer} />
                </div>
            </div>
        </div>)
    }



    return (
        <div className="w-full h-fit flex justify-center shadow-lg rounded-[8px] border-0">
            <div className="flex items-center justify-center gap-[4px] px-[12px] py-[8px] overflow-x-auto whitespace-nowrap w-full">

                <div className="flex items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[8px] py-[6px] rounded-[6px] shrink-0">
                    <span data-tooltip-id="global" data-tooltip-content={`${getCountry(data?.country)?.countryName} ${data?.city != "unknown" && `, ${data?.city}`}`} className="text-gray-900 dark:text-white text-[11px] sm:text-[13px] font-medium">
                        {getCountry(data?.country)?.flag || '🌐'} {getCountry(data?.country)?.countryName} {data?.city != "unknown" && `, ${data?.city}`}
                    </span>
                </div>

                {['os', 'browser', 'device', 'viewport'].map(type => (
                    type === 'viewport' ? <div key={type} className="flex justify-center items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[8px] py-[6px] rounded-[6px] shrink-0">
                        <RenderResolution resolution={data?.[type]} />
                    </div> : <div key={type} className="flex justify-center items-center gap-[2px] bg-gray-50 dark:bg-gray-700 px-[8px] py-[6px] rounded-[6px] shrink-0">
                        <RenderSVG name={data?.[type]} context={type} />
                        <span data-tooltip-id="global" data-tooltip-content={data?.[type]} className="text-gray-900 dark:text-white text-[11px] sm:text-[13px] font-medium">
                            {capitalize(data?.[type])}
                        </span>
                    </div>
                ))}


                <div data-tooltip-id="global" data-tooltip-content={data?.timestamp} className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-[12px] py-[6px] rounded-[6px] text-[11px] sm:text-[13px] font-medium shrink-0">
                    {calculateTimeAgo(data?.timestamp || new Date().toISOString())}
                </div>

                <div data-tooltip-id="global" data-tooltip-content={`Referrer: ${data?.referrer} | URL: ${data?.full_url}`} className="bg-green-100 text-green-800 dark:bg-gray-900 dark:text-gray-300 w-[32px] h-[32px] flex items-center justify-center rounded-[6px] text-[11px] sm:text-[13px] font-medium shrink-0">
                    <Favicon domain={data?.referrer} />
                </div>
            </div>
        </div>
    );
}
