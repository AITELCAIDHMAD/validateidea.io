import { PlusOutlined } from '@ant-design/icons';
import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import GenericTable from '../ui-components/genericTable';

interface DomainType {
    key: string;
    name: string;
    description: string;
    createdAt: string;
    status: string;
}

export default function DomainPage() {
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
        console.log('Add new domain');
        // Add logic to open modal or navigate to create domain page
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Domains</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage and organize your domains</p>
                    </div>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAddDomain}
                        size="large"
                        className="shadow-lg hover:shadow-xl transition-shadow"
                    >
                        Add New Domain
                    </Button>
                </div>

                <GenericTable columns={columns} data={data} searchPlaceholder="Search domains by name or description" searchFields={['name', 'description']} pageSize={10} showSearch={true} totalLabel="domains" />
            </div>
        </div>
    );
}