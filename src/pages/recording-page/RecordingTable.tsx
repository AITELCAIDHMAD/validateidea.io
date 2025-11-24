
import { PlayCircleOutlined } from "@ant-design/icons";
import { Button, Tag, Typography } from "antd";
import { ColumnsType } from "antd/es/table";
import { isEmpty } from "lodash";
import { useCallback, useEffect, useState } from "react";
import GenericTable from "../../components/GenericTable";
import { useGlobal } from "../../context/globalContext";
import { fetchServer2 } from "../../fetchServer";
import { getCountry } from "../../helper/flags-front-end";
import { getEmptyPaginationResponse, getTimeAgo, parseCustomData } from "../../helper/helper-front-end";
import { formatLanguage } from "../../helper/LanguageFormat";
import { tableBrowserFilter, tableCountryFilter, tableDeviceFilter, tableOsFilter } from "../../helper/table-filter";
import { capitalize } from "../../helper/utils";
import { useDeviceDetection } from "../../hooks/useDeviceDetection";
import Favicon from "../../ui-components/Button/Favicon";
import RenderSVG from "../../ui-components/Button/RenderSVG";
import RenderTheme from "../../ui-components/Button/RenderTheme";
import GenericListView from "../../ui-components/generic-list-view";
import RenderResolution from "../../ui-components/RenderResoltion";
import RenderJsonAsTable from "./RenderJsonAsTable";

const { Text } = Typography;



export interface RecordingResult {
    domain: string;
    page: string;
    timestamp: string;
    country: string;
    city: string;
    region: string;
    continent: string;
    browser: string;
    os: string;
    device: string;
    referrer: string;
    recording_path: string;
    status: string;
    max_date: string;
    custom_data: any;
    alreadyViewed: boolean;
    viewport: string;
    timezone: string;
    language: string;
    dark_mode: number;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content: string;
    utm_term: string;

    channel: string;
    full_url: string;
}





export default function RecordingTable({ selectedRecordingId, handleRowClick, setRecordings, openedRecords }: { selectedRecordingId: string, handleRowClick: (record: any, from: "click" | "next" | "other") => void, setRecordings: (recordings: any[]) => void, openedRecords: any }) {
    //start refetch when any filter has changed
    const selectedDomain = useGlobal(state => state.selectedDomain);
    const timeRange = useGlobal(state => state.timeRange);
    const [shouldRefetch, setShouldRefetch] = useState(new Date().getTime());
    const [params, setParams] = useState({});


    const { isDesktop } = useDeviceDetection();


    const [data, setData] = useState<RecordingResult[]>([]);
    const columns: ColumnsType<RecordingResult> = [
        {
            title: '',
            dataIndex: 'play',
            key: 'play',
            render: (text: string, record: RecordingResult) => {
                const isOpened = openedRecords[record.timestamp] || record.alreadyViewed;
                return (
                    <Button
                        data-tooltip-id="global"
                        data-tooltip-content={isOpened ? 'Replay' : 'Play'}
                        onClick={() => handleRowClick(record, "click")}
                        type="primary"
                        size="middle"
                        className={`
                            ${!isOpened ? 'bg-green-500 hover:bg-green-600 border-green-500 hover:border-green-600' : ''}
                            ${isOpened ? 'bg-gray-500 hover:bg-gray-600 border-gray-500 hover:border-gray-600' : ''}
                            ${selectedRecordingId === record.timestamp ? 'bg-green-500 hover:bg-green-600 border-green-500 hover:border-green-600' : ''}
                        `}
                    >
                        {selectedRecordingId === record.timestamp ? (
                            <PlayCircleOutlined
                                className="text-[18px] text-white animate-[pulse_2s_ease-in-out_infinite]"
                            />
                        ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" className="mr-[2px] dark:text-white" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        )}
                    </Button>
                )
            }
        },
        {
            title: 'Recorded At',
            dataIndex: 'timestamp',
            key: 'timestamp',
            render: (text: string, record: RecordingResult) => (
                <span data-tooltip-id="global" data-tooltip-content={record.max_date} className="text-[14px]  p-1 underline decoration-dotted">{getTimeAgo(record?.max_date)}</span>
            )
        },
        {
            title: 'Page',
            dataIndex: 'page',
            key: 'page',
            filters: [...new Set(data.map((item: RecordingResult) => item.page))].map(page => ({ text: page, value: page })).filter(page => !isEmpty(page.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => a.page.localeCompare(b.page),
            render: (text: string, record: RecordingResult) => (
                <div data-tooltip-id="global" data-tooltip-content={record.full_url} className="truncate max-w-[300px] underline decoration-dotted" >
                    {text}
                </div>
            )
        },
        {
            title: 'Location',
            dataIndex: 'country', // I am using country for filtering
            key: 'country', // I am using country for filtering
            filters: tableCountryFilter,
            render: (_: string, record: RecordingResult) => (
                <div >
                    {getCountry(record?.country)?.flag}  {` ${getCountry(record?.country)?.countryName || ""} ${record.city != "unknown" ? `, ${record.city}` : ""}`}
                </div>
            )
        },
        {
            title: 'Referrer',
            dataIndex: 'referrer',
            key: 'referrer',
            filters: [...new Set(data.map((item: RecordingResult) => item.referrer))].map(referrer => ({ text: referrer || '-', value: referrer })).filter(referrer => !isEmpty(referrer.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.referrer || '').localeCompare(b.referrer || ''),
            render: (text: string) => (
                <div className="flex items-center gap-2">
                    <Favicon domain={text} /> {text || "-"}
                </div>
            )
        },
        {
            title: 'Browser',
            dataIndex: 'browser',
            key: 'browser',
            filters: tableBrowserFilter,
            sorter: (a: RecordingResult, b: RecordingResult) => a.browser.localeCompare(b.browser),
            render: (text: string, record: RecordingResult) => (
                <div className="flex items-center" >
                    <div className="flex items-center transition-colors">
                        <RenderSVG name={text} context="browser" className="w-[20px] h-[20px] mr-[8px] " />
                        <span className="text-[14px]  ">{capitalize(text) || "-"}</span>
                    </div>
                </div>
            )
        },
        {
            title: 'OS',
            dataIndex: 'os',
            key: 'os',
            filters: tableOsFilter,
            sorter: (a: RecordingResult, b: RecordingResult) => a.os.localeCompare(b.os),
            render: (text: string, record: RecordingResult) => (
                <div className="flex items-center" >
                    <RenderSVG name={text} context="os" className="w-[20px] h-[20px] mr-[8px] " />
                    <span className="text-[14px]  ">{capitalize(text) || "-"}</span>
                </div>
            )
        },
        {
            title: 'Device',
            dataIndex: 'device',
            key: 'device',
            filters: tableDeviceFilter,
            sorter: (a: RecordingResult, b: RecordingResult) => a.device.localeCompare(b.device),
            render: (text: string, record: RecordingResult) => (
                <div className="flex items-center" >
                    <RenderSVG name={text} context="device" className="w-[20px] h-[20px] mr-[8px]" />
                    <span className="text-[14px] ">{capitalize(text) || "-"}</span>
                </div>
            )
        },

        {
            title: 'Viewport',
            dataIndex: 'viewport',
            key: 'viewport',
            filters: [...new Set(data.map((item: RecordingResult) => item.viewport))].map(viewport => ({ text: viewport, value: viewport })).filter(viewport => !isEmpty(viewport.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => a.viewport.localeCompare(b.viewport),
            render: (text: string, record: RecordingResult) => <div ><RenderResolution resolution={text} /></div>
        },
        {
            title: 'Language',
            dataIndex: 'language',
            key: 'language',
            filters: [...new Set(data.map((item: RecordingResult) => item.language))].map(language => ({ text: language, value: language })).filter(language => !isEmpty(language.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => a.language.localeCompare(b.language),
            render: (text: string, record: RecordingResult) => (
                <div >
                    {record?.language ? formatLanguage(record?.language) : "-"}
                </div>
            )
        },
        {
            title: 'Timezone',
            dataIndex: 'timezone',
            key: 'timezone',
            filters: [...new Set(data.map((item: RecordingResult) => item.timezone))].map(timezone => ({ text: timezone, value: timezone })).filter(timezone => !isEmpty(timezone.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => a.timezone.localeCompare(b.timezone),
            render: (text: string, record: RecordingResult) => (
                <div >
                    {record?.timezone || "-"}
                </div>
            )
        },
        {
            title: 'Theme',
            dataIndex: 'dark_mode',
            key: 'dark_mode',
            filters: [
                { text: 'Light', value: 0 },
                { text: 'Dark', value: 1 }
            ],
            sorter: (a: RecordingResult, b: RecordingResult) => a.dark_mode - b.dark_mode,
            render: (text: number, record: RecordingResult) => (
                <RenderTheme theme={record.dark_mode} />
            )
        },


        {
            title: 'Custom Data',
            dataIndex: 'custom_data',
            key: 'custom_data',
            render: (text: string, record: RecordingResult) => {
                const customData = parseCustomData(record?.custom_data);
                return (
                    <div className="relative group">

                        <RenderJsonAsTable customData={customData} />

                    </div>
                );
            }
        },


        {
            title: 'UTM Source',
            dataIndex: 'utm_source',
            key: 'utm_source',
            filters: [...new Set(data.map((item: RecordingResult) => item.utm_source))].map(source => ({ text: source || '-', value: source })).filter(source => !isEmpty(source.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.utm_source || '').localeCompare(b.utm_source || ''),
            render: (text: string) => (
                <div >
                    {text || "-"}
                </div>
            )
        },
        {
            title: 'UTM Medium',
            dataIndex: 'utm_medium',
            key: 'utm_medium',
            filters: [...new Set(data.map((item: RecordingResult) => item.utm_medium))].map(medium => ({ text: medium || '-', value: medium })).filter(medium => !isEmpty(medium.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.utm_medium || '').localeCompare(b.utm_medium || ''),
            render: (text: string) => (
                <div >
                    {text || "-"}
                </div>
            )
        },
        {
            title: 'UTM Campaign',
            dataIndex: 'utm_campaign',
            key: 'utm_campaign',
            filters: [...new Set(data.map((item: RecordingResult) => item.utm_campaign))].map(campaign => ({ text: campaign || '-', value: campaign })).filter(campaign => !isEmpty(campaign.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.utm_campaign || '').localeCompare(b.utm_campaign || ''),
            render: (text: string) => (
                <div >
                    {text || "-"}
                </div>
            )
        },
        {
            title: 'UTM Content',
            dataIndex: 'utm_content',
            key: 'utm_content',
            filters: [...new Set(data.map((item: RecordingResult) => item.utm_content))].map(content => ({ text: content || '-', value: content })).filter(content => !isEmpty(content.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.utm_content || '').localeCompare(b.utm_content || ''),
            render: (text: string) => (
                <div >
                    {text || "-"}
                </div>
            )
        },
        {
            title: 'UTM Term',
            dataIndex: 'utm_term',
            key: 'utm_term',
            filters: [...new Set(data.map((item: RecordingResult) => item.utm_term))].map(term => ({ text: term || '-', value: term })).filter(term => !isEmpty(term.value)),
            sorter: (a: RecordingResult, b: RecordingResult) => (a.utm_term || '').localeCompare(b.utm_term || ''),
            render: (text: string) => (
                <div >
                    {text || '-'}
                </div>
            )
        },

    ];

    const fetchData = useCallback(async (params: any) => {
        if (!selectedDomain) {
            return getEmptyPaginationResponse(params);
        }

        setParams(params);
        const response = await fetchServer2('/api/recording/all', {
            ...params
        });

        if (response.error) {
            handleRowClick(null, "other");
            return getEmptyPaginationResponse(params);
        }

        setRecordings(response.data);
        handleRowClick(response.data?.[0] ?? null, "other");
        return response;
    }, [selectedDomain, handleRowClick, setRecordings]);

    useEffect(() => {

        setRecordings([]);
        setData([]);


        setShouldRefetch(new Date().getTime());
    }, [selectedDomain, timeRange, setRecordings, setData])




    const renderRecordingItem = (record: any, selectedRecordingId: string | null) => {
        const isOpened = openedRecords[record.timestamp] || record.alreadyViewed;

        return (
            <div className="w-full px-[10px] mb-[8px] transition-all" onClick={() => handleRowClick(record, "click")}>
                <div className="w-full">
                    {/* Header with Play Button and Time */}
                    <div className="flex justify-between items-center mb-[16px]">
                        <Button
                            data-tooltip-id="global"
                            data-tooltip-content={isOpened ? 'Replay' : 'Play'}

                            type="primary"
                            className={`
                    ${!isOpened ? 'bg-green-500 hover:bg-green-600 border-green-500 hover:border-green-600' : ''}
                    ${isOpened ? 'bg-gray-500 hover:bg-gray-600 border-gray-500 hover:border-gray-600' : ''}
                    ${selectedRecordingId === record.timestamp ? 'bg-green-500 hover:bg-green-600 border-green-500 hover:border-green-600' : ''}
                  `}
                        >
                            {selectedRecordingId === record.timestamp ? (
                                <PlayCircleOutlined
                                    className="text-[16px] text-white dark:text-white animate-pulse"
                                />
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 24 24" className="mr-[4px] text-white" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            )}
                        </Button>

                        <Tag color="blue" className="text-[11px] font-medium px-[10px] py-[4px] rounded-[4px]">
                            {getTimeAgo(record?.max_date)}
                        </Tag>
                    </div>

                    {/* Page Title */}
                    <div className="mb-[16px]">
                        <Text className="text-[14px] font-semibold text-inherit">
                            {record.page}
                        </Text>
                    </div>

                    {/* Location */}
                    <div className="mb-[16px]">
                        <div className="text-[12px] text-inherit">
                            {record?.flag} {`${record.city !== "unknown" ? capitalize(record.city) + ", " : ""}${getCountry(record?.country)?.countryName}`}
                        </div>
                    </div>


                    {/* Referrer */}
                    <div className="mb-[16px]">
                        <Text className="text-[14px] font-semibold text-inherit flex items-center gap-[4px]">
                            <Favicon domain={record.referrer} /> {record.referrer}
                        </Text>
                    </div>


                    {/* Device Info */}
                    <div className="flex flex-row gap-[16px]">
                        <div>
                            <div className="flex items-center gap-[6px]">
                                <RenderSVG name={record.browser} context="browser" className="w-[16px] h-[16px]" />
                                <span className="text-[11px] text-inherit">{capitalize(record.browser)}</span>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-[6px]">
                                <RenderSVG name={record.os} context="os" className="w-[16px] h-[16px]" />
                                <span className="text-[11px] text-inherit">{capitalize(record.os)}</span>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-[6px]">
                                <RenderSVG name={record.device} context="device" className="w-[16px] h-[16px]" />
                                <span className="text-[11px] text-inherit">{capitalize(record.device)}</span>
                            </div>
                        </div>


                        <div>
                            <div className="flex items-center gap-[6px]">
                                <RenderSVG name={record.viewport} context="viewport" className="w-[16px] h-[16px]" />
                                <span className="text-[11px] text-inherit">{capitalize(record.viewport)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-main-dark w-full">
            {isDesktop ? (<GenericTable
                emptyText="No Recordings found"
                columns={columns}
                fetchData={fetchData}
                tableKey="recordingTable"
                shouldRefetch={shouldRefetch}
                data={data}
                setData={setData}
                selectedRowKey={selectedRecordingId}
                rowKey={(record: RecordingResult) => record.timestamp}
            />) :
                (<GenericListView<RecordingResult>
                    shouldRefetch={shouldRefetch}
                    listKey="recordings"
                    rowKey={(record: RecordingResult) => record.timestamp}
                    renderItem={(record) => renderRecordingItem(record, selectedRecordingId)}
                    emptyText="No recordings found"
                    showPagination={true}
                    fetchData={fetchData}
                />)
            }
        </div>
    )
}