import { useCallback, useEffect, useState } from "react";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import { formatFromSeconds, getPercentage, useRowClick } from "../helper/helper-front-end";
import { roundNumberToHumanReadable } from "../helper/utils";
import ShowDataModal from "../modals/showDataModal";
import { getColumnFullColumns } from "./AnalyticHelper";
import MoreDetailButton from "./MoreDetailButton";
import SimpleTable from "./SimpleTable";

type tabType = "all" | "entry" | "exit" | "middle";


export default function TopPage() {
  const [activeTab, setActiveTab] = useState<tabType>("all");
  const [showModal, setShowModal] = useState<boolean>(false);

  const [topPage, setTopPage] = useState<any[]>([]);
  const [topEntry, setTopEntry] = useState<any[]>([]);
  const [topExit, setTopExit] = useState<any[]>([]);
  const [topMiddle, setTopMiddle] = useState<any[]>([]);
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);

  const [isLoading, setIsLoading] = useState(false);

  // deep data
  const [topPageDeep, setTopPageDeep] = useState<any[]>([]);
  const [topEntryDeep, setTopEntryDeep] = useState<any[]>([]);
  const [topExitDeep, setTopExitDeep] = useState<any[]>([]);
  const [topMiddleDeep, setTopMiddleDeep] = useState<any[]>([]);





  const fetchDeepData = useCallback(async (type: tabType) => {

    if (!selectedDomain) return;
    setIsLoading(true);
    const response: any = await fetchServer2('/api/analytic2/deepData', {
      selectedFilters: selectedFilters,
      pageType: type,
      columnName: "page"
    })

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "all":
        setTopPageDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "entry":
        setTopEntryDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "exit":
        setTopExitDeep(getPercentage(response, 'uniquePageCount'));
        break;
      case "middle":
        setTopMiddleDeep(getPercentage(response, 'uniquePageCount'));
        break;
      default:
        throw new Error("fetchDeepData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain])



  // Add this effect to fetch deep data when showModal opens
  useEffect(() => {
    if (showModal) {
      fetchDeepData(activeTab);
    }
  }, [showModal, activeTab, fetchDeepData]);


  const fetchData = useCallback(async (type: tabType) => {

    if (!selectedDomain) return;

    setIsLoading(true);
    const response = await fetchServer2('/api/analytic2/softData', {
      selectedFilters: selectedFilters,
      columnName: "page",
      pageType: type,
      groupByCountryAsWell: false,
      offset: 0
    })

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "all":
        setTopPage(getPercentage(response, 'uniquePageCount'));
        break;
      case "entry":
        setTopEntry(getPercentage(response, 'uniquePageCount'));
        break;
      case "exit":
        setTopExit(getPercentage(response, 'uniquePageCount'));
        break;
      case "middle":
        setTopMiddle(getPercentage(response, 'uniquePageCount'));
        break;
    }
  }, [selectedFilters, selectedDomain])

  useEffect(() => {
    fetchData(activeTab);
  }, [fetchData, activeTab, selectedFilters, selectedDomain, timeRange])





  const handleRowClick = useRowClick();

  const handleTabClick = useCallback((tab: tabType) => {
    if (!selectedDomain) return;

    setActiveTab(tab);
    fetchData(tab);
  }, [selectedDomain, fetchData])

  const tabs = [
    { label: "All Pages", value: "all", title: "Top All Pages" },
    { label: "Entry", value: "entry", title: "Top Entry Pages" },
    { label: "Exit", value: "exit", title: "Top Exit Pages" },
    { label: "Middle", value: "middle", title: "Top Middle Pages" },

  ];

  const columnsPages = [
    {
      title: 'Page',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      width: "30%",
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

  // Mobile columns - simplified for smaller screens
  const columnsMobile = [
    {
      title: 'Page',
      dataIndex: 'name',
      key: 'name',
      width: '60%',
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      width: '40%',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },
    {
      title: '%',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (text: string, record: any) => `${text}%`,
    }
  ];

  const columnsPagesFull = [
    {
      title: 'Page',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Count',
      dataIndex: 'uniquePageCount',
      key: 'uniquePageCount',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.uniquePageCount)),
    },

    {
      title: 'Page Views',
      dataIndex: 'totalPageCount',
      key: 'totalPageCount',
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.totalPageCount)),
    },
    {
      title: 'Bounce Rate',
      dataIndex: 'bounceRate',
      key: 'bounceRate',
      render: (text: string, record: any) => `${(record?.uniquePageCount / record?.totalPageCount * 100)?.toFixed(0)}%`,
    },
    {
      title: 'Duration',
      dataIndex: 'avgDurationSeconds',
      key: 'avgDurationSeconds',
      render: (text: string, record: any) => formatFromSeconds(record.avgDurationSeconds),
    },
    {
      title: 'Scroll Depth',
      dataIndex: 'avgScrollDepth',
      key: 'avgScrollDepth',
      render: (text: string, record: any) => `${(record?.avgScrollDepth)?.toFixed(0)}%`,
    },
    {
      title: 'Percentage  ',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (text: string, record: any) => `${text}%`,
    },
  ];



  const getSoftDataSource = () => {
    switch (activeTab) {
      case 'all':
        return topPage || [];
      case 'entry':
        return topEntry || [];
      case 'middle':
        return topMiddle || [];
      case 'exit':
        return topExit || [];
      default:
        return [];
    }
  };

  const getDeepDataSource = () => {

    switch (activeTab) {
      case 'all':
        return topPageDeep || [];
      case 'entry':
        return topEntryDeep || [];
      case 'exit':
        return topExitDeep || [];
      case 'middle':
        return topMiddleDeep || [];
      default:
        throw new Error("getDeepDataSource activeTab not defined" + activeTab)
    }

  }

  const fetchMoreData = useCallback(async (type: tabType, offset: number) => {
    if (!selectedDomain) return;

    const response = await fetchServer2('/api/analytic2/deepData', {
      selectedFilters: selectedFilters,
      pageType: type,
      columnName: "page",
      offset: offset
    });

    if (response.error) {
      return;
    }

    switch (type) {
      case "all":
        setTopPageDeep(getPercentage([...topPageDeep, ...response], 'uniquePageCount'));
        break;
      case "entry":
        setTopEntryDeep(getPercentage([...topEntryDeep, ...response], 'uniquePageCount'));
        break;
      case "exit":
        setTopExitDeep(getPercentage([...topExitDeep, ...response], 'uniquePageCount'));
        break;
      case "middle":
        setTopMiddleDeep(getPercentage([...topMiddleDeep, ...response], 'uniquePageCount'));
        break;
      default:
        throw new Error("fetchMoreData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain, topPageDeep, topEntryDeep, topExitDeep, topMiddleDeep]);

  return (
    <div className="bg-white dark:bg-gray-800 p-1 rounded-[8px] shadow-md dark:shadow-gray-900/50 h-full border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:justify-end p-[12px] sm:p-[15px] mb-[12px] sm:mb-[15px] space-y-[8px] sm:space-y-0 sm:space-x-[10px]">

        {/* Tabs - responsive design */}
        <div className="flex justify-start sm:justify-end mb-[10px] sm:mb-[15px]">
          <div className="flex flex-wrap sm:flex-nowrap gap-[4px] sm:gap-0">
            {tabs.map((tab) => (
              <span
                key={tab.value}
                className={`px-[8px] sm:px-[12px] py-[4px] sm:py-[6px] text-[12px] sm:text-[14px] cursor-pointer whitespace-nowrap rounded-[4px] sm:rounded-none transition-colors ${activeTab === tab.value
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 sm:bg-transparent dark:sm:bg-transparent sm:border-b-2 sm:border-blue-600 dark:sm:border-blue-400"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 sm:hover:bg-transparent dark:sm:hover:bg-transparent"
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
        <SimpleTable
          emptyText="No Pages found"
          isLoading={isLoading}
          columns={columnsPages}
          dataSource={getSoftDataSource()}
          clickableColumnKey="name"
          onRowClick={(row: any) => {
            handleRowClick(row.name, "page")
            handleRowClick(activeTab, "pageType")
          }}
        />
      </div>

      <div className="mt-[12px] sm:mt-[16px]">
        <MoreDetailButton onClick={() => setShowModal(true)} />
      </div>

      {showModal && <ShowDataModal
        isLoading={isLoading}
        title={tabs.find((tab) => tab.value === activeTab)?.title as string}
        onClose={() => {
          setShowModal(false);
          setTopPageDeep([]);
          setTopEntryDeep([]);
          setTopExitDeep([]);
          setTopMiddleDeep([]);
        }}
        dataSource={getDeepDataSource()}
        columns={getColumnFullColumns(activeTab)}
        fetchMoreData={(offset: number) => fetchMoreData(activeTab, offset)}
      />}
    </div>
  );
}
