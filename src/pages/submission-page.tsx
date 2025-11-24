import { Tag, Typography } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import GenericTable from '../components/GenericTable'
import { useGlobal } from '../context/globalContext'
import { downloadFile, fetchServer2 } from '../fetchServer'
import { countryFlags } from '../helper/flags-front-end'
import { getEmptyPaginationResponse, isEmpty } from '../helper/helper-front-end'
import { formatLanguage } from '../helper/LanguageFormat'
import { tableBrowserFilter, tableDeviceFilter, tableOsFilter } from '../helper/table-filter'
import { capitalize } from '../helper/utils'
import { useDeviceDetection } from '../hooks/useDeviceDetection'
import { showSuccess } from '../notification/notification'
import Favicon from '../ui-components/Button/Favicon'
import RenderSVG from '../ui-components/Button/RenderSVG'
import RenderTheme from '../ui-components/Button/RenderTheme'
import RenderTimeAgo from '../ui-components/Button/RenderTimeAgo'
import GenericListView from '../ui-components/generic-list-view'
import RenderResolution from '../ui-components/RenderResoltion'
import TopHeader from '../ui-components/topHeader'

const { Title } = Typography


interface FeedbackResult {
    date: string;
    page: string;
    form_data: any;
    city: string;
    country: string;
    browser: string;
    device: string;
    os: string;
    viewport: string;
    language: string;
    timezone: string;
    dark_mode: number;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content: string;
    utm_term: string;
    custom_data: any;
    referrer: string;
    full_url: string;
}

export default function FeedbackDataModal({ onClose, form_id }: { onClose: () => void, form_id: string }) {
    // Listen to filter changes
    const selectedDomain = useGlobal(state => state.selectedDomain);
    const timeRange = useGlobal(state => state.timeRange);
    const [shouldRefetch, setShouldRefetch] = useState(0)
    const { isMobile, isTablet } = useDeviceDetection();
    const [isExportLoading, setIsExportLoading] = useState(false)
    const [params, setParams] = useState({
        page: 1,
        pageSize: 10
    })

    const [data, setData] = useState<FeedbackResult[]>([]);

    const [isLoading, setIsLoading] = useState(true)

    // Trigger initial load when modal opens
    useEffect(() => {
        const fetchData = async () => {
            const response = await fetchFeedbackData(params);
            setData(response.data);
            setIsLoading(false);
        }
        fetchData();
    }, []);


    const firstRender = useRef(true);
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        setShouldRefetch(new Date().getTime());
    }, [selectedDomain, timeRange])

    const onExport = async (type: 'current' | 'all') => {
        setIsExportLoading(true)

        const response = await downloadFile(`/api/form/exportData`, {
            form_id,
            type,
            page: params.page,
            pageSize: params.pageSize
        }, `form_data_${selectedDomain}_${form_id}_${type}.csv`)

        showSuccess('Data exported successfully')

        setIsExportLoading(false)
    }

    const columns = [
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (date: string | Date) => <RenderTimeAgo time={date} />
        },
        {
            title: 'Page',
            dataIndex: 'page',
            key: 'page',
            render: (url: string, record: FeedbackResult) => (
                <Tag className='underline decoration-dotted' color='blue' data-tooltip-id="global" data-tooltip-content={record.full_url}>
                    {url}
                </Tag>
            )
        },
        {
            title: 'Data',
            dataIndex: 'form_data',
            key: 'form_data',
            render: (form_data: any) => {
                if (!form_data || form_data === '{}' || form_data === '[]') return <span>-</span>;

                return (
                    <div className="flex flex-col gap-[8px]">
                        {Object.entries(JSON.parse(form_data)).map(([key, value]: [string, any]) => (
                            <div key={key} className="flex items-center gap-[8px] p-[8px] bg-gray-50 dark:bg-main-dark2 rounded">
                                <span className="text-gray-900 dark:text-gray-100">{String(value["name"] || value["id"]) || '-'}</span> :
                                <span className="text-gray-900 dark:text-gray-100">{String((value as any)["value"] || '-')}</span>

                            </div>
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'Location',
            dataIndex: 'city',
            key: 'city',
            render: (city: string, record: any) => (
                <Typography.Text className="text-gray-900 dark:text-gray-100">
                    {!isEmpty(record?.country) && countryFlags[record.country as keyof typeof countryFlags].flag} {record?.country ? `${countryFlags[record.country as keyof typeof countryFlags].countryName || ""}${city !== "unknown" ? `, ${city}` : ""}` : "-"}
                </Typography.Text>
            )
        },
        {
            title: 'Browser',
            dataIndex: 'browser',
            key: 'browser',
            filters: tableBrowserFilter,
            sorter: true,
            render: (text: string) => (
                <div className="flex items-center ">
                    <div className="flex items-center">
                        <RenderSVG name={text} context='browser' />
                        <span className="text-[14px]  ">{text}</span>
                    </div>
                </div>
            )
        },
        {
            title: 'Device',
            dataIndex: 'device',
            key: 'device',
            filters: tableDeviceFilter,
            sorter: true,
            render: (device: string) => (
                <div className="flex items-center ">
                    <RenderSVG name={device} context='device' />
                    <span className="text-[14px]  ">{device}</span>
                </div>
            )
        },
        {
            title: 'OS',
            dataIndex: 'os',
            key: 'os',
            filters: tableOsFilter,
            sorter: true,
            render: (text: string) => (
                <div className="flex items-center ">
                    <RenderSVG name={text} context='os' />
                    <span className="text-[14px]  ">{text}</span>
                </div>
            )
        },

        {
            title: 'Referrer',
            dataIndex: 'referrer',
            key: 'referrer',
            filters: [...new Set(data.map((item: FeedbackResult) => item.referrer))].map(referrer => ({ text: referrer || '-', value: referrer })).filter(referrer => !isEmpty(referrer.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.referrer || '').localeCompare(b.referrer || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <Favicon domain={text} /> {capitalize(text) || '-'}
                </div>
            )
        },



        {
            title: 'Viewport',
            dataIndex: 'viewport',
            key: 'viewport',
            filters: [...new Set(data.map((item: FeedbackResult) => item.viewport))].map(viewport => ({ text: viewport, value: viewport })).filter(viewport => !isEmpty(viewport.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => a.viewport.localeCompare(b.viewport),
            render: (text: string, record: FeedbackResult) => <div className="text-gray-900 dark:text-gray-100"><RenderResolution resolution={text} /></div>
        },
        {
            title: 'Language',
            dataIndex: 'language',
            key: 'language',
            filters: [...new Set(data.map((item: FeedbackResult) => item.language))].map(language => ({ text: language, value: language })).filter(language => !isEmpty(language.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => a.language.localeCompare(b.language),
            render: (text: string, record: FeedbackResult) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {record?.language ? formatLanguage(record?.language) : '-'}
                </div>
            )
        },
        {
            title: 'Timezone',
            dataIndex: 'timezone',
            key: 'timezone',
            filters: [...new Set(data.map((item: FeedbackResult) => item.timezone))].map(timezone => ({ text: timezone, value: timezone })).filter(timezone => !isEmpty(timezone.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => a.timezone.localeCompare(b.timezone),
            render: (text: string, record: FeedbackResult) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {record?.timezone || '-'}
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
            sorter: (a: FeedbackResult, b: FeedbackResult) => a.dark_mode - b.dark_mode,
            render: (text: number, record: FeedbackResult) => (
                <RenderTheme theme={record.dark_mode} />
            )
        },
        {
            title: 'UTM Source',
            dataIndex: 'utm_source',
            key: 'utm_source',
            filters: [...new Set(data.map((item: FeedbackResult) => item.utm_source))].map(source => ({ text: source || '-', value: source })).filter(source => !isEmpty(source.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.utm_source || '').localeCompare(b.utm_source || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {text || '-'}
                </div>
            )
        },
        {
            title: 'UTM Medium',
            dataIndex: 'utm_medium',
            key: 'utm_medium',
            filters: [...new Set(data.map((item: FeedbackResult) => item.utm_medium))].map(medium => ({ text: medium || '-', value: medium })).filter(medium => !isEmpty(medium.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.utm_medium || '').localeCompare(b.utm_medium || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {text || '-'}
                </div>
            )
        },
        {
            title: 'UTM Campaign',
            dataIndex: 'utm_campaign',
            key: 'utm_campaign',
            filters: [...new Set(data.map((item: FeedbackResult) => item.utm_campaign))].map(campaign => ({ text: campaign || '-', value: campaign })).filter(campaign => !isEmpty(campaign.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.utm_campaign || '').localeCompare(b.utm_campaign || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {text || '-'}
                </div>
            )
        },
        {
            title: 'UTM Content',
            dataIndex: 'utm_content',
            key: 'utm_content',
            filters: [...new Set(data.map((item: FeedbackResult) => item.utm_content))].map(content => ({ text: content || '-', value: content })).filter(content => !isEmpty(content.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.utm_content || '').localeCompare(b.utm_content || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {text || '-'}
                </div>
            )
        },
        {
            title: 'UTM Term',
            dataIndex: 'utm_term',
            key: 'utm_term',
            filters: [...new Set(data.map((item: FeedbackResult) => item.utm_term))].map(term => ({ text: term || '-', value: term })).filter(term => !isEmpty(term.value)),
            sorter: (a: FeedbackResult, b: FeedbackResult) => (a.utm_term || '').localeCompare(b.utm_term || ''),
            render: (text: string) => (
                <div className="text-gray-900 dark:text-gray-100">
                    {text || '-'}
                </div>
            )
        }
    ]



    const fetchFeedbackData = useCallback(async (params: any) => {

        if (!selectedDomain) {
            setIsLoading(false)
            return getEmptyPaginationResponse(params);
        }

        setParams(params)
        setIsLoading(true)
        const response = await fetchServer2(`/api/validateideaSubmission/get`)


        setIsLoading(false)

        if (response.error) {
            return getEmptyPaginationResponse(params);
        }


        return response
    }, [selectedDomain, form_id]);




    const renderItem = (item: any) => {
        return (
            <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-3 hover:shadow-md transition-shadow duration-200">
                <div className="space-y-3">
                    {columns.map((column: any, index: number) => (
                        <div key={index} className="flex justify-between items-start gap-4">
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 min-w-[120px]">
                                {column.title}
                            </span>
                            <span className="text-sm text-gray-900 dark:text-gray-100 text-right flex-1 break-words">
                                {column.render ? column.render(item[column.dataIndex], item) : item[column.dataIndex]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div
            className='flex flex-col w-full  rounded-[20px] p-[24px]'
        >

            <br />

            <div className='flex flex-row justify-between align-center'>

                <TopHeader />
            </div>


            <div className='flex flex-col w-full'>

            </div>

            <br />
            <div className="bg-gray-50 dark:bg-main-dark min-h-[400px] w-full mt-[20px]">
                <div className="dark:text-gray-200">
                    {isMobile ? (
                        <GenericListView<FeedbackResult> shouldRefetch={shouldRefetch} listKey="feedback" renderItem={(item) => renderItem(item)} emptyText="No Feedback Data found" showPagination={true} fetchData={fetchFeedbackData} rowKey={(record: FeedbackResult) => record.date} />
                    ) : (
                        <GenericTable
                            emptyText="No Feedback Data found"
                            columns={columns}
                            tableKey="feedback"
                            fetchData={fetchFeedbackData}
                            shouldRefetch={shouldRefetch}
                            showExportButton={true}
                            isExportLoading={isExportLoading}
                            onExport={onExport}
                            data={data}
                            setData={setData}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
