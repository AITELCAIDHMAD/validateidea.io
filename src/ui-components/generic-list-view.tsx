import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Input, List, Pagination, Space, Spin, Typography } from 'antd';
import { debounce } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';

interface GenericListViewProps<T> {
  shouldRefetch: number;
  listKey: string;
  renderItem: (item: T, index: number) => React.ReactNode;
  emptyText?: string;
  showPagination?: boolean;
  className?: string;
  renderButtons?: React.ReactNode;
  selectedRowKey?: string;
  fetchData: (params: {
    page: number;
    pageSize: number;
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
  rowKey: (record: T) => string;
}

interface ListFilters {
  searchText: string;
  globalSearchText: string;
}

function GenericListView<T>({
  shouldRefetch,
  listKey,
  renderItem,
  emptyText = "No data available",
  showPagination = true,
  className = "",
  renderButtons = null,
  fetchData,
  rowKey,
  selectedRowKey
}: GenericListViewProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [searchText, setSearchText] = useState('');
  const [globalSearchText, setGlobalSearchText] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    current: 1,
    pageSize: 10,
    totalPages: 0
  });

  // Load filters from localStorage on mount
  useEffect(() => {
    const savedFilters = localStorage.getItem(`list_filters_${listKey}`);
    if (savedFilters) {
      const parsedFilters: ListFilters = JSON.parse(savedFilters);
      setSearchText(parsedFilters.searchText);
      setGlobalSearchText(parsedFilters.globalSearchText);

      // Apply saved filters
      handleFetchData(1, pagination?.pageSize || 10, {
        searchText: parsedFilters?.searchText,
        globalSearch: parsedFilters?.globalSearchText
      });
    } else {
      // Initial fetch if no saved filters
      handleFetchData(1, pagination?.pageSize || 10);
    }
  }, [shouldRefetch]);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    const filtersToSave: ListFilters = {
      searchText,
      globalSearchText
    };
    localStorage.setItem(`list_filters_${listKey}`, JSON.stringify(filtersToSave));
  }, [searchText, globalSearchText, listKey]);

  const debouncedFetchData = useMemo(
    () => debounce((value: string) => {
      handleFetchData(pagination.current, pagination.pageSize, {
        globalSearch: value
      });
    }, 1000),
    [pagination.current, pagination.pageSize]
  );

  const handleSearchInput = (value: string) => {
    setGlobalSearchText(value);
    debouncedFetchData(value);
  };

  const handleFetchData = async (page: number, pageSize: number, searchParams?: {
    searchText?: string;
    globalSearch?: string;
    filters?: Record<string, any>;
  }) => {
    if (loading) return;


    setLoading(true);
    try {
      const response = await fetchData({
        page,
        pageSize,
        ...searchParams
      });
      setData(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number, size?: number) => {
    const newPageSize = size || pagination.pageSize;
    handleFetchData(page, newPageSize, {
      searchText,
      globalSearch: globalSearchText
    });
  };

  const removeGlobalSearch = () => {
    setGlobalSearchText('');
    handleFetchData(pagination.current, pagination.pageSize);
  };

  return (
    <div className={`w-full ${className}`}>
      <Card
        className="bg-white dark:bg-main-dark2 border border-gray-200 dark:border-gray-700 rounded-[8px] shadow-sm overflow-hidden"
        bodyStyle={{ padding: '0px' }}
      >
        {/* Search and Filter Section */}
        <div className="p-[16px] border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-main-dark2">
          <div className="flex flex-col gap-[12px]">
            {/* Active Filters Row */}
            {globalSearchText && (
              <div className="flex flex-wrap items-center gap-[8px]">
                <Typography.Text className="text-gray-600 dark:text-gray-300 font-medium text-[12px]">
                  Active Filters:
                </Typography.Text>
                <Space wrap>
                  <Button
                    data-tooltip-id="global"
                    data-tooltip-content="Remove Global Search"
                    size="small"
                    className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700 flex items-center gap-[4px] rounded-[6px] hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all text-[11px] px-[8px] py-[2px] h-[24px] shadow-none"
                    onClick={removeGlobalSearch}
                  >
                    Global: {globalSearchText}
                    <CloseOutlined className="text-[9px]" />
                  </Button>
                </Space>
              </div>
            )}

            {/* Search and Actions Row */}
            <div className="flex flex-col gap-[12px]">
              {/* Search Input */}
              <div className="flex items-center gap-[8px]">
                <Input
                  data-tooltip-id="global"
                  data-tooltip-content="Search"
                  placeholder="Search..."
                  prefix={<SearchOutlined className="text-gray-400 dark:text-gray-500 text-[14px]" />}
                  value={globalSearchText}
                  onChange={e => handleSearchInput(e.target.value)}
                  className="w-full h-[36px] text-[13px] rounded-[6px] border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-blue-400 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all"
                  allowClear
                />

                <Button
                  data-tooltip-id="global"
                  data-tooltip-content="Refresh"
                  onClick={() => handleFetchData(pagination.current, pagination.pageSize)}
                  className="h-[32px] flex items-center justify-center gap-[6px] bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-[6px] text-[12px] px-[10px] transition-all"
                >
                  <svg className="w-[12px] h-[12px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21.1679 8C19.6247 4.46819 16.1006 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C16.1006 22 19.6247 19.5318 21.1679 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M17 8H21.4C21.7314 8 22 7.73137 22 7.4V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="hidden sm:inline">Refresh</span>
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-[8px] justify-between">
                <div className="flex items-center gap-[8px] flex-1">
                  {renderButtons}
                </div>


              </div>
            </div>
          </div>
        </div>

        <Spin spinning={loading}>
          <div className="min-h-[200px]">
            <List
              dataSource={data}
              renderItem={(item, index) => (
                <List.Item
                  key={rowKey(item)}
                  className={`${rowKey(item) === selectedRowKey ? 'bg-blue-600 dark:bg-blue-600 text-red-500 dark:text-white' : 'hover:bg-gray-100 hover:text-black dark:hover:bg-gray-700 dark:hover:text-white'}`}
                >
                  {renderItem(item as T, index)}
                </List.Item>
              )}
              className="w-full"
              locale={{
                emptyText: (
                  <Empty
                    description={emptyText}
                    className="dark:text-gray-200 p-[24px] m-[24px] min-h-[100px]"
                  />
                )
              }}

            />
          </div>
        </Spin>

        {showPagination && pagination.total > 0 && (
          <div className="flex justify-center py-[12px] px-[16px] border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-main-dark2">
            <Pagination
              current={pagination.current}
              total={pagination.total}
              pageSize={pagination.pageSize}
              onChange={handlePageChange}
              showSizeChanger={true}
              showQuickJumper={false}
              showTotal={(total, range) => (
                <span className="text-[11px] text-gray-500 dark:text-gray-400">
                  {range[0]}-{range[1]} of {total}
                </span>
              )}
              size="small"
              className="text-center"
              responsive={true}
            />
          </div>
        )}
      </Card>
    </div>
  );
}

export default GenericListView;
