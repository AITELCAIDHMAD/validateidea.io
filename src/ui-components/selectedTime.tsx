import { CalendarOutlined, CheckOutlined, RedoOutlined } from '@ant-design/icons';
import { Button, Select } from 'antd';
import { endOfDay, endOfMonth, endOfWeek, endOfYear, format, startOfDay, startOfMonth, startOfWeek, startOfYear, subDays, subMinutes, subMonths, subWeeks, subYears } from 'date-fns';
import { useCallback, useEffect, useRef } from 'react';
import DatePicker from 'react-datepicker';
import { TimeName, useGlobal } from '../context/globalContext';
import { formatDateClickhouse } from '../helper/helper-front-end';



export default function TimeComponent({ withTime = true }: { withTime?: boolean }) {
    const timeRange = useGlobal(state => state.timeRange);
    const setTimeRange = useGlobal(state => state.setTimeRange);

    const startDatePickerRef = useRef<any>(null);
    const endDatePickerRef = useRef<any>(null);

    const handleTimeRangeChange = useCallback((mode: TimeName, start?: string | null, end?: string | null) => {
        const now = new Date();

        let newStart = start;
        let newEnd = end;

        if (!start || !end) {
            switch (mode) {
                case 'realtime':
                    newStart = formatDateClickhouse(subMinutes(now, 5));
                    newEnd = formatDateClickhouse(now);
                    break;
                case 'today':
                    newStart = formatDateClickhouse(startOfDay(now));
                    newEnd = formatDateClickhouse(endOfDay(now));
                    break;
                case 'yesterday':
                    newStart = formatDateClickhouse(startOfDay(subDays(now, 1)));
                    newEnd = formatDateClickhouse(endOfDay(subDays(now, 1)));
                    break;
                case '3daysago':
                    newStart = formatDateClickhouse(subDays(now, 3));
                    newEnd = formatDateClickhouse(now);
                    break;
                case 'week':
                    newStart = formatDateClickhouse(startOfWeek(now));
                    newEnd = formatDateClickhouse(endOfWeek(now));
                    break;
                case 'month':
                    newStart = formatDateClickhouse(startOfMonth(now));
                    newEnd = formatDateClickhouse(endOfMonth(now));
                    break;
                case 'year':
                    newStart = formatDateClickhouse(startOfYear(now));
                    newEnd = formatDateClickhouse(endOfYear(now));
                    break;
                case 'lastweek':
                    newStart = formatDateClickhouse(startOfWeek(subWeeks(now, 1)));
                    newEnd = formatDateClickhouse(endOfWeek(subWeeks(now, 1)));
                    break;
                case 'lastmonth':
                    newStart = formatDateClickhouse(startOfMonth(subMonths(now, 1)));
                    newEnd = formatDateClickhouse(endOfMonth(subMonths(now, 1)));
                    break;
                case 'lastyear':
                    newStart = formatDateClickhouse(startOfYear(subYears(now, 1)));
                    newEnd = formatDateClickhouse(endOfYear(subYears(now, 1)));
                    break;
                case 'custom':
                    if (timeRange.startDate && timeRange.endDate) {
                        newStart = formatDateClickhouse(new Date(timeRange.startDate));
                        newEnd = formatDateClickhouse(new Date(timeRange.endDate));
                    } else {
                        newStart = formatDateClickhouse(now);
                        newEnd = formatDateClickhouse(now);
                    }
                    break;
            }
        }

        setTimeRange(mode, newStart || '', newEnd || '');
    }, []);


    // in case the realtime it should set startDate and endDate for 5 minutes ago each 5 seconds
    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (timeRange.name === 'realtime') {
            interval = setInterval(() => {
                setTimeRange('realtime', formatDateClickhouse(subMinutes(new Date(), 5)), formatDateClickhouse(new Date()));
            }, 15_000); // 15 seconds
        }

        return () => clearInterval(interval);
    }, [timeRange.name, setTimeRange]);

    return (
        <div className="flex w-full flex-col lg:flex-row rounded-lg bg-white dark:bg-main-dark2 hover:shadow-lg duration-300 z-50">
            <div className="flex flex-wrap justify-center lg:justify-start items-center border-gray-200 dark:border-gray-600">
                <Select
                    data-tooltip-id="global"
                    data-tooltip-content={`${timeRange.startDate} - ${timeRange.endDate}`}
                    value={timeRange.name}
                    onSelect={(value) => handleTimeRangeChange(value as TimeName)}
                    className="min-w-[200px] w-full h-10"
                    style={{
                        marginLeft: timeRange.name === 'custom' ? '2px' : undefined,
                        marginRight: timeRange.name === 'custom' ? '4px' : undefined
                    }}
                >
                    <Select.Option value="today" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">Today</Select.Option>
                    <Select.Option value="realtime" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">Realtime</Select.Option>
                    <Select.Option value="yesterday" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">Yesterday</Select.Option>
                    <Select.Option value="3daysago" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">3 days ago</Select.Option>
                    <Select.Option value="week" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">This Week</Select.Option>
                    <Select.Option value="month" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">This Month</Select.Option>
                    <Select.Option value="year" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">This Year</Select.Option>
                    <Select.Option value="custom" className="dark:bg-main-dark2 dark:text-white dark:hover:bg-gray-700 hover:bg-gray-100">Custom</Select.Option>
                </Select>
            </div>

            {timeRange.name === 'custom' && (
                <div className="flex flex-col sm:flex-row items-center gap-2 lg:gap-3 p-[5px] flex-1">
                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <DatePicker
                            data-tooltip-id="global"
                            ref={startDatePickerRef}
                            selected={timeRange.startDate ? new Date(timeRange.startDate) : null}
                            onChange={(date: Date | null) => {
                                handleTimeRangeChange('custom', date ? format(date, 'yyyy-MM-dd HH:mm:ss') : null, timeRange.endDate);
                            }}
                            showTimeSelect={withTime}
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat={withTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy"}
                            className="w-full sm:w-36 lg:w-40 p-2 text-xs lg:text-sm rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200"
                            placeholderText={withTime ? "Start date & time" : "Start date"}
                            showTimeInput={withTime}
                            timeInputLabel="Time:"
                            dateFormatCalendar="MMMM yyyy"
                            isClearable={false}
                            allowSameDay={true}
                            shouldCloseOnSelect={true}
                            renderCustomHeader={() => (
                                <div className="flex flex-col justify-between px-4 lg:px-8 py-4 rounded-lg shadow-sm items-center hover:shadow-md transition-shadow duration-200">
                                    <h2 className="text-base lg:text-lg font-semibold mb-2 text-center">
                                        Start Date: {timeRange.startDate ? new Date(timeRange.startDate).toLocaleString('default', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                                    </h2>

                                    {withTime && (
                                        <div className="text-xs lg:text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-2 lg:p-3 rounded-md border border-gray-200 dark:border-gray-600 text-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                                            Keep time to 00:00 to view full day report
                                        </div>
                                    )}

                                    {withTime && (
                                        <div className="text-xs lg:text-sm text-gray-600 dark:text-gray-300 p-2 lg:p-3 rounded-md">
                                            <div className="flex flex-col sm:flex-row gap-2">
                                                <Button
                                                    variant="outlined"
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="Reset"
                                                    icon={<RedoOutlined className="mr-1" />}
                                                    onClick={() => handleTimeRangeChange('custom', null, timeRange.endDate)}
                                                    className="px-2 flex space-between lg:px-3 py-1 text-xs lg:text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    Reset
                                                </Button>

                                                <Button
                                                    variant="outlined"
                                                    type="primary"
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="Start of day"
                                                    icon={<CalendarOutlined className="mr-1" />}
                                                    onClick={() => {
                                                        const date = new Date(timeRange.startDate as string);
                                                        handleTimeRangeChange('custom', format(startOfDay(date), 'yyyy-MM-dd HH:mm:ss'), timeRange.endDate);
                                                    }}
                                                    className="px-2 lg:px-3 py-1 text-xs lg:text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-blue-600 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    Start of day
                                                </Button>

                                                <Button
                                                    variant="outlined"
                                                    type="primary"
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="Validate"
                                                    onClick={() => {
                                                        startDatePickerRef.current?.setOpen(false);
                                                    }}
                                                    icon={<CheckOutlined className="mr-1" />}
                                                    className="px-2 lg:px-3 py-1 text-xs lg:text-sm bg-green-600 text-white hover:bg-green-700 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    Validate
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        />
                        <div className="flex items-center justify-center w-2 lg:w-2">
                            <div className="w-full h-[1px] bg-gray-300 dark:bg-gray-600"></div>
                        </div>
                        <DatePicker
                            data-tooltip-id="global"
                            data-tooltip-content="End Date"
                            ref={endDatePickerRef}
                            selected={timeRange.endDate ? new Date(timeRange.endDate) : null}
                            onChange={(date: Date | null) => {
                                handleTimeRangeChange('custom', timeRange.startDate, date ? format(date, 'yyyy-MM-dd HH:mm:ss') : null);
                            }}
                            showTimeSelect={withTime}
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat={withTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy"}
                            className="w-full sm:w-36 lg:w-40 p-2 text-xs lg:text-sm rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200"
                            placeholderText={withTime ? "End date & time" : "End date"}
                            showTimeInput={withTime}
                            timeInputLabel="Time:"
                            dateFormatCalendar="MMMM yyyy"
                            isClearable={false}
                            renderCustomHeader={({
                                date,
                            }) => (
                                <div className="flex flex-col justify-between px-4 lg:px-8 py-4 rounded-lg shadow-sm items-center hover:shadow-md transition-shadow duration-200">
                                    <h2 className="text-base lg:text-lg font-semibold mb-2 text-center">
                                        End Date: {date.toLocaleString('default', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </h2>

                                    {withTime && (
                                        <div className="text-xs lg:text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-2 lg:p-3 rounded-md border border-gray-200 dark:border-gray-600 text-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                                            Keep time to 23:59 to view full day report
                                        </div>
                                    )}

                                    {withTime && (
                                        <div className="text-xs lg:text-sm text-gray-600 dark:text-gray-300 p-2 lg:p-3 rounded-md">
                                            <div className="flex flex-col sm:flex-row gap-2">
                                                <Button
                                                    variant="outlined"
                                                    icon={<RedoOutlined className="mr-1" />}
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="Reset"
                                                    onClick={() => handleTimeRangeChange('custom', timeRange.startDate, null)}
                                                    className="px-2 lg:px-3 py-1 text-xs lg:text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    Reset
                                                </Button>

                                                <Button
                                                    variant="outlined"
                                                    type="primary"
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="End of day"
                                                    icon={<CalendarOutlined className="mr-1" />}
                                                    onClick={() => {
                                                        const date = new Date(timeRange.endDate as string);
                                                        handleTimeRangeChange('custom', timeRange.startDate, format(endOfDay(date), 'yyyy-MM-dd HH:mm:ss'));
                                                    }}
                                                    className="px-2 lg:px-3 py-1 text-xs lg:text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-blue-600 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    End of day
                                                </Button>

                                                <Button
                                                    variant="outlined"
                                                    type="primary"
                                                    data-tooltip-id="global"
                                                    data-tooltip-content="Validate"
                                                    icon={<CheckOutlined className="mr-1" />}
                                                    onClick={() => {
                                                        endDatePickerRef.current?.setOpen(false);
                                                    }}
                                                    className="px-2 lg:px-3 py-1 text-xs lg:text-sm bg-green-600 text-white hover:bg-green-700 rounded-md transition-all duration-200 hover:scale-105"
                                                >
                                                    Validate
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
