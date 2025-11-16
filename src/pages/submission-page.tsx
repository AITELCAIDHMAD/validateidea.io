import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback } from 'react';
import GenericTable from '../components/GenericTable';

interface ProjectType {
    key: string;
    name: string;
    description: string;
    createdAt: string;
    status: string;
}

export default function SubmissionPage() {

    const columns: ColumnsType<ProjectType> = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (text) => <span className="font-semibold text-gray-900 dark:text-gray-100">{text}</span>,
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{text}</span>,
        },
        {
            title: 'Created At',
            dataIndex: 'createdAt',
            key: 'createdAt',
            sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{text}</span>,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            filters: [
                { text: 'Active', value: 'Active' },
                { text: 'Inactive', value: 'Inactive' },
            ],
            onFilter: (value, record) => record.status === value,
            render: (status) => (
                <Tag color={status === 'Active' ? 'green' : 'default'} className="dark:border-gray-600">
                    {status}
                </Tag>
            ),
        },
    ];

    const data: ProjectType[] = [
        {
            key: '1',
            name: 'Project Alpha',
            description: 'First project description',
            createdAt: '2024-01-15',
            status: 'Active',
        },
        {
            key: '2',
            name: 'Project Beta',
            description: 'Second project description',
            createdAt: '2024-02-20',
            status: 'Active',
        },
        {
            key: '3',
            name: 'Project Gamma',
            description: 'Third project description',
            createdAt: '2024-03-10',
            status: 'Inactive',
        },
    ];

    const fetchData = useCallback(async (params: {
        page: number;
        pageSize: number;
        column?: string;
        searchText?: string;
        globalSearch?: string;
        filters?: Record<string, any>;
    }) => {
        console.log(params);
        return {
            data: data,
            pagination: {
                total: data.length,
                pageSize: params.pageSize,
                current: params.page,
                totalPages: 1,
            },
        };
    }, []);

    const setData = useCallback((data: ProjectType[]) => {
        console.log(data);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Submissions</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage and organize your submissions</p>
                    </div>

                </div>

                <GenericTable columns={columns as ColumnsType<any>} data={data} tableKey="submissions" fetchData={fetchData} shouldRefetch={0} setData={setData} />

            </div>
        </div>
    );
}