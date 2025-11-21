import { Select } from "antd";
import { useCallback, useEffect, useState } from "react";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import { getPercentage, useRowClick } from "../helper/helper-front-end";
import { capitalize, roundNumberToHumanReadable } from "../helper/utils";
import ShowDataModal from "../modals/showDataModal";
import Favicon from "../ui-components/Button/Favicon";
import { getColumnFullColumns } from "./AnalyticHelper";
import MoreDetailButton from "./MoreDetailButton";
import SimpleTable from "./SimpleTable";


type tabType = "channel" | "referrer" | "utm";
type UTMType = "utm_source" | "utm_medium" | "utm_campaign" | "utm_content" | "utm_term";

export default function TopSource() {
  const [activeTab, setActiveTab] = useState<tabType>("channel");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);


  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);
  const [topSourceDeepData, setTopSourceDeepData] = useState<any[]>([]);
  const [topChannelDeepData, setTopChannelDeepData] = useState<any[]>([]);
  const [topUtmDeepData, setTopUtmDeepData] = useState<any[]>([]);
  const [utmValue, setUtmValue] = useState<string>("utm_source");

  // normal
  const [topSource, setTopSource] = useState<any[]>([]);
  const [topChannel, setTopChannel] = useState<any[]>([]);
  const [utmData, setUtmData] = useState<any[]>([]);





  const fetchUTMData = useCallback(async (type: UTMType) => {
    if (!selectedDomain) return;
    const response = await fetchServer2('/api/analytic2/softData', {
      selectedFilters: selectedFilters,
      columnName: type
    });

    if (response.error) {
      return;
    }

    setUtmData(getPercentage(response, 'uniquePageCount') || []);
  }, [selectedFilters, selectedDomain]);




  useEffect(() => {
    if (utmValue) {
      fetchUTMData(utmValue as UTMType);
    }
  }, [utmValue, fetchUTMData]);




  const fetchDeepData = useCallback(async (type: tabType) => {
    if (!selectedDomain) return;

    setIsLoading(true);
    const response = await fetchServer2('/api/analytic2/deepData', {
      selectedFilters: selectedFilters,
      columnName: type
    });

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "referrer":
        setTopSourceDeepData(getPercentage(response, 'uniquePageCount') || []);
        break;
      case "channel":
        setTopChannelDeepData(getPercentage(response, 'uniquePageCount') || []);
        break;


      default:
        throw new Error("fetchDeepData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain]);



  // Add this effect to fetch deep data when showModal opens
  useEffect(() => {
    if (showModal) {
      if (activeTab === "utm") {
        fetchUTMData(utmValue as UTMType);
      } else {
        fetchDeepData(activeTab as tabType);
      }
    }
  }, [showModal, activeTab, fetchDeepData, fetchUTMData, utmValue]);



  const fetchData = useCallback(async (type: tabType) => {
    if (!selectedDomain) return;

    setIsLoading(true);
    const response = await fetchServer2('/api/analytic2/softData', {
      selectedFilters: selectedFilters,
      columnName: type
    })

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "referrer":
        setTopSource(getPercentage(response, 'uniquePageCount') || []);
        break;
      case "channel":
        setTopChannel(getPercentage(response, 'uniquePageCount') || []);
        break;
    }
  }, [selectedFilters, selectedDomain])

  useEffect(() => {

    if (activeTab !== "utm") {
      fetchData(activeTab);
    } else {
      fetchUTMData(utmValue as UTMType);
    }
  }, [fetchData, activeTab, selectedFilters, selectedDomain, timeRange, fetchUTMData, utmValue])


  const handleRowClick = useRowClick();


  const utmOptions = [
    { text: "utm_source", value: "utm_source" },
    { text: "utm_medium", value: "utm_medium" },
    { text: "utm_campaign", value: "utm_campaign" },
    { text: "utm_content", value: "utm_content" },
    { text: "utm_term", value: "utm_term" },
  ];



  const handleTabClick = useCallback((tab: tabType) => {
    if (!selectedDomain) return;

    if (tab === "utm") {
      fetchUTMData("utm_source");
    } else {
      fetchData(tab);
    }
    setActiveTab(tab as tabType);
  }, [selectedDomain, fetchUTMData, fetchData])

  const tabs = [
    { label: "Channels", value: "channel", title: "Top Channels" },
    { label: "Referrers", value: "referrer", title: "Top Referrers" },
    { label: "UTM", value: "utm", title: "Top UTM" },
  ];


  const columnsSources = [
    {
      title: 'Referrer',
      dataIndex: 'name',
      width: "70%",
      render: (text: string, record: any) => {
        return <div className="flex items-center cursor-pointer" onClick={() => handleRowClick(record.name, activeTab)}>
          <div className="flex gap-2 items-center hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            <Favicon domain={record.name} />
            <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{text}</span>
          </div>
        </div>
      }
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      width: "20%",
      className: 'text-right',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      width: "20%",
      render: (text: string, record: any) => `${text}%`,
    }
  ];

  const columnsChannels = [
    {
      title: 'Channel',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer" onClick={() => handleRowClick(record.name, activeTab)}>
          <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{capitalize(text)}</span>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      width: "30%",
      className: 'text-right',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      width: "30%",
      render: (text: string, record: any) => `${text}%`,
    }
  ];
  const columnsUTMValues = [
    {
      title: 'Name',
      dataIndex: 'name',
      width: "50%",
      render: (text: string, record: any) => {
        return <div onClick={() => handleRowClick(text, utmValue)} className="text-blue-500  cursor-pointer hover:text-blue-600 break-all">{text}</div>
      }
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string) => roundNumberToHumanReadable(Number(text))
    },
    {
      title: '%',
      dataIndex: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string) => `${text}%`
    }
  ];





  const getDeepDataSource = () => {

    switch (activeTab) {
      case "referrer":
        return topSourceDeepData || [];
      case "channel":
        return topChannelDeepData || [];
      case "utm":
        return topUtmDeepData || [];
      default:
        return [];
    }
  };

  const fetchMoreData = useCallback(async (type: tabType, offset: number) => {
    if (!selectedDomain) return;

    const response = await fetchServer2('/api/analytic2/deepData', {
      selectedFilters: selectedFilters,
      columnName: type,
      offset: offset
    });

    if (response.error) {
      return;
    }

    switch (type) {
      case "referrer":
        setTopSourceDeepData([...topSourceDeepData, ...getPercentage(response, 'uniquePageCount') || []]);
        break;
      case "channel":
        setTopChannelDeepData([...topChannelDeepData, ...getPercentage(response, 'uniquePageCount') || []]);
        break;
      case "utm":
        setTopUtmDeepData([...topUtmDeepData, ...response]);
        break;
      default:
        throw new Error("fetchMoreData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain, topSourceDeepData, topChannelDeepData, topUtmDeepData])

  return (
    <div className="bg-white dark:bg-main-dark2 p-1 rounded-[8px] shadow-md h-full">
      {/* Header section - responsive layout */}
      <div className="flex flex-col sm:flex-row sm:justify-end p-[12px] sm:p-[15px] mb-[12px] sm:mb-[15px] space-y-[8px] sm:space-y-0 sm:space-x-[10px]">

        {/* Tabs - responsive design */}
        <div className="flex justify-start sm:justify-end mb-[10px] sm:mb-[15px]">
          <div className="flex flex-wrap sm:flex-nowrap gap-[4px] sm:gap-0">
            {tabs.map((tab) => (
              <span
                key={tab.value}
                className={`px-[8px] sm:px-[12px] py-[4px] sm:py-[6px] text-[12px] sm:text-[14px] cursor-pointer whitespace-nowrap transition-colors ${activeTab === tab.value
                  ? "text-blue-500 dark:text-blue-400 border-b-2 border-blue-500 dark:border-blue-400"
                  : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
                  }`}
                onClick={() => handleTabClick(tab.value as tabType)}
              >
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Table section - responsive height and scrolling */}
      <div className="min-h-[300px]">
        {activeTab === "referrer" && <SimpleTable emptyText="No Sources found" isLoading={isLoading} columns={columnsSources as any} dataSource={topSource || []} clickableColumnKey="name" onRowClick={(row: any) => handleRowClick(row.name, "referrer")} />}
        {activeTab === "channel" && <SimpleTable emptyText="No Channels found" isLoading={isLoading} columns={columnsChannels as any} dataSource={topChannel || []} clickableColumnKey="name" onRowClick={(row: any) => handleRowClick(row.name, "channel")} />}
        {activeTab === "utm" && (
          <div className="flex flex-col gap-2">
            <div className="flex justify-end">
              <Select className="w-[200px]" placeholder="Search UTM" defaultValue="utm_source" value={utmValue} options={utmOptions} onChange={(value) => setUtmValue(value)} />
            </div>

            <SimpleTable
              columns={columnsUTMValues as any}
              dataSource={utmData || []}
              emptyText="No UTM found"
            />
          </div>
        )}
      </div>

      <div className="">
        <MoreDetailButton onClick={() => setShowModal(true)} />
      </div>

      {showModal && <ShowDataModal
        isLoading={isLoading}
        title={tabs.find((tab) => tab.value === activeTab)?.title as string}
        onClose={() => {
          setShowModal(false);
          setTopSourceDeepData([]);
          setTopChannelDeepData([]);
          setTopUtmDeepData([]);
        }}
        dataSource={getDeepDataSource()}
        clickableColumnKey="name"
        columns={getColumnFullColumns(activeTab)}
        fetchMoreData={(offset: number) => fetchMoreData(activeTab as tabType, offset)}
      />}
    </div>
  );
}
