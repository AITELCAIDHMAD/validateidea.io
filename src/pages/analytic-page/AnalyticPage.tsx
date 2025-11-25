/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from 'react'
import { useGlobal } from '../../context/globalContext'
import ActiveVisitor from '../../dashboard/activeVisitor'
import GoalConversion from '../../dashboard/GoalConversion'
import KPIs from '../../dashboard/KPIs'
import MainChart from '../../dashboard/MainChart'
import TopDevice from '../../dashboard/TopDevice'
import TopLocation from '../../dashboard/TopLocation'
import TopPage from '../../dashboard/TopPage'
import TopSource from '../../dashboard/TopSource'
import { fetchServer2 } from '../../fetchServer'
import { countryFlags } from '../../helper/flags-front-end'
import { useDeviceDetection } from '../../hooks/useDeviceDetection'
import MapTab, { VisitorType } from '../../ui-components/MapTab'
import SelectedFilter from '../../ui-components/selectedFilter'
import TopHeader from '../../ui-components/topHeader'
import { PanelWrapper } from './PanelWraper'


export type GenericData = {
  name: string;
  uniquePageCount: number;
  totalPageCount: number;
}


export default function AnalyticPage() {
  let count = 0;
  console.log("rendered AnalyticPage", count++);



  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);
  const selectedFilters = useGlobal(state => state.selectedFilters);


  const [visitors, setVisitors] = useState<VisitorType[]>([]);
  const [referers, setReferers] = useState<GenericData[]>([]);

  const { isDesktop } = useDeviceDetection();

  const fetchMapData = useCallback(async () => {
    if (!selectedDomain) return;

    const response: any = await fetchServer2('/api/analytic2/softData', {
      columnName: 'country',
      selectedFilters: selectedFilters,
      offset: 0,
      limit: 100000
    })
    if (response.error) {
      return;
    }

    setVisitors(response.map((item: any) => ({
      ...item,
      ...countryFlags[item.name as string]
    })));

  }, [selectedFilters, selectedDomain])

  const fetchRefererData = useCallback(async () => {
    if (!selectedDomain) return;

    const response: any = await fetchServer2('/api/analytic2/softData', {
      columnName: 'referrer',
      selectedFilters: selectedFilters,
      offset: 0,
      limit: 100000
    })
    if (response.error) {
      return;
    }

    setReferers(response);

  }, [selectedFilters, selectedDomain])


  useEffect(() => {
    fetchMapData();
    fetchRefererData();
  }, [fetchMapData, selectedFilters, selectedDomain, timeRange, setVisitors, fetchRefererData]);


  return (
    <div className='lg:p-[24px] sm:p-[1px] w-full h-full '>
      <div className='flex flex-row justify-between align-center'>
        <TopHeader />
      </div>


      <div className="min-h-screen w-full  py-[24px] mt-[5px] flex flex-col rounded-[8px]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-[20px] mb-[16px] shadow-md p-[10px] rounded-md bg-white dark:bg-main-dark2 gap-[12px]">
          <h2 className="text-[20px] font-bold text-gray-800 dark:text-gray-100 flex items-center gap-[8px] w-full sm:min-w-[300px] sm:w-auto">
            <ActiveVisitor />
            Online

          </h2>
          <div className="w-full sm:w-auto">
            <SelectedFilter />
          </div>
        </div>


        <div className='w-full'>
          <KPIs />
        </div>

        {isDesktop && <div className='w-full mb-[10px] '>
          <MapTab visitors={visitors} referers={referers} />
        </div>}



        <div className='w-full'>
          <MainChart />
        </div>

        <div className="flex flex-col md:flex-row gap-[12px] mt-[20px] w-full">
          <div className="flex-1">
            <PanelWrapper title="Top Source">
              <TopSource />
            </PanelWrapper>
          </div>
          <div className="flex-1">
            <PanelWrapper title="Top Page">
              <TopPage />
            </PanelWrapper>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-[14px] mt-[20px] w-full">
          <div className="flex-1">
            <PanelWrapper title="Top Location">
              <TopLocation visitors={visitors} />
            </PanelWrapper>
          </div>
          <div className="flex-1">
            <PanelWrapper title="Top Device">
              <TopDevice />
            </PanelWrapper>
          </div>
        </div>

        <div className='w-full mt-[20px] p-1'>
          <GoalConversion />
        </div>
      </div>
    </div>
  )
}
