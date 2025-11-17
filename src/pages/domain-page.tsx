import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useState } from 'react';
import GenericTable from '../components/GenericTable';
import AddDomainModal from '../modals/AddDomain';
import AddButton from '../ui-components/Button/AddButton';

interface DomainType {
    key: string;
    name: string;
    description: string;
    createdAt: string;
    status: string;
}

export default function DomainPage() {
    const [openAddDomainModal, setOpenAddDomainModal] = useState(false);
    const columns: ColumnsType<DomainType> = [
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

    const data: DomainType[] = [
        {
            key: '1',
            name: 'example.com',
            description: 'Primary domain',
            createdAt: '2024-01-15',
            status: 'Active',
        },
        {
            key: '2',
            name: 'subdomain.example.com',
            description: 'Development subdomain',
            createdAt: '2024-02-20',
            status: 'Active',
        },
        {
            key: '3',
            name: 'old-domain.com',
            description: 'Legacy domain',
            createdAt: '2024-03-10',
            status: 'Inactive',
        },
    ];

    const handleAddDomain = () => {
        setOpenAddDomainModal(true);
    };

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

    const setData = useCallback((data: DomainType[]) => {
        console.log(data);
    }, []);
    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>
                    </div>
                    <AddButton
                        onClick={handleAddDomain}
                        text="Add New Domain"

                    />
                </div>

                <GenericTable columns={columns as ColumnsType<any>} data={data} tableKey="domains" fetchData={fetchData} shouldRefetch={0} setData={setData} />
            </div>

            {openAddDomainModal && <AddDomainModal open={openAddDomainModal} onClose={() => setOpenAddDomainModal(false)} onComplete={() => { }} />}
        </div>
    );
}