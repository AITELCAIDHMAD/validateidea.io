import { useCallback, useEffect, useState } from "react";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer.ts";
import { continents, countryFlags } from "../helper/flags-front-end.ts";
import { getPercentage, useRowClick } from "../helper/helper-front-end";
import { roundNumberToHumanReadable } from "../helper/utils.ts";
import ShowDataModal from "../modals/showDataModal";
import { VisitorType } from "../ui-components/MapTab.tsx";
import { getColumnFullColumns } from "./AnalyticHelper.tsx";
import MoreDetailButton from "./MoreDetailButton";
import SimpleTable from "./SimpleTable";
import SimpleMap from "./tabs/SimpleMap.tsx";
//yes
export default function TopLocation({ visitors }: { visitors: VisitorType[] }) {
  const [activeTab, setActiveTab] = useState("map");
  const [showModal, setShowModal] = useState(false);

  const [topContinent, setTopContinent] = useState<any[]>([]);
  const [topCountry, setTopCountry] = useState<any[]>([]);
  const [topRegion, setTopRegion] = useState<any[]>([]);
  const [topCity, setTopCity] = useState<any[]>([]);
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);
  const [isLoading, setIsLoading] = useState(false);

  type tabType = "continent" | "country" | "region" | "city";


  // deep data
  const [topContinentDeep, setTopContinentDeep] = useState<any[]>([]);
  const [topCountryDeep, setTopCountryDeep] = useState<any[]>([]);
  const [topRegionDeep, setTopRegionDeep] = useState<any[]>([]);
  const [topCityDeep, setTopCityDeep] = useState<any[]>([]);

  const fetchDeepData = useCallback(async (type: tabType) => {
    if (!selectedDomain) return;
    setIsLoading(true);
    const response = await fetchServer2('/api/analytic2/deepData', {
      selectedFilters: selectedFilters,
      columnName: type,
      groupByCountryAsWell: type === "region" || type === "city"
    })

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "continent":
        setTopContinentDeep(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "country":
        setTopCountryDeep(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "region":
        setTopRegionDeep(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "city":
        setTopCityDeep(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      default:
        throw new Error("fetchDeepData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain])

  const fetchData = useCallback(async (type: tabType) => {

    if (!selectedDomain) return;
    setIsLoading(true);
    const response = await fetchServer2('/api/analytic2/softData', {
      selectedFilters: selectedFilters,
      columnName: type,
      groupByCountryAsWell: type === "region" || type === "city"
    })

    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "continent":
        setTopContinent(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "country":
        setTopCountry(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "region":
        setTopRegion(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
      case "city":
        setTopCity(response.map((item: any) => ({
          ...item,
          ...countryFlags[item.country],
          percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
        })));
        break;
    }
  }, [selectedFilters, selectedDomain])

  const handleRowClick = useRowClick();

  const handleTabClick = useCallback((tab: string) => {
    setActiveTab(tab);

    if (!selectedDomain) return;

    if (tab === "map") {
      return;
    }
    fetchData(tab as tabType);
  }, [selectedDomain, fetchData])

  const tabs = [
    { label: "Map", value: "map", title: "Top Map" },
    { label: "Continents", value: "continent", title: "Top Continents" },
    { label: "Countries", value: "country", title: "Top Countries" },
    { label: "Regions", value: "region", title: "Top Regions" },
    { label: "Cities", value: "city", title: "Top Cities" },
  ];



  const columnsContinents = [
    {
      title: 'Continent',
      key: 'name',
      dataIndex: 'name',
      width: "80%",
      render: (continent: string) => (
        <div className="flex items-center cursor-pointer text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => {
          e?.preventDefault();
          handleRowClick(continent, activeTab);
        }}>
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{continents[continent as keyof typeof continents]?.flag}</span>
          <span className=" text-[14px] sm:text-[16px]">{continents[continent as keyof typeof continents]?.fullName || continent}</span>
        </div>
      ),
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

  const columnsContinentsFull = [
    {
      title: 'Continent',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (continent: string) => (
        <div className="flex items-center cursor-pointer text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => {
          e?.preventDefault();
          handleRowClick(continent, activeTab);
        }}>
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{continents[continent as keyof typeof continents]?.flag}</span>
          <span className=" text-[14px] sm:text-[16px]">{continents[continent as keyof typeof continents]?.fullName || continent}</span>
        </div>
      ),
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
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];

  const columnsCountries = [
    {
      title: 'Country',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (country: string) => (
        <div className="flex items-center cursor-pointer text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => {
          e?.preventDefault();
          handleRowClick(country, activeTab);
        }}>
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{countryFlags[country as keyof typeof countryFlags]?.flag}</span>
          <span className=" text-[14px] sm:text-[16px]">{countryFlags[country as keyof typeof countryFlags]?.countryName}</span>
        </div>
      ),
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

  const columnsCountriesFull = [
    {
      title: 'Country',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (country: string) => (
        <div className="flex items-center">
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{countryFlags[country as keyof typeof countryFlags]?.flag}</span>
          <span className="text-[14px] sm:text-[16px]">{countryFlags[country as keyof typeof countryFlags]?.countryName}</span>
        </div>
      ),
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
      render: (text: string, record: any) => (
        <p className="text-[14px] sm:text-[16px]">{text}%</p>
      ),
    }
  ];

  const columnsRegions = [
    {
      title: 'Region',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (region: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => {
          e?.preventDefault();
          handleRowClick(region, activeTab);
        }}>
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{countryFlags[record.country as keyof typeof countryFlags]?.flag}</span>
          <span className=" text-[14px] sm:text-[16px]">{region}</span>
        </div>
      ),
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

  const columnsCities = [
    {
      title: 'City',
      dataIndex: 'name',
      key: 'name',
      width: "80%",
      render: (text: string, record: any) => (
        <div className="flex items-center cursor-pointer text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => {
          e?.preventDefault();
          handleRowClick(record.name, activeTab);
        }}>
          <span className="mr-2 font-bold text-[16px] sm:text-[18px]">{record.flag}</span>
          <span className=" text-[14px] sm:text-[16px]">{text}</span>
        </div>
      ),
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

  const getDeepDataSource = () => {
    switch (activeTab) {
      case "continent":
        return topContinentDeep;
      case "country":
        return topCountryDeep;
      case "region":
        return topRegionDeep;
      case "city":
        return topCityDeep;
      default:
        return [];
    }
  }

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

    const processedResponse = response.map((item: any) => ({
      ...item,
      ...countryFlags[item.country],
      percentage: Number(((item.uniquePageCount / response.reduce((acc: number, curr: any) => acc + curr.uniquePageCount, 0)) * 100).toFixed(1))
    }));

    switch (type) {
      case "continent":
        setTopContinentDeep(getPercentage([...topContinentDeep, ...processedResponse], 'uniquePageCount'));
        break;
      case "country":
        setTopCountryDeep(getPercentage([...topCountryDeep, ...processedResponse], 'uniquePageCount'));
        break;
      case "region":
        setTopRegionDeep(getPercentage([...topRegionDeep, ...processedResponse], 'uniquePageCount'));
        break;
      case "city":
        setTopCityDeep(getPercentage([...topCityDeep, ...processedResponse], 'uniquePageCount'));
        break;
      default:
        throw new Error("fetchMoreData type not defined" + type)
    }
  }, [selectedFilters, selectedDomain, topContinentDeep, topCountryDeep, topRegionDeep, topCityDeep])


  useEffect(() => {
    if (!selectedDomain || !timeRange.startDate || !timeRange.endDate || !timeRange.name) return;
    if (activeTab === "map") return;

    fetchData(activeTab as tabType);
  }, [fetchData, activeTab, selectedFilters, selectedDomain, timeRange])


  // Add this effect to fetch deep data when showModal opens
  useEffect(() => {
    if (showModal) {
      fetchDeepData(activeTab as tabType);
    }
  }, [showModal, activeTab, fetchDeepData]);


  return (
    <div className="bg-white dark:bg-gray-800 p-1 rounded-[8px] shadow-md dark:shadow-gray-900/50 h-full border border-gray-200 dark:border-gray-700">
      {/* Header and Tabs */}
      <div className="flex flex-col sm:flex-row sm:justify-end p-[12px] sm:p-[15px] mb-[12px] sm:mb-[15px] space-y-[8px] sm:space-y-0 sm:space-x-[10px]">

        {/* Mobile-friendly tabs */}
        <div className="flex justify-start sm:justify-end">
          <div className="flex flex-wrap gap-[4px] sm:gap-0">
            {tabs.map((tab) => (
              <span
                key={tab.value}
                className={`px-[8px] sm:px-[12px] py-[4px] sm:py-[6px] text-[12px] sm:text-[14px] cursor-pointer rounded-[4px] sm:rounded-none transition-colors ${activeTab === tab.value
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 sm:bg-transparent dark:sm:bg-transparent sm:border-b-2 sm:border-blue-600 dark:sm:border-blue-400"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 sm:hover:bg-transparent dark:sm:hover:bg-transparent"
                  }`}
                onClick={() => handleTabClick(tab.value)}
              >
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-[300px]">
        {activeTab === "map" && (
          <div className="h-full">
            <SimpleMap visitors={visitors} />
          </div>
        )}
        {activeTab === "continent" && (
          <div className="h-full overflow-auto">
            <SimpleTable emptyText="No Continents found" isLoading={isLoading} columns={columnsContinents} dataSource={topContinent} />
          </div>
        )}
        {activeTab === "country" && (
          <div className="h-full overflow-auto">
            <SimpleTable emptyText="No Countries found" isLoading={isLoading} columns={columnsCountries} dataSource={topCountry} />
          </div>
        )}
        {activeTab === "region" && (
          <div className="h-full overflow-auto">
            <SimpleTable emptyText="No Regions found" isLoading={isLoading} columns={columnsRegions} dataSource={topRegion} />
          </div>
        )}
        {activeTab === "city" && (
          <div className="h-full overflow-auto">
            <SimpleTable emptyText="No Cities found" isLoading={isLoading} columns={columnsCities} dataSource={topCity} />
          </div>
        )}
      </div>

      {/* More Detail Button - positioned better on mobile */}
      {activeTab !== "map" && (
        <div className="mt-[12px] sm:mt-[16px]">

          <MoreDetailButton onClick={() => setShowModal(true)} />
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <ShowDataModal
          isLoading={isLoading}
          title={tabs.find((tab) => tab.value === activeTab)?.title as string}
          onClose={() => {
            setShowModal(false);
            setTopContinentDeep([]);
            setTopCountryDeep([]);
            setTopRegionDeep([]);
            setTopCityDeep([]);
          }}
          columns={getColumnFullColumns(activeTab)}
          dataSource={getDeepDataSource()}
          fetchMoreData={(offset: number) => fetchMoreData(activeTab === "map" ? "country" : activeTab as tabType, offset)}
        />
      )}
    </div>
  );
}
