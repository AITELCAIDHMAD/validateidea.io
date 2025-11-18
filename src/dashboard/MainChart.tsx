import { Empty, Radio, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useGlobal } from '../context/globalContext';
import { fetchServer2 } from '../fetchServer';
import { roundNumberToHumanReadable } from '../helper/utils';

const MainChart = () => {
  const [chartData, setChartData] = useState<any[]>([]);
  const timeFilter = useGlobal(state => state.timeFilter);
  const setTimeFilter = useGlobal(state => state.setTimeFilter);
  const timeRange = useGlobal(state => state.timeRange);
  const analyticDataIsLoading = useGlobal(state => state.analyticDataIsLoading);
  const selectedFilters = useGlobal(state => state.selectedFilters);
  const selectedDomain = useGlobal(state => state.selectedDomain);
  useEffect(() => {
    const fetchChartData = async () => {
      if (!selectedDomain) return;

      const response = await fetchServer2('/api/analytic2/chartData', {
        selectedFilters,
        columnName: timeFilter
      });

      if (response.error) {
        return;
      }

      setChartData(response);
    };

    fetchChartData();
  }, [selectedFilters, timeFilter, selectedDomain]);

  useEffect(() => {
    switch (timeRange.name) {
      case 'realtime':
        setTimeFilter('hourly');
        break;
      case 'today':
        setTimeFilter('hourly');
        break;
      case 'week':
        setTimeFilter('daily');
        break;
      case 'month':
        setTimeFilter('weekly');
        break;
      case 'year':
        setTimeFilter('monthly');
        break;
      case 'yesterday':
        setTimeFilter('hourly');
        break;
      case '3daysago':
        setTimeFilter('daily');
        break;
      default:
        setTimeFilter('daily');
    }
  }, [timeRange, setTimeFilter])

  const handleTimeFilterChange = (e: any) => {
    setTimeFilter(e.target.value);
  };

  const isDataEmpty = !chartData || !chartData[timeFilter as any] || chartData[timeFilter as any].length === 0;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-[12px] border border-gray-200 dark:border-gray-600 rounded-[8px] shadow-lg backdrop-blur-sm">
          <p className="text-[12px] sm:text-[13px] font-medium text-gray-600 dark:text-gray-300 mb-[4px]">
            {label}
          </p>
          <div className="flex items-center gap-[8px]">
            <div className="w-[8px] h-[8px] rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
            <span className="text-[13px] sm:text-[14px] font-semibold text-gray-900 dark:text-white">
              {roundNumberToHumanReadable(payload[0].value)} visitors
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-[16px] sm:p-[20px] lg:p-[24px] rounded-[12px] shadow-sm border border-gray-100 dark:border-gray-800">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-[12px] mb-[20px]">
        <div>
          <h3 className="text-[16px] sm:text-[18px] font-semibold text-gray-900 dark:text-white mb-[4px]">
            Unique Visitors
          </h3>

        </div>
        <Radio.Group
          value={timeFilter}
          onChange={handleTimeFilterChange}
          className="flex"
          buttonStyle="solid"
          size="small"
        >
          {(timeRange.name != 'realtime' && timeRange.name == 'today') && (
            <Radio.Button
              value="hourly"
              className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 text-[12px] sm:text-[13px] px-[12px] sm:px-[16px] font-medium"
            >
              Hourly
            </Radio.Button>
          )}
          {(timeRange.name != 'realtime' && timeRange.name != 'today') && (
            <>
              <Radio.Button
                value="daily"
                className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 text-[12px] sm:text-[13px] px-[10px] sm:px-[14px] font-medium"
              >
                Daily
              </Radio.Button>
              <Radio.Button
                value="weekly"
                className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 text-[12px] sm:text-[13px] px-[10px] sm:px-[14px] font-medium"
              >
                Weekly
              </Radio.Button>
              <Radio.Button
                value="monthly"
                className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 text-[12px] sm:text-[13px] px-[10px] sm:px-[14px] font-medium"
              >
                Monthly
              </Radio.Button>
            </>
          )}
        </Radio.Group>
      </div>

      {analyticDataIsLoading && (
        <div className="flex justify-center p-[20px] bg-white dark:bg-main-dark2 rounded-[8px] mb-[20px] shadow-md">
          <Spin />
        </div>
      )}

      {isDataEmpty && !analyticDataIsLoading ? (
        <div className="flex flex-col justify-center items-center h-[320px] sm:h-[360px] lg:h-[420px]">

          <Empty
            description={
              <span className="text-gray-500 dark:text-gray-400 text-[14px] font-medium">
                No Active Visitors found
              </span>
            }
          />
        </div>
      ) : (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 rounded-[8px] -z-10"></div>
          <ResponsiveContainer width="100%" height={window.innerWidth < 640 ? 280 : window.innerWidth < 1024 ? 340 : 420}>
            <LineChart
              data={chartData[timeFilter as any]}
              margin={{
                top: 20,
                right: window.innerWidth < 640 ? 10 : 30,
                left: window.innerWidth < 640 ? 10 : 20,
                bottom: 20
              }}
            >
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
                </linearGradient>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="2 4"
                stroke="#e5e7eb"
                className="dark:stroke-gray-700 opacity-30"
                horizontal={true}
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#9ca3af"
                className="dark:stroke-gray-500"
                fontSize={window.innerWidth < 640 ? 11 : 12}
                tick={{ fontSize: window.innerWidth < 640 ? 11 : 12, fill: '#9ca3af' }}
                axisLine={false}
                tickLine={false}
                tickMargin={12}
              />

              <YAxis
                stroke="#9ca3af"
                className="dark:stroke-gray-500"
                fontSize={window.innerWidth < 640 ? 11 : 12}
                tick={{ fontSize: window.innerWidth < 640 ? 11 : 12, fill: '#9ca3af' }}
                tickFormatter={(value: any) => roundNumberToHumanReadable(value) as any}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
              />

              <Tooltip content={<CustomTooltip />} />

              <Line
                type="monotone"
                dataKey="value"
                name="Unique Visitors"
                stroke="url(#colorGradient)"
                strokeWidth={window.innerWidth < 640 ? 2.5 : 3}
                dot={{
                  fill: '#ffffff',
                  stroke: '#3b82f6',
                  strokeWidth: 2,
                  r: window.innerWidth < 640 ? 4 : 5,
                  className: 'drop-shadow-sm'
                }}
                activeDot={{
                  r: window.innerWidth < 640 ? 6 : 7,
                  fill: '#3b82f6',
                  stroke: '#ffffff',
                  strokeWidth: 3,
                  className: 'drop-shadow-md'
                }}
                filter="url(#glow)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default MainChart;
