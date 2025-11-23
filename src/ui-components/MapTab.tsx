import type { TabsProps } from 'antd';
import { Tabs } from 'antd';
import { lazy, Suspense, useMemo, useState } from 'react';
import { GenericData } from '../pages/analytic-page/AnalyticPage';
import RenderSVG from './Button/RenderSVG';

const GlobeGlMap = lazy(() => import('./GlobeGl'));
const MapLibreMap = lazy(() => import('./maplibre'));

export interface VisitorType {
  country: string;
  coordinates: [number, number];
  name: string;
  uniquePageCount: number;
  totalPageCount: number;
  avgScrollDepth: number;
  avgDurationSeconds: number;
  bounceRate: number;
  ISO_numeric: string;
  ISO_A3: string;
  flag: string;
  countryName: string;
}

const MapTab: React.FC<{ visitors: VisitorType[], referers: GenericData[] }> = ({ visitors, referers }: { visitors: VisitorType[], referers: GenericData[] }) => {
  const [activeTab, setActiveTab] = useState<string>('flat');

  let count = 0;
  console.log("rendered ", count++);

  const items: TabsProps['items'] = useMemo(() => [
    {
      key: 'flat',
      label: (
        <span className={`flex items-center text-black dark:text-white transition-all duration-200 hover:opacity-80 ${activeTab === 'flat'
          ? 'bg-blue-100 dark:bg-blue-900 px-[8px] py-[4px] rounded-[4px] shadow-sm'
          : 'px-[6px] py-[2px]'
          }`}>
          <RenderSVG name="map" className="w-[14px] h-[14px] dark:invert" />
          <span className="ml-[8px] font-medium text-[12px]">2D Map</span>
        </span>
      ),
      children: (
        <div className="w-full">
          <Suspense fallback={<div className="flex items-center justify-center h-[400px]">Loading map...</div>}>
            <MapLibreMap visitors={visitors} referers={referers} />
          </Suspense>
        </div>
      ),
    },
    {
      key: '3d',
      label: (
        <span className={`flex items-center text-black dark:text-white transition-all duration-200 hover:opacity-80 ${activeTab === '3d'
          ? 'bg-blue-100 dark:bg-main-dark2 px-[8px] py-[4px] rounded-[4px] shadow-sm'
          : 'px-[6px] py-[2px]'
          }`}>
          <RenderSVG name="globe" className="w-[14px] h-[14px] dark:invert" />
          <span className="ml-[8px] font-medium text-[12px]">3D Globe</span>
        </span>
      ),
      children: (
        <div className="w-full">
          <Suspense fallback={<div className="flex items-center justify-center h-[400px]">Loading globe...</div>}>
            <GlobeGlMap visitors={visitors} referers={referers} />
          </Suspense>
        </div>
      ),
    },

  ], [activeTab, visitors, referers]);

  const handleTabChange = useMemo(() => (key: string) => {
    setActiveTab(key);
  }, []);

  const containerClassName = useMemo(() =>
    `bg-white h-full dark:bg-main-dark2 rounded-[12px] shadow-md border border-gray-100 dark:border-gray-700 px-[10px]`,
    []
  );

  return (
    <div className={containerClassName}>
      <Tabs
        activeKey={activeTab}
        items={items}
        onChange={handleTabChange}
        className="visitor-map-tabs"
        tabPosition="top"
        size="middle"
        style={{
          color: 'var(--main-blue-color)'
        }}
      />
    </div>
  );
};

export default MapTab;
