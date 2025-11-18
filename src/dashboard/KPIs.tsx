import { Skeleton } from 'antd';
import { useEffect, useState } from 'react';
import { TimeName, useGlobal } from '../context/globalContext';
import { fetchServer2 } from '../fetchServer';
import { formatFromSeconds, formatNumber, } from '../helper/helper-front-end';
import { roundNumberToHumanReadable } from '../helper/utils';
export interface KPIsProps {
  id: string, label: string, value: string, change: string, increase: boolean, percentage: number, previousValue: string
};


export interface KPIDataResponse {
  unique_visitor: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
  total_visit: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
  total_page_view: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
  view_per_visit: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
  bounce_rate: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
  visit_duration: {
    value: number;
    previousValue: number;
    change: number;
    percentage: number;
    increase: boolean;
  };
}



const KPIs = () => {

  const timeRange = useGlobal(state => state.timeRange);
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);

  const [isLoading, setIsLoading] = useState(false);

  const [kpiData, setKpiData] = useState<KPIDataResponse>({} as KPIDataResponse);


  useEffect(() => {
    const fetchKpiData = async () => {
      if (!selectedDomain) return;

      setIsLoading(true);

      const response = await fetchServer2('/api/analytic2/kpiData', {
        selectedFilters: selectedFilters
      })

      setIsLoading(false);


      if (response.error) {
        return;
      }

      setKpiData(response);

    }

    fetchKpiData();
  }, [selectedFilters, setKpiData, timeRange, selectedDomain])




  const getPreviousTimeName = (timeName: TimeName) => {
    switch (timeName) {
      case "today":
        return "yesterday";
      case "yesterday":
        return "3 days ago";
      case "3daysago":
        return "7 days ago";
      case "week":
        return "last week";
      case "month":
        return "last month";
      case "year":
        return "last year";
      case "realtime":
        return "last 5 minutes";
      case "custom":
        return `from ${timeRange.startDate} to ${timeRange.endDate}`;
    }
  }


  const getTooltipContent = (key: string) => {
    switch (key) {
      case "visitDuration":
        return "Total recording time in seconds";
      case "bounceRate":
        return "Percentage of visits that leave the website after viewing only one page";
      case "viewsPerVisit":
        return "Average number of pages viewed per visit";
      case "totalPageviews":
        return "Total number of pageviews";
      case "totalVisits":
        return "Total number of visits";
      case "uniqueVisitors":
        return "Total number of unique visitors";
      default:
        return "";
    }
  }

  if (isLoading) {
    return (
      <div className="p-[16px] md:p-[20px] bg-white dark:bg-main-dark2 rounded-[8px] mb-[20px] shadow-md">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-[16px] md:gap-0">
          {[
            { key: 'unique_visitor', label: 'Unique Visitors' },
            { key: 'total_visit', label: 'Total Visits' },
            { key: 'total_page_view', label: 'Total Pageviews' },
            { key: 'view_per_visit', label: 'Views Per Visit' },
            { key: 'bounce_rate', label: 'Bounce Rate' },
            { key: 'visit_duration', label: 'Visit Duration' }
          ].map(({ key, label }) => (
            <div key={key} className="flex flex-col gap-[8px] p-[16px]  border-gray-200 dark:border-gray-700 last:border-r-0">
              <div className="text-gray-600 dark:text-gray-400 text-sm">{label}</div>
              <Skeleton.Input active size="small" />
            </div>
          ))}
        </div>
      </div>
    );
  }







  return (
    <div className="p-[16px] md:p-[20px] bg-white dark:bg-main-dark2 rounded-[8px] mb-[20px] shadow-md">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-[16px] md:gap-0">
        {kpiData && Object.entries(kpiData).map(([key, kpi], index: number) => {
          // Map the backend keys to display labels
          const getLabel = (key: string) => {
            switch (key) {
              case "unique_visitor":
                return "Unique Visitors";
              case "total_visit":
                return "Total Visits";
              case "total_page_view":
                return "Total Pageviews";
              case "view_per_visit":
                return "Views Per Visit";
              case "bounce_rate":
                return "Bounce Rate";
              case "visit_duration":
                return "Visit Duration";
              default:
                return key;
            }
          };

          // Map the backend keys to tooltip IDs
          const getTooltipKey = (key: string) => {
            switch (key) {
              case "unique_visitor":
                return "uniqueVisitors";
              case "total_visit":
                return "totalVisits";
              case "total_page_view":
                return "totalPageviews";
              case "view_per_visit":
                return "viewsPerVisit";
              case "bounce_rate":
                return "bounceRate";
              case "visit_duration":
                return "visitDuration";
              default:
                return key;
            }
          };

          return (
            <div data-tooltip-id='global' data-tooltip-content={getTooltipContent(getTooltipKey(key))} key={index} className="text-center text-gray-800 dark:text-gray-200 px-[8px] md:px-[16px] py-[12px] md:py-0 border-b md:border-b-0 md:border-r md:last:border-r-0 border-gray-200 dark:border-gray-700">
              <h3 className="text-[12px] md:text-[14px] mb-[8px] md:mb-[12px] text-gray-700 dark:text-gray-300 font-medium tracking-wide">
                {getLabel(key).toUpperCase()}
              </h3>
              <div className="flex items-center justify-center gap-[10px] whitespace-nowrap">
                <p className="text-[24px] md:text-[28px] font-bold whitespace-nowrap">
                  {key === "visit_duration" && formatFromSeconds(Number(kpi.value), 2)}
                  {key === "bounce_rate" && formatNumber(Number(kpi.value || 0), 1) + "%"}
                  {key !== "visit_duration" && key !== "bounce_rate" && roundNumberToHumanReadable(Number(kpi.value || 0), 1)}
                </p>
                {key != "bounce_rate" ? <p data-tooltip-id='global' data-tooltip-content={`percentage change relatively to ${getPreviousTimeName(timeRange.name as TimeName)} `} className={`text-[11px] md:text-[12px] font-medium flex items-center gap-[4px] whitespace-nowrap ${kpi?.increase && kpi.percentage !== 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {kpi.percentage !== 0 && <span className="text-[12px] md:text-[14px] font-thin">{kpi?.increase ? '↗' : '↙'}</span>}
                  {formatNumber(kpi?.percentage || 0, 1)}%
                </p>
                  : <p data-tooltip-id='global' data-tooltip-content={`percentage change relatively to ${getPreviousTimeName(timeRange.name as TimeName)} `} className={`text-[11px] md:text-[12px] font-medium flex items-center gap-[4px] whitespace-nowrap ${kpi?.increase && kpi.percentage !== 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                    {kpi.percentage !== 0 && <span className="text-[12px] md:text-[14px] font-thin">{kpi?.increase ? '↗' : '↙'}</span>}
                    {formatNumber(kpi?.percentage || 0, 0)}%
                  </p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KPIs;