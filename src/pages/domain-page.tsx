import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Space, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import GenericTable from '../components/GenericTable';
import { fetchServer2 } from '../fetchServer';
import AddDomainModal from '../modals/AddDomain';
import { showSuccess } from '../notification/notification';
import AddButton from '../ui-components/Button/AddButton';
import RenderTimeAgo from '../ui-components/Button/RenderTimeAgo';
import { showConfirmation } from '../ui-components/confirmation';

interface DomainType {
    _id: string;
    projectId: string;
    recordValue: string;
    domain: string;
    createdAt: string;
    updatedAt: string;
    isSubdomain: boolean;
}

export default function DomainPage() {
    const [openAddDomainModal, setOpenAddDomainModal] = useState(false);
    const [domainData, setDomainData] = useState<DomainType | null>(null);
    const [data, setData] = useState<DomainType[]>([]);
    const [shouldRefetch, setShouldRefetch] = useState<number>(new Date().getTime());
    const columns: ColumnsType<DomainType> = [
        {
            title: 'Domain',
            dataIndex: 'domain',
            key: 'domain',
            sorter: (a, b) => a.domain.localeCompare(b.domain),
            render: (text) => <span className="font-semibold text-gray-900 dark:text-gray-100">{text}</span>,
        },

        {
            title: 'Landing Page',
            dataIndex: 'recordValue',
            key: 'recordValue',
            sorter: (a, b) => a.recordValue?.localeCompare(b.recordValue || ''),
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{text}</span>,
        },
        {
            title: 'Subdomain',
            dataIndex: 'isSubdomain',
            key: 'isSubdomain',
            sorter: (a, b) => Number(a.isSubdomain) - Number(b.isSubdomain),
            render: (isSubdomain: boolean) => (
                <Tag color={isSubdomain ? 'blue' : 'default'}>
                    {isSubdomain ? 'Yes' : 'No'}
                </Tag>
            ),
        },
        {
            title: 'Updated At',
            dataIndex: 'updatedAt',
            key: 'updatedAt',
            sorter: (a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{<RenderTimeAgo time={new Date(text)} />}</span>,
        },

        {
            title: 'Created At',
            dataIndex: 'createdAt',
            key: 'createdAt',
            sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{<RenderTimeAgo time={new Date(text)} />}</span>,
        },

        {
            title: '',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    >
                        Edit
                    </Button>
                    <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record)}
                    >
                        Delete
                    </Button>
                </Space>
            ),
        },

    ];


    const handleAddDomain = () => {
        setOpenAddDomainModal(true);
    };

    const handleEdit = (record: DomainType) => {
        setOpenAddDomainModal(true);
        setDomainData(record);
    };

    const handleDelete = async (record: DomainType) => {
        const confirmed = await showConfirmation({
            title: 'Delete Domain',
            content: 'Are you sure you want to delete this domain?',

        });
        if (confirmed) {
            const response = await fetchServer2('/api/validateideaCustomDomain/deleteCustomDomain', {
                projectId: record.projectId,
                _id: record._id,
            });
            if (response.error) {
                return;
            }

            showSuccess('Domain deleted successfully');
            setShouldRefetch(new Date().getTime());
        }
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

        const response: any = await fetchServer2('/api/validateideaCustomDomain/listCustomDomains');

        if (response.error) {
            return;
        }

        setData(response.data);

        return {
            data: response.data,
            pagination: {
                total: response.data.length,
                pageSize: params.pageSize,
                current: params.page,
                totalPages: 1,
            },
        };
    }, []);

    useEffect(() => {
        fetchData({ page: 1, pageSize: 10000 });
    }, []);
    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Domains</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage and organize your custom domains</p>
                    </div>
                    <AddButton
                        onClick={handleAddDomain}
                        text="New Custom Domain"

                    />
                </div>

                <GenericTable columns={columns as ColumnsType<any>} data={data} tableKey="domains" fetchData={fetchData as any} shouldRefetch={shouldRefetch} setData={setData} />
            </div>

            {openAddDomainModal && <AddDomainModal data={domainData} onClose={() => setOpenAddDomainModal(false)} onComplete={() => { setShouldRefetch(new Date().getTime()); }} />}
        </div>
    );
}