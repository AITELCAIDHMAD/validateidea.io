import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Input, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { SortOrder } from 'antd/es/table/interface';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import debounce from 'lodash/debounce';

import './AntdTable.css';
import ExportButton from './exportButton';

interface GenericTableProps<T> {
    data: T[];
    setData: (data: T[]) => void;
    shouldRefetch: number;
    columns: ColumnsType<T>;
    tableKey: string;
    showExportButton?: boolean;
    onExport?: (type: 'current' | 'all') => void;
    isExportLoading?: boolean;
    rowSelection?: any;
    renderButtons?: React.ReactNode;
    rowKey?: (record: T) => string;
    selectedRowKey?: string;
    fetchData: (params: {
        page: number;
        pageSize: number;
        column?: string;
        searchText?: string;
        globalSearch?: string;
        filters?: Record<string, any>;
    }) => Promise<{
        data: T[];
        pagination: {
            total: number;
            current: number;
            pageSize: number;
            totalPages: number;
        };
    }>;
    parentLoading?: boolean;
    emptyText?: string;
}

interface TableFilters {
    filteredInfo: Record<string, any>;
    sortedInfo: {
        columnKey?: string;
        order?: SortOrder;
    };
    searchText: string;
    searchedColumn: string;
    globalSearchText: string;
}

export default function GenericTable<T extends Record<string, any>>({
    columns: initialColumns,
    fetchData,
    tableKey,
    shouldRefetch,
    showExportButton = false,
    onExport = () => { },
    isExportLoading = false,
    rowSelection = false,
    renderButtons = null,
    rowKey = (record: T) => record.id,
    data = [],
    setData = () => { },
    parentLoading = false,
    selectedRowKey = "",
    emptyText = "No data found",
}: GenericTableProps<T>) {
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [filteredInfo, setFilteredInfo] = useState<Record<string, any>>({});
    const [sortedInfo, setSortedInfo] = useState<{
        columnKey?: string;
        order?: SortOrder;
    }>({});
    const [globalSearchText, setGlobalSearchText] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({
        total: 0,
        current: 1,
        pageSize: 10,
        totalPages: 0
    });




    const handleFetchData = useCallback(
        async (page: number, pageSize: number, searchParams: {
            column: string;
            searchText: string;
            globalSearch: string;
            filters: Record<string, any>;
        }) => {
            setLoading(true);

            try {
                const response = await fetchData({
                    page,
                    pageSize,
                    ...searchParams
                });

                // Only set loading to false after successful response
                setData(response.data as T[] || []);
                setPagination({
                    total: response.pagination.total || 0,
                    current: response.pagination.current || 1,
                    pageSize: response.pagination.pageSize || 10,
                    totalPages: response.pagination.totalPages || 0
                });
            } catch (error) {
                console.error('Failed to fetch data:', error);
                // Set empty data on error
                setData([]);
                setPagination({
                    total: 0,
                    current: 1,
                    pageSize: 10,
                    totalPages: 0
                });
            } finally {
                setLoading(false);
            }
        },
        [fetchData, setData, setPagination]
    );


    const firstLoad = useRef(true);

    // Modify the filters loading effect
    useEffect(() => {

        if (firstLoad.current) {
            firstLoad.current = false;
            return; // skip initial duplicate
        }

        const savedFilters = localStorage.getItem(`table_filters_${tableKey}`);
        if (savedFilters) {
            const parsedFilters: TableFilters = JSON.parse(savedFilters);
            setFilteredInfo(parsedFilters.filteredInfo);
            setSortedInfo(parsedFilters.sortedInfo);
            setSearchText(parsedFilters.searchText?.trim());
            setSearchedColumn(parsedFilters.searchedColumn);
            setGlobalSearchText(parsedFilters.globalSearchText?.trim());


            setTimeout(() => {
                // Apply saved filters
                handleFetchData(1, pagination?.pageSize || 10, {
                    filters: parsedFilters?.filteredInfo,
                    column: parsedFilters?.searchedColumn,
                    searchText: parsedFilters?.searchText?.trim(),
                    globalSearch: parsedFilters?.globalSearchText?.trim()
                });

            }, 1000);
        }

    }, [tableKey]); // This effect runs only once on mount



    // Save filters to localStorage whenever they change
    useEffect(() => {
        const filtersToSave: TableFilters = {
            filteredInfo,
            sortedInfo,
            searchText,
            searchedColumn,
            globalSearchText: globalSearchText as string
        };
        localStorage.setItem(`table_filters_${tableKey}`, JSON.stringify(filtersToSave));
    }, [filteredInfo, sortedInfo, searchText, searchedColumn, globalSearchText, tableKey]);



    //should refresh if shouldRefetch has changed
    useEffect(() => {

        if (!shouldRefetch) {
            return;
        }

        handleFetchData(pagination?.current || 1, pagination?.pageSize || 10, {
            column: searchedColumn,
            searchText: searchText,
            globalSearch: globalSearchText as string,
            filters: filteredInfo,
        });
    }, [shouldRefetch]); // yes this is correct keep it like this




    const debouncedFetchData = useMemo(
        () => debounce((value: string) => {
            handleFetchData(pagination?.current || 1, pagination?.pageSize || 10, {
                globalSearch: value,
                filters: filteredInfo,
                column: searchedColumn,
                searchText: searchText,

            });
        }, 1000),
        [pagination, handleFetchData, filteredInfo, searchedColumn, searchText]
    );

    const handleSearchInput = async (value: string) => {
        setTimeout(() => {
            setGlobalSearchText(value?.trim());
            debouncedFetchData(value);
        }, 0);
    };




    const debouncedSearch = useCallback((selectedKeys: string[], confirm: () => void, dataIndex: string) => {
        confirm();
        setSearchText(selectedKeys[0]?.trim());
        setSearchedColumn(dataIndex);
        handleFetchData(1, pagination.pageSize, {
            column: dataIndex,
            searchText: selectedKeys[0]?.trim(),
            globalSearch: globalSearchText as string,
            filters: filteredInfo,
        });
    }, [handleFetchData, pagination, filteredInfo, globalSearchText]);

    const handleSearch = (selectedKeys: string[], confirm: () => void, dataIndex: string) => {
        debouncedSearch(selectedKeys, confirm, dataIndex);
    };



    const removeFilter = useCallback((key: string) => {
        const newFilteredInfo = { ...filteredInfo };
        delete newFilteredInfo[key];
        setFilteredInfo(newFilteredInfo);

        // Create a filters object that matches antd Table's expected format
        const tableFilters: Record<string, string[] | null> = {};
        Object.keys(newFilteredInfo).forEach(filterKey => {
            tableFilters[filterKey] = Array.isArray(newFilteredInfo[filterKey])
                ? newFilteredInfo[filterKey]
                : [newFilteredInfo[filterKey]];
        });
        // Set the removed filter to null explicitly
        tableFilters[key] = null;

        // Update the Table's filters through the onChange handler
        const currentPagination = {
            current: pagination.current,
            pageSize: pagination.pageSize
        };

        // Trigger the table's onChange to sync the filter state
        handleFetchData(currentPagination.current, currentPagination.pageSize, {
            column: searchedColumn,
            searchText: searchText,
            globalSearch: globalSearchText as string,
            filters: newFilteredInfo,
        });
    }, [handleFetchData, pagination, filteredInfo, globalSearchText, searchText, searchedColumn]);

    const removeSearchFilter = useCallback(() => {
        setSearchText('');
        setSearchedColumn('');
        handleFetchData(pagination.current, pagination.pageSize, {
            column: searchedColumn,
            searchText: searchText?.trim(),
            globalSearch: globalSearchText as string,
            filters: filteredInfo,
        });
    }, [handleFetchData, pagination, filteredInfo, globalSearchText, searchText, searchedColumn]);

    const removeGlobalSearch = useCallback(() => {
        setGlobalSearchText('');
        handleFetchData(pagination.current, pagination.pageSize, {
            column: searchedColumn,
            searchText: searchText,
            globalSearch: globalSearchText as string,
            filters: filteredInfo,
        });
    }, [handleFetchData, pagination, filteredInfo, globalSearchText, searchText, searchedColumn]);

    // Modify your columns to include filteredValue
    const columns = initialColumns.map((col: any) => ({
        ...col,
        filteredValue: filteredInfo[col.dataIndex as string] || null
    }));

    return (
        <div className=" w-full">
            <Card className=" shadow-lg rounded-[12px] border-1 border-gray-200 dark:border-gray-700 overflow-hidden w-full h-fit ">


                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[16px] mb-[24px]">

                    <div className="flex flex-wrap items-center gap-[8px]">

                        <Space wrap>
                            {Object.entries(filteredInfo).map(([key, values]) => {
                                if (!values || values.length === 0) return null;
                                return (
                                    <Button
                                        data-tooltip-id="global"
                                        data-tooltip-content="Remove Filter"
                                        key={key}
                                        size="small"
                                        className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-0 flex items-center gap-[4px] rounded-[6px] hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors shadow-sm"
                                        onClick={() => removeFilter(key)}
                                    >
                                        {key}: {Array.isArray(values) ? values.join(', ') : values}
                                        <CloseOutlined className="text-[12px]" />
                                    </Button>
                                );
                            })}
                            {searchedColumn && searchText && (
                                <Button
                                    data-tooltip-id="global"
                                    data-tooltip-content="Remove Search Filter"
                                    size="small"
                                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-0 flex items-center gap-[4px] rounded-[6px] hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors shadow-sm"
                                    onClick={removeSearchFilter}
                                >
                                    {searchedColumn}: {searchText}
                                    <CloseOutlined className="text-[12px]" />
                                </Button>
                            )}
                            {globalSearchText && (
                                <Button
                                    data-tooltip-id="global"
                                    data-tooltip-content="Remove Global Search"
                                    size="small"
                                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-0 flex items-center gap-[4px] rounded-[6px] hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors shadow-sm"
                                    onClick={removeGlobalSearch}
                                >
                                    Global: {globalSearchText}
                                    <CloseOutlined className="text-[12px]" />
                                </Button>
                            )}
                        </Space>
                    </div>





                    <div className="flex items-center gap-[8px]">


                        <div className="flex items-center gap-[8px]">
                            {renderButtons}
                        </div>

                        <Input
                            data-tooltip-id="global"
                            data-tooltip-content="Search"
                            placeholder="Search"
                            prefix={<SearchOutlined className="text-gray-400" />}
                            value={globalSearchText as string}
                            onChange={e => handleSearchInput(e.target.value)}
                            className="hover:border-blue-300 dark:hover:border-blue-500 min-w-[200px] h-[40px] text-[14px] rounded-[8px] border-gray-200 dark:border-gray-700 shadow-sm"
                            allowClear
                        />
                        <Button
                            data-tooltip-id="global"
                            data-tooltip-content="Refresh"
                            onClick={() => handleFetchData(pagination.current, pagination.pageSize, {
                                column: searchedColumn,
                                searchText: searchText,
                                globalSearch: globalSearchText as string,
                                filters: filteredInfo,
                            })}
                            className="h-[40px] flex items-center gap-[4px] bg-white dark:bg-main-dark2 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-[8px] shadow-sm"
                        >
                            <svg className="w-[14px] h-[12px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21.1679 8C19.6247 4.46819 16.1006 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C16.1006 22 19.6247 19.5318 21.1679 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M17 8H21.4C21.7314 8 22 7.73137 22 7.4V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Button>

                        {showExportButton && <ExportButton onExport={onExport} isExportLoading={isExportLoading} />}

                    </div>
                </div>

                <Table<T>
                    locale={{
                        emptyText: <Empty description={emptyText} className="dark:text-gray-200 p-[24px] m-[24px] min-h-[100px]" />
                    }}
                    rowKey={rowKey}
                    rowSelection={rowSelection ? rowSelection : undefined}
                    columns={columns}  // Use the modified columns instead of initialColumns
                    dataSource={data}
                    className="dark:text-gray-200 w-full shadow-md"
                    loading={loading || parentLoading}
                    pagination={{
                        current: pagination?.current || 1,
                        pageSize: pagination?.pageSize || 10,
                        total: pagination?.total || 0,
                        showSizeChanger: true,
                        className: "dark:text-gray-200",
                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`
                    }}
                    onChange={(pagination, filters, sorter) => {
                        setFilteredInfo(filters);
                        setSortedInfo(sorter as { columnKey?: string; order?: SortOrder });
                        if (!('order' in sorter)) {
                            handleFetchData(pagination.current || 1, pagination.pageSize || 10, {
                                column: searchedColumn,
                                searchText: searchText,
                                globalSearch: globalSearchText as string,
                                filters: filters,
                            });
                        }
                    }}
                    scroll={{ x: 'max-content' }}
                    rowClassName={(record: T) => `${rowKey(record) === selectedRowKey ? 'bg-blue-600 dark:bg-blue-600 text-white dark:text-white' : 'hover:bg-gray-100 hover:text-black dark:hover:bg-gray-700 dark:hover:text-white'}`}
                    style={{
                        borderRadius: '8px',
                        overflow: 'hidden',
                        width: '100%',

                    }}
                />
            </Card>
        </div>
    );
}