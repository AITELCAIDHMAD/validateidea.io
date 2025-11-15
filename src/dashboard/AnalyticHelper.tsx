import { continents, countryFlags } from "../helper/flags-front-end";
import { formatFromSeconds } from "../helper/helper-front-end";
import { formatLanguage } from "../helper/LanguageFormat";
import { capitalize } from "../helper/utils";
import Favicon from "../ui-components/Button/Favicon";
import RenderSVG from "../ui-components/Button/RenderSVG";
import RenderResolution from "../ui-components/RenderResoltion";

export type columnNameType = "page" | "channel" | "continent" | "country" | "region" | "city" | "browser" | "os" | "device" | "timezone" | "language" | "dark_mode" | "referrer" | "custom_data" | "viewport" | "utm_source" | "utm_medium" | "utm_campaign" | "utm_content" | "utm_term";


const renderIcon = (activeTab: columnNameType, record: any) => {




    switch (activeTab) {
        case "viewport":
            return <div className="w-[20px] h-[20px]"><RenderResolution resolution={record.name} /></div>
        case "referrer":
            return <Favicon domain={record.name} />

        case "browser":
            return <RenderSVG name={record.name} context={activeTab} />

        case "os":
            return <RenderSVG name={record.name} context={activeTab} />

        case "device":
            return <RenderSVG name={record.name} context={activeTab} />

        case "dark_mode":
            return record.name == "Dark mode" ? (
                <span className="text-[12px] text-gray-800 dark:text-gray-200">🌙</span>
            ) : (
                <span className="text-[12px] text-gray-800 dark:text-gray-200">🌞</span>
            )

        case "continent":
            return <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{continents[record.name]?.flag}</span>


        case "country":
            return <span className="mr-2 text-[16px] sm:text-[18px]">{countryFlags[record.name]?.flag} {countryFlags[record.name]?.countryName}</span>

        case "region":
            return <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{countryFlags[record.country]?.flag}</span>

        case "city":
            return <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{countryFlags[record.country]?.flag}</span>

        case "language":
            return <span className="mr-2 text-[16px] sm:text-[18px]">{formatLanguage(record.name)}</span>

        default:
            return ""
    }


}

export const getColumnFullColumns = (activeTab: string) => {



    return [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text: string, record: any) => (
                <div className="flex items-center">
                    <div className="flex items-center gap-2">
                        {renderIcon(activeTab as columnNameType, record)}
                        {activeTab != "viewport" && activeTab != "country" && activeTab != "language" && <div className="mx-[8px]">{capitalize(text)}</div>}
                    </div>
                </div>
            ),
        },
        {
            title: 'Unique Count',
            dataIndex: 'uniquePageCount',
            key: 'uniquePageCount',
            className: 'text-right hidden lg:table-cell',
        },
        {
            title: 'Total Count',
            dataIndex: 'totalPageCount',
            key: 'totalPageCount',
            className: 'text-right hidden lg:table-cell',
        },


        {
            title: 'Percentage',
            dataIndex: 'percentage',
            key: 'percentage',
            render: (text: string, record: any) => (
                <p className="text-[14px] sm:text-[16px]">{text}%</p>
            ),
        },
        {
            title: 'Avg Scroll',
            dataIndex: 'avgScrollDepth',
            key: 'avgScrollDepth',
            className: 'text-right hidden md:table-cell',
            render: (text: string, record: any) => (
                <span>{record?.avgScrollDepth?.toFixed(0)}%</span>
            ),
        },
        {
            title: 'Avg Duration',
            dataIndex: 'avgDurationSeconds',
            key: 'avgDurationSeconds',
            className: 'text-right hidden md:table-cell',
            render: (text: string, record: any) => formatFromSeconds(record.avgDurationSeconds),
        },


        {
            title: 'Bounce Rate',
            dataIndex: 'bounceRate',
            key: 'bounceRate',
            className: 'text-right hidden lg:table-cell',
            render: (text: string, record: any) => `${text}%`,
        }
    ];
}