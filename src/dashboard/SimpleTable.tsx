import { Empty, Table } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';

interface TableData {
  icon?: React.ReactNode;
  percentage?: number;
}

interface ExtendedColumn<T> {
  title: string;
  dataIndex: string;
  key: string;
  width?: string;
  render?: (text: string, record: T) => React.ReactNode;
}

interface SimpleTableProps<T> {
  columns: ExtendedColumn<T>[];
  dataSource: T[];
  onRowClick?: (record: T) => void;
  clickableColumnKey?: string;
  showIconKey?: string;
  defaultIcon?: string;
  isLoading?: boolean;
  emptyText?: string;
}

function SimpleTable<T extends TableData>({
  columns,
  dataSource,
  onRowClick,
  clickableColumnKey,
  showIconKey = '',
  defaultIcon = '',
  isLoading = false,
  emptyText = "No data found",
}: SimpleTableProps<T>) {
  const [filteredInfo, setFilteredInfo] = useState<Record<string, any>>({});
  const [sortedInfo, setSortedInfo] = useState<{
    columnKey?: string;
    order?: 'ascend' | 'descend';
  }>({});
  const [tableKey, setTableKey] = useState(0);

  // Reset state when dataSource changes
  useEffect(() => {
    setFilteredInfo({});
    setSortedInfo({});
    setTableKey(prev => prev + 1);
  }, [dataSource]);

  // Add search and sort functionality to columns
  const enhancedColumns = useMemo(() => columns.map((col, index) => {
    const baseColumn = {
      ...col,
      sortOrder: sortedInfo.columnKey === col.key && sortedInfo.order,
      filteredValue: filteredInfo[col.key as string] || null,
      sorter: (a: any, b: any) => {
        const aVal = a[col.key as string];
        const bVal = b[col.key as string];

        if (typeof aVal === 'string') {
          return aVal.localeCompare(bVal);
        }
        return aVal - bVal;
      },
      onFilter: (value: string, record: any) => {
        const recordValue = record[col.key as string]?.toString().toLowerCase();
        return recordValue?.includes(value.toLowerCase());
      },
      filterSearch: true,
      align: 'left' as const,
    };

    // First column with percentage background
    if (index === 0) {
      return {
        ...baseColumn,
        width: '80%',
        render: (text: string, record: any) => {
          const percentage = record.percentage || 0;
          const isClickable = col.key === clickableColumnKey;
          const displayText = col.render ? col.render(text, record) : text;

          return (
            <div
              className={`flex items-center relative px-[12px] py-[8px] ${isClickable ? 'cursor-pointer' : ''}`}
              style={{
                background: `linear-gradient(to right, rgba(59, 130, 246, 0.1) ${percentage}%, transparent ${percentage}%)`,
              }}
              onClick={isClickable ? (e) => {
                e?.preventDefault();
                onRowClick?.(record);
              } : undefined}
            >
              <span
                className={`truncate max-w-[90%] ${isClickable ? "text-blue-600 hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300 dark:hover:underline" : ""}`}
                title={displayText as string}
                data-tooltip-id='global'
                data-tooltip-content={text as string}
              >
                {displayText}
              </span>
            </div>
          );
        },
      };
    }

    if (col.key === clickableColumnKey && index !== 0) {
      return {
        ...baseColumn,
        render: (text: string, record: T) => {
          const displayText = col.render ? col.render(text, record) : text;

          return (
            <div className="flex items-center cursor-pointer" onClick={(e) => {
              e?.preventDefault();
              onRowClick?.(record);
            }
            }>
              {record.icon && <span className="mr-[8px]"> {record.icon} </span>}
              < span className="text-blue-600 hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300 dark:hover:underline" >
                {displayText}
              </span>
            </div>
          );
        }
      };
    }

    // Default column with render support
    return {
      ...baseColumn,
      width: '30%',
      render: (text: string, record: any) => {
        const displayText = col.render ? col.render(text, record) : text;
        return displayText;
      },
    };
  }), [columns, clickableColumnKey, onRowClick, sortedInfo, filteredInfo]);

  const handleChange = (pagination: any, filters: any, sorter: any) => {
    setFilteredInfo(filters);
    setSortedInfo({
      columnKey: sorter.columnKey,
      order: sorter.order,
    });
  };

  return (
    <div className='h-full'>
      <style>{`
        .custom-table .ant-table-tbody > tr:hover {
          background: transparent !important;
        }
        .custom-table .ant-table-tbody > tr:hover > td {
          background: transparent !important;
        }
        .custom-table .ant-table-tbody > tr > td:first-child {
          padding: 0 !important;
        }

        
      `}</style>
      < Table<T>
        locale={{
          emptyText: <Empty description={emptyText} className="dark:text-gray-200 text-gray-500 min-h-[100px] p-[24px] m-[24px]" />
        }}
        key={tableKey}
        size="small"
        loading={isLoading}
        dataSource={dataSource}
        columns={enhancedColumns as any}
        pagination={false}
        scroll={{ y: "calc(100% - 0px)" }}

        style={{
          borderRadius: '8px',

          height: '100%',
        }}
        onChange={handleChange}
        rowClassName={(record) => 'custom-row'}
        rowKey="key"


        className="custom-table"
      />
    </div>
  );
}

export default SimpleTable;
