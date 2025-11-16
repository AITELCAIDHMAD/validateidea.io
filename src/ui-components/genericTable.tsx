import { Input, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface GenericTableProps<T> {
    columns: ColumnsType<T>;
    data: T[];
    searchPlaceholder?: string;
    searchFields?: (keyof T)[];
    pageSize?: number;
    showSearch?: boolean;
    totalLabel?: string;
}

export default function SimpleGenericTable<T extends { key: string }>({
    columns,
    data,
    searchPlaceholder = 'Search...',
    searchFields = [],
    pageSize = 10,
    showSearch = true,
    totalLabel = 'items',
}: GenericTableProps<T>) {
    const [searchText, setSearchText] = useState('');
    const { darkMode } = useTheme();

    const filteredData = data.filter(item => {
        if (!searchText) return true;

        return searchFields.some(field => {
            const value = item[field];
            if (typeof value === 'string') {
                return value.toLowerCase().includes(searchText.toLowerCase());
            }
            return false;
        });
    });

    return (
        <>
            {showSearch && (
                <div className="mb-6">
                    <Input.Search
                        placeholder={searchPlaceholder}
                        allowClear
                        size="large"
                        onChange={(e) => setSearchText(e.target.value)}
                        className={`max-w-md shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                    />
                </div>
            )}

            <div className={`rounded-lg shadow-lg overflow-hidden border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                <Table
                    columns={columns}
                    dataSource={filteredData}
                    pagination={{
                        pageSize: pageSize,
                        showSizeChanger: true,
                        showTotal: (total) => `Total ${total} ${totalLabel}`,
                        className: darkMode ? "dark:text-gray-300" : "",
                    }}
                    className={darkMode
                        ? "[&_.ant-table]:bg-gray-800 [&_.ant-table-thead>tr>th]:bg-gray-700 [&_.ant-table-thead>tr>th]:text-gray-200 [&_.ant-table-tbody>tr>td]:bg-gray-800 [&_.ant-table-tbody>tr>td]:border-gray-700 [&_.ant-table-tbody>tr:hover>td]:bg-gray-750 [&_.ant-pagination-item]:bg-gray-700 [&_.ant-pagination-item]:border-gray-600 [&_.ant-pagination-item-active]:bg-blue-600 [&_.ant-pagination-item-active]:border-blue-600"
                        : "[&_.ant-table]:bg-white [&_.ant-table-thead>tr>th]:bg-gray-50 [&_.ant-table-tbody>tr>td]:bg-white [&_.ant-table-tbody>tr>td]:border-gray-200 [&_.ant-table-tbody>tr:hover>td]:bg-gray-50"
                    }
                />
            </div>
        </>
    );
}
