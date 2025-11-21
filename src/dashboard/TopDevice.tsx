import { useCallback, useEffect, useState } from "react";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import { formatFromSeconds, getPercentage, useRowClick } from "../helper/helper-front-end";
import { formatLanguage } from "../helper/LanguageFormat";
import { capitalize, roundNumberToHumanReadable } from "../helper/utils";
import ShowDataModal from "../modals/showDataModal";
import RenderSVG from "../ui-components/Button/RenderSVG";
import RenderTheme from "../ui-components/Button/RenderTheme";
import RenderResolution from "../ui-components/RenderResoltion";
import { getColumnFullColumns } from "./AnalyticHelper";
import MoreDetailButton from "./MoreDetailButton";
import SimpleTable from "./SimpleTable";

export default function TopDevice() {
  const [activeTab, setActiveTab] = useState("browser");
  const [showModal, setShowModal] = useState(false);
  const [topDevice, setTopDevice] = useState<any[]>([]);
  const [topBrowser, setTopBrowser] = useState<any[]>([]);
  const [topOs, setTopOs] = useState<any[]>([]);
  const [topViewport, setTopViewport] = useState<any[]>([]);
  const [topTimezone, setTopTimezone] = useState<any[]>([]);
  const [topLanguage, setTopLanguage] = useState<any[]>([]);
  const [topTheme, setTopTheme] = useState<any[]>([]);
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);

  const [isLoading, setIsLoading] = useState(false);

  // deep data
  const [topBrowserDeep, setTopBrowserDeep] = useState<any[]>([]);
  const [topOsDeep, setTopOsDeep] = useState<any[]>([]);
  const [topDeviceDeep, setTopDeviceDeep] = useState<any[]>([]);
  const [topViewportDeep, setTopViewportDeep] = useState<any[]>([]);
  const [topTimezoneDeep, setTopTimezoneDeep] = useState<any[]>([]);
  const [topLanguageDeep, setTopLanguageDeep] = useState<any[]>([]);
  const [topThemeDeep, setTopThemeDeep] = useState<any[]>([]);


  const fetchRequest = useCallback(async (type: string, offset: number = 0) => {
    if (!selectedDomain) return;
    return await fetchServer2(`/api/analytic2/deepData`, {
      selectedFilters,
      columnName: type,
      offset: offset
    })
  }, [selectedFilters, selectedDomain])



  const formatDarkModeData = (data: any[]) => {
    return data.map((item) => ({
      ...item,
      name: item.name == 1 ? "Dark mode" : "Light mode",
    }));
  }



  const fetchDeepData = useCallback(async (type: string, offset: number = 0) => {
    if (!selectedDomain) return;

    setIsLoading(true);
    const response = await fetchRequest(type, offset);

    setIsLoading(false);

    if (response.error) {
      return;
    }
    switch (type) {
      case "browser":
        setTopBrowserDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "os":
        setTopOsDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "device":
        setTopDeviceDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "viewport":
        setTopViewportDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "timezone":
        setTopTimezoneDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "language":
        setTopLanguageDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "dark_mode":
        setTopThemeDeep(getPercentage(formatDarkModeData(response), 'uniquePageCount'));
        break;
    }
  }, [fetchRequest, selectedDomain])



  // Add this effect to fetch deep data when showModal opens
  useEffect(() => {
    if (showModal) {
      fetchDeepData(activeTab, 0);
    }
  }, [showModal, activeTab, fetchDeepData]);



  const fetchData = useCallback(async (type: string) => {
    if (!selectedDomain) return;

    setIsLoading(true);
    const response = await fetchServer2(`/api/analytic2/softData`, {
      selectedFilters: selectedFilters,
      columnName: type,
    })

    if (response.error) {
      return;
    }

    switch (type) {
      case "browser":
        setTopBrowser(getPercentage(response, 'uniquePageCount'));
        break;
      case "os":
        setTopOs(getPercentage(response, 'uniquePageCount'));
        break;
      case "device":
        setTopDevice(getPercentage(response, 'uniquePageCount'));
        break;
      case "viewport":
        setTopViewport(getPercentage(response, 'uniquePageCount'));
        break;
      case "timezone":
        setTopTimezone(getPercentage(response, 'uniquePageCount'));
        break;
      case "language":
        setTopLanguage(getPercentage(response, 'uniquePageCount'));
        break;
      case "dark_mode":
        setTopTheme(getPercentage(formatDarkModeData(response), 'uniquePageCount'));
        break;
    }
    setIsLoading(false);
  }, [selectedFilters, selectedDomain])




  useEffect(() => {
    fetchData(activeTab);
  }, [fetchData, activeTab, selectedFilters, selectedDomain, timeRange])



  const handleRowClick = useRowClick();

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    fetchData(tab);
  };

  const tabs = [
    { label: "Browser", name: "browser", title: "Top Browsers" },
    { label: "OS", name: "os", title: "Top OS" },
    { label: "Device", name: "device", title: "Top Devices" },
    { label: "Viewport", name: "viewport", title: "Top Viewports" },
    { label: "Timezone", name: "timezone", title: "Top Timezones" },
    { label: "Language", name: "language", title: "Top Languages" },
    { label: "Theme", name: "dark_mode", title: "Top Themes" },
  ];

  const columnsBrowser = [
    {
      title: 'Browser',
      dataIndex: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer" onClick={() => handleRowClick(record.name, activeTab)}>
          <div className="flex items-center hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            <RenderSVG name={record.name} context='browser' />
            <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{capitalize(record.name)}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      width: "30%",
      render: (text: string) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];


  const columnsOs = [
    {
      title: 'Operating System',
      dataIndex: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(record.name, activeTab)}>
          <RenderSVG name={record.name} context='os' />
          <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{capitalize(record.name)}</span>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];


  const columnsBrowserFull = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer" onClick={() => handleRowClick(record.name, activeTab)}>
          <div className="flex items-center hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            <RenderSVG name={record.name} context='browser' />
            <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{capitalize(record.name)}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    },
    {
      title: 'Avg Scroll Depth',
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
      title: 'Total Page',
      dataIndex: 'totalPageCount',
      key: 'totalPageCount',
      className: 'text-right hidden lg:table-cell',
    },
    {
      title: 'Unique Page',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right hidden lg:table-cell',
    }
  ];





  const columnsDevice = [
    {
      title: 'Device',
      dataIndex: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(record.name, activeTab)}>
          <RenderSVG name={record.name} context='device' />
          <span className="text-[12px] sm:text-[14px] ">{capitalize(record.name)}</span>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];



  const columnsResolution = [
    {
      title: 'Resolution',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer" onClick={() => handleRowClick(record.name, activeTab)}>
          <div className="flex items-center hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            <RenderResolution resolution={text} />
          </div>
        </div>
      ),
    },
    {
      title: 'Count',
      width: "30%",
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      width: "30%",
      dataIndex: 'percentage',
      key: 'percentage',
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];


  const columnsTimezone = [
    {
      title: 'Timezone',
      dataIndex: 'name',
      width: "80%",
      render: (text: string) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(text, activeTab)}>
          <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{text}</span>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string) => roundNumberToHumanReadable(Number(text)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];



  const columnsLanguage = [
    {
      title: 'Language',
      dataIndex: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(text, activeTab)}>
          <span className="text-[12px] sm:text-[14px]  text-blue-500 truncate">{formatLanguage(text)}</span>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string) => roundNumberToHumanReadable(Number(text)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];


  const columnsTheme = [
    {
      title: 'Theme',
      dataIndex: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(text == "Dark mode" ? "1" : "0", activeTab)}>
          <RenderTheme theme={text == "Dark mode" ? 1 : 0} />
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
      width: "30%",
      render: (text: string) => roundNumberToHumanReadable(Number(text)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      width: "30%",
      render: (text: string) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];

  const columnsThemeFull = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: number, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 dark:text-blue-400" onClick={() => handleRowClick(text.toString(), activeTab)}>
          <div className="flex items-center gap-[4px]">
            {text == 1 ? (
              <span className="text-[12px] text-gray-800 dark:text-gray-200">🌙</span>
            ) : (
              <span className="text-[12px] text-gray-800 dark:text-gray-200">🌞</span>
            )}
            <span className="ml-[4px] text-[12px] sm:text-[14px]  text-blue-500 truncate">{capitalize(text == 1 ? "Dark mode" : "Light mode")}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      className: 'text-right',
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      className: 'text-right',
      render: (text: string) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];

  const getColumns = () => {
    switch (activeTab) {
      case "browser":
        return columnsBrowser;
      case "os":
        return columnsOs;
      case "device":
        return columnsDevice;
      case "viewport":
        return columnsResolution;
      case "timezone":
        return columnsTimezone;
      case "language":
        return columnsLanguage;
      case "dark_mode":
        return columnsTheme;
      default:
        throw new Error("getColumns activeTab not defined" + activeTab)
    }
  };

  const getDeepDataSource = (): any[] => {

    switch (activeTab) {
      case "browser":
        return topBrowserDeep;
      case "os":
        return topOsDeep;
      case "device":
        return topDeviceDeep;
      case "viewport":
        return topViewportDeep;
      case "timezone":
        return topTimezoneDeep;
      case "language":
        return topLanguageDeep;
      case "dark_mode":
        return topThemeDeep;
      default:
        throw new Error("getDeepDataSource activeTab not defined" + activeTab)
    }
  };

  const getSoftDataSource = () => {
    switch (activeTab) {
      case "browser":
        return topBrowser;
      case "os":
        return topOs;
      case "device":
        return topDevice;
      case "viewport":
        return topViewport;
      case "timezone":
        return topTimezone;
      case "language":
        return topLanguage;
      case "dark_mode":
        return topTheme;
      default:
        throw new Error("activeTab is not defined " + activeTab)
    }
  };

  const getShowIcon = () => {
    switch (activeTab) {
      case "browser":
        return 'name';
      case "os":
        return 'name';
      case "device":
        return 'name';
      case "viewport":
        return 'name';
      case "timezone":
        return false;
      case "language":
        return false;
      case "dark_mode":
        return false;
    }
  }

  const fetchMoreData = async (type: string, offset: number) => {
    const response = await fetchRequest(type, offset);
    if (response.error) {
      return;
    }


    switch (type) {
      case "browser":
        setTopBrowserDeep(getPercentage([...topBrowserDeep, ...response], 'uniquePageCount'));
        break;
      case "os":
        setTopOsDeep(getPercentage([...topOsDeep, ...response], 'uniquePageCount'));
        break;
      case "device":
        setTopDeviceDeep(getPercentage([...topDeviceDeep, ...response], 'uniquePageCount'));
        break;
      case "viewport":
        setTopViewportDeep(getPercentage([...topViewportDeep, ...response], 'uniquePageCount'));
        break;
      case "timezone":
        setTopTimezoneDeep(getPercentage([...topTimezoneDeep, ...response], 'uniquePageCount'));
        break;
      case "language":
        setTopLanguageDeep(getPercentage([...topLanguageDeep, ...response], 'uniquePageCount'));
        break;
      case "dark_mode":
        setTopThemeDeep(getPercentage(formatDarkModeData([...topThemeDeep, ...response]), 'uniquePageCount'));
        break;
      default:
        throw new Error("fetchMoreData activeTab not defined" + activeTab)
    }
  }
  return (
    <div className="bg-white dark:bg-gray-800 p-1 rounded-[8px] shadow-md dark:shadow-gray-900/50 h-full border border-gray-200 dark:border-gray-700">
      {/* Header and Tabs */}
      <div className="flex flex-col sm:flex-row sm:justify-end p-[12px] sm:p-[15px] mb-[12px] sm:mb-[15px] space-y-[8px] sm:space-y-0 sm:space-x-[10px]">

        {/* Mobile-friendly tabs */}
        <div className="flex justify-start sm:justify-end">
          <div className="flex flex-wrap gap-[4px] sm:gap-0">
            {tabs.map((tab) => (
              <span
                key={tab.name}
                className={`px-[8px] sm:px-[12px] py-[4px] sm:py-[6px] text-[12px] sm:text-[14px] cursor-pointer rounded-[4px] sm:rounded-none transition-colors ${activeTab === tab.name
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 sm:bg-transparent dark:sm:bg-transparent sm:border-b-2 sm:border-blue-600 dark:sm:border-blue-400"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 sm:hover:bg-transparent dark:sm:hover:bg-transparent"
                  }`}
                onClick={() => handleTabClick(tab.name)}
              >
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-[300px]">
        <SimpleTable
          emptyText={"No " + tabs.find((tab) => tab.name === activeTab)?.label + " found"}
          isLoading={isLoading}
          columns={getColumns() as any}
          dataSource={getSoftDataSource()}
          clickableColumnKey="name"
          onRowClick={(row: any) => handleRowClick(row.name, activeTab)}
          showIconKey={getShowIcon() as string}
        />
      </div>
      <div className="mt-[12px] sm:mt-[16px]">
        <MoreDetailButton onClick={() => setShowModal(true)} />
      </div>

      {showModal && <ShowDataModal
        isLoading={isLoading}
        title={tabs.find((tab) => tab.name === activeTab)?.title as string}
        onClose={() => {
          setShowModal(false);
          setTopBrowserDeep([]);
          setTopOsDeep([]);
          setTopDeviceDeep([]);
          setTopViewportDeep([]);
          setTopTimezoneDeep([]);
          setTopLanguageDeep([]);
          setTopThemeDeep([]);
        }}
        columns={getColumnFullColumns(activeTab)}
        dataSource={getDeepDataSource()}
        fetchMoreData={(offset: number) => fetchMoreData(activeTab, offset)}
      />}
    </div>
  );
}
