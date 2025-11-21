import { SettingOutlined } from "@ant-design/icons";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobal } from "../context/globalContext";
import { fetchServer2 } from "../fetchServer";
import { getPercentage, useRowClick } from "../helper/helper-front-end";
import { roundNumberToHumanReadable } from "../helper/utils";
import { useDeviceDetection } from "../hooks/useDeviceDetection";
import ShowDataModal from "../modals/showDataModal";
import FunnelPage from "../pages/funnel-page/FunnelPage";
import GoalPageSetting from "../pages/goal-page-setting/GoalPageSetting";
import AddButton from "../ui-components/Button/AddButton";
import RenderSVG from "../ui-components/Button/RenderSVG";
import CustomPropertyModal from "./CustomPropertyModal";
import MoreDetailButton from "./MoreDetailButton";
import SimpleTable from "./SimpleTable";


type tabType = "custom_data" | "goal" | "funnel";


export default function GoalConversion() {
  const [activeTab, setActiveTab] = useState("goal");
  const [showModal, setShowModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const handleRowClick = useRowClick();
  const navigate = useNavigate();
  const [showCustomPropertyModal, setShowCustomPropertyModal] = useState(false);
  const { isDesktop } = useDeviceDetection();
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);
  const [topCustomValue, setTopCustomValue] = useState<any[]>([]);
  const [goalData, setGoalData] = useState<any[]>([]);
  const [funnelData, setFunnelData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Deep data states
  const [topCustomValueDeep, setTopCustomValueDeep] = useState<any[]>([]);
  const [goalDataDeep, setGoalDataDeep] = useState<any[]>([]);
  const [funnelDataDeep, setFunnelDataDeep] = useState<any[]>([]);

  const fetchRequest = useCallback(async (type: string, offset: number = 0, limit: number = 100) => {
    let url = "/api/analytic2/custom_data";

    if (!selectedDomain) return;

    if (type === "goal") {
      url = "/api/analytic2/goal";
    }

    return await fetchServer2(url, {
      selectedFilters,
      columnName: type,
      offset: offset,
      limit: limit
    });
  }, [selectedFilters, selectedDomain]);

  const fetchDeepData = useCallback(async (type: string, offset: number = 0, limit: number = 100) => {
    setIsLoading(true);
    const response = await fetchRequest(type, offset, limit);
    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "custom_data":
        setTopCustomValueDeep(prevData => getPercentage([...prevData, ...response], 'count'));
        break;
      case "goal":
        setGoalDataDeep(prevData => getPercentage([...prevData, ...response], 'value'));
        break;
      default:
        throw new Error("fetchDeepData type not defined" + type)
    }
  }, [fetchRequest]);

  useEffect(() => {
    if (showModal && activeTab && selectedDomain) {
      fetchDeepData(activeTab as tabType, 0, 100);
    }
  }, [showModal, activeTab, fetchDeepData, selectedDomain]);

  const fetchData = useCallback(async (type: tabType) => {
    setIsLoading(true);
    const response = await fetchRequest(type, 0, 10);
    setIsLoading(false);

    if (response.error) {
      return;
    }

    switch (type) {
      case "custom_data":
        setTopCustomValue(getPercentage(response, 'count'));
        break;
      case "goal":
        setGoalData(getPercentage(response, 'value'));
        break;
    }
  }, [fetchRequest]);

  useEffect(() => {
    if (activeTab && selectedDomain) {
      fetchData(activeTab as tabType);
    }
  }, [fetchData, activeTab, selectedFilters, selectedDomain, timeRange]);

  const handleTabClick = useCallback((tab: string) => {
    setActiveTab(tab);
    fetchData(tab as tabType);
  }, [fetchData]);

  const tabs = [
    { label: "Goals", value: "goal", title: "Top Goals" },
    { label: "Properties", value: "custom_data", title: "Top Custom Properties" },
    { label: "Funnels", value: "funnel", title: "Funnels" }
  ];

  const columnsGoal = [
    {
      title: 'Display Name',
      dataIndex: 'displayName',
      key: 'displayName',
      width: "80%",
      render: (text: string, record: any) => {
        return (
          <div className="flex items-center gap-[8px]">
            <RenderSVG name={"goal"} format="png" />
            <span className="truncate">{text}</span>
          </div>
        )
      }
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: "30%",
      render: (text: string, record: any) => {
        if (record.type === 'page-view' && record.pageDepth) {
          return <span className="text-[14px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[8px] py-[4px] bg-gray-100 dark:bg-gray-700 rounded-[4px]">{text} {record.pageDepth}</span>;
        }
        if (record.type === 'scroll-depth' && record.scrollPercentage) {
          return <span className="text-[14px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[8px] py-[4px] bg-gray-100 dark:bg-gray-700 rounded-[4px]">{text} {record.scrollPercentage}%</span>;
        }
        return <span className="text-[14px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[8px] py-[4px] bg-gray-100 dark:bg-gray-700 rounded-[4px]">{text}</span>;
      },
    },

    {
      title: 'Count',
      dataIndex: 'value',
      key: 'value',
      width: "30%",
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.value)),
    }
  ];

  const columnsProperty = [
    {
      title: 'Key',
      dataIndex: 'key',
      key: 'key',
      width: "50%",
      render: (text: string, record: any) => {
        return (
          <div onClick={() => handleRowClick("key=" + record.key, "custom_data")} className="flex items-center gap-[8px] text-blue-500  cursor-pointer hover:text-blue-600">
            <RenderSVG name={"label"} format="png" className="dark:invert flex-shrink-0" />
            <span className="truncate">{text}</span>
          </div>
        )
      }
    },
    {
      title: 'Value',
      dataIndex: 'value',
      key: 'value',
      width: "30%",
      render: (text: string, record: any) => {
        return <div onClick={() => handleRowClick("value=" + record.value, "custom_data")} className="text-blue-500  cursor-pointer hover:text-blue-600 truncate">{text}</div>
      }

    },
    {
      title: 'Count',
      dataIndex: 'count',
      key: 'count',
      width: "30%",
      render: (text: string, record: any) => roundNumberToHumanReadable(Number(record.count)),
    }
  ];

  const getDeepDataSource = () => {
    switch (activeTab) {
      case 'custom_data':
        return topCustomValueDeep || [];
      case 'goal':
        return goalDataDeep || [];
      default:
        throw new Error("getDeepDataSource activeTab not defined" + activeTab)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-1 rounded-[8px] shadow-md dark:shadow-gray-900/50 w-full h-full border border-gray-200 dark:border-gray-700">
      {/* Header section - responsive layout */}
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
                onClick={() => handleTabClick(tab.value)}
              >
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Goal tab content */}
      {activeTab === "goal" && (
        <>
          {isDesktop && (
            <div className="flex w-full flex-row items-center justify-end gap-[8px] mb-[16px] p-[12px]">
              <AddButton text="Configure Goals" icon={<SettingOutlined />} onClick={() => setShowGoalModal(true)} />
            </div>
          )}
          <div className="min-h-[300px]">
            <SimpleTable emptyText="No Goals found" isLoading={isLoading} columns={columnsGoal} dataSource={goalData as any} />
          </div>
        </>
      )}

      {/* Property tab content */}
      {activeTab === "custom_data" && (
        <>
          {isDesktop && (
            <div className="flex w-full flex-row items-center justify-end gap-[8px] mb-[16px] p-[12px]">
              <AddButton text="Configure Properties" icon={<SettingOutlined />} onClick={() => setShowCustomPropertyModal(true)} />
            </div>
          )}
          <div className="min-h-[300px]">
            <SimpleTable emptyText="No Properties found" isLoading={isLoading} columns={columnsProperty} dataSource={topCustomValue as any} clickableColumnKey="name" />
          </div>
        </>
      )}

      {activeTab === "funnel" && (
        <div className="min-h-[300px]">
          <FunnelPage />
        </div>
      )}

      {activeTab !== "funnel" && (
        <div className="mt-[12px] sm:mt-[16px]">
          <MoreDetailButton onClick={() => setShowModal(true)} />
        </div>
      )}

      {showModal && (
        <ShowDataModal
          title={tabs.find((tab) => tab.value === activeTab)?.title as string}
          onClose={() => {
            setShowModal(false);
            setTopCustomValueDeep([]);
            setGoalDataDeep([]);
            setFunnelDataDeep([]);
          }}
          columns={activeTab === "goal" ? columnsGoal : columnsProperty}
          dataSource={getDeepDataSource()}
          isLoading={isLoading}
          fetchMoreData={(offset: number) => fetchDeepData(activeTab as tabType, offset, 100)}
        />
      )}

      {showGoalModal && (
        <GoalPageSetting onClose={() => setShowGoalModal(false)} />
      )}

      {showCustomPropertyModal && (
        <CustomPropertyModal onClose={() => setShowCustomPropertyModal(false)} />
      )}
    </div>
  );
}
