import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Space, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useState } from 'react';
import GenericTable from '../components/GenericTable';
import { isDevelopment } from '../config/config-front-end';
import { fetchServer2 } from '../fetchServer';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import AddDomainModal from '../modals/AddDomain';
import { showSuccess } from '../notification/notification';
import AddButton from '../ui-components/Button/AddButton';
import Arrow from '../ui-components/Button/Arrow';
import RenderTimeAgo from '../ui-components/Button/RenderTimeAgo';
import { showConfirmation } from '../ui-components/confirmation';
import GenericListView from '../ui-components/generic-list-view';

interface DomainType {
    _id: string;
    projectId: string;
    recordType: string;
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

    const { isDesktop } = useDeviceDetection();
    const columns: ColumnsType<DomainType> = [
        {
            title: 'Domain',
            dataIndex: 'domain',
            key: 'domain',
            sorter: (a, b) => a.domain.localeCompare(b.domain),
            render: (text, record) => (
                <a
                    href={`https://${text}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center group"
                >
                    {text}
                    <Arrow />
                </a>
            ),
        },

        {
            title: 'Target ',
            dataIndex: 'subdomain',
            key: 'subdomain',
            sorter: (a, b) => a.recordValue?.localeCompare(b.recordValue || ''),
            render: (text) => (
                <a
                    href={isDevelopment ? `http://localhost:4000/router/${text}` : `https://${text}.validateidea.io`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center group"
                >
                    <Tag color="blue" className="group-hover:scale-105 transition-all duration-200 flex items-center gap-2">
                        <span>{text + ".validateidea.io"}</span>
                        <Arrow />
                    </Tag>
                </a>
            ),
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
            title: 'Record Type',
            dataIndex: 'recordType',
            key: 'recordType',
            sorter: (a, b) => (a.recordType || '').localeCompare(b.recordType || ''),
            render: (text) => (
                <Tag color="purple">
                    {text || '-'}
                </Tag>
            ),
        },
        {
            title: 'Record Value',
            dataIndex: 'recordValue',
            key: 'recordValue',
            sorter: (a, b) => (a.recordValue || '').localeCompare(b.recordValue || ''),
            render: (text) => (
                <span className="text-gray-600 dark:text-gray-400 font-mono text-sm">
                    {text || '-'}
                </span>
            ),
        },
        {
            title: 'Last Update',
            dataIndex: 'updatedAt',
            key: 'updatedAt',
            sorter: (a, b) => new Date(a?.updatedAt || '').getTime() - new Date(b?.updatedAt || '').getTime(),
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




    const renderDomainItem = (record: DomainType) => {
        return (
            <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-4 mb-3 border border-gray-200 dark:border-gray-700">
                <div className="space-y-3">
                    {/* Domain Name */}
                    <div className="flex justify-between items-start gap-4">
                        <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 min-w-[100px]">
                            Domain
                        </span>
                        <span className="text-sm text-gray-900 dark:text-gray-100 text-right flex-1 font-medium">
                            {record.domain}
                        </span>
                    </div>

                    {/* Status */}
                    <div className="flex justify-between items-start gap-4">
                        <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 min-w-[100px]">
                            Status
                        </span>
                        <span className="text-sm text-gray-900 dark:text-gray-100 text-right flex-1">
                            <Tag color="green">
                                Active
                            </Tag>
                        </span>
                    </div>

                    {/* Project ID */}
                    <div className="flex justify-between items-start gap-4">
                        <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 min-w-[100px]">
                            Project
                        </span>
                        <span className="text-sm text-gray-900 dark:text-gray-100 text-right flex-1">
                            {record.projectId}
                        </span>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-[8px] pt-2 border-t border-gray-200 dark:border-gray-700">
                        <Button size="small" onClick={() => handleEdit(record)}>
                            Edit
                        </Button>
                        <Button size="small" danger onClick={() => handleDelete(record)}>
                            Delete
                        </Button>
                    </div>
                </div>
            </div>
        );
    };



    return (
        <div className="min-h-screen lg:p-6 sm:p-1">
            <div className="max-w-7xl mx-auto">



                <div className="flex justify-between items-center mb-8">
                    <div>

                    </div>
                    <AddButton
                        onClick={handleAddDomain}
                        text="New Custom Domain"

                    />
                </div>

                {isDesktop ? <GenericTable columns={columns as ColumnsType<any>} data={data} tableKey="domains" fetchData={fetchData as any} shouldRefetch={shouldRefetch} setData={setData} /> : <GenericListView<DomainType> shouldRefetch={shouldRefetch} listKey="domains" renderItem={(item) => renderDomainItem(item)} emptyText="No domains found" showPagination={true} fetchData={fetchData as any} rowKey={(record: DomainType) => record._id} />}
            </div>

            {openAddDomainModal && <AddDomainModal data={domainData} onClose={() => setOpenAddDomainModal(false)} onComplete={() => { setShouldRefetch(new Date().getTime()); }} />}
        </div>
    );
}