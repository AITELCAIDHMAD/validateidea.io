import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GenericTable from '../components/GenericTable';
import { isDevelopment } from '../config/config-front-end';
import { useAuth } from '../context/AuthContext';
import { useGlobal } from '../context/globalContext';
import { fetchServer2 } from '../fetchServer';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import { Template } from '../modals/project-steps/SelectTemplateStep';
import { showSuccess } from '../notification/notification';
import AddButton from '../ui-components/Button/AddButton';
import Arrow from '../ui-components/Button/Arrow';
import RenderTimeAgo from '../ui-components/Button/RenderTimeAgo';
import { showConfirmation } from '../ui-components/confirmation';
import GenericListView from '../ui-components/generic-list-view';


export default function ProjectPage() {
    const navigate = useNavigate();
    const setCollapsed = useGlobal((state) => state.setCollapsed);
    const [shouldRefetch, setShouldRefetch] = useState<number>(new Date().getTime());
    const setFetchAgainUserData = useGlobal((state) => state.setFetchAgainUserData);
    const setTemplateData = useGlobal((state) => state.setTemplateData);
    const { userData } = useAuth();
    const [data, setData] = useState<Template[]>([]);
    const { isDesktop } = useDeviceDetection();
    const [isLoading, setIsLoading] = useState(false);





    const handleEdit = (record: Template) => {
        setTemplateData(record as unknown as Template);
        navigate(`/project/edit`);
    };

    const handleDelete = async (record: Template) => {
        const confirmed = await showConfirmation({
            title: 'Delete Project',
            content: 'Are you sure you want to delete this project? This action cannot be undone. it will delete the custom domains as well?',
        });
        if (confirmed) {
            const response = await fetchServer2('/api/validateideaProject/deleteProject', {
                _id: record._id,
            });
            if (response.error) {
                return;
            }
            showSuccess('Project deleted successfully');
            setShouldRefetch(new Date().getTime());
            await setFetchAgainUserData(new Date().getTime());
        }
    };

    const columns: ColumnsType<Template> = [

        {
            title: 'Subdomain',
            dataIndex: 'subdomain',
            key: 'subdomain',
            sorter: (a, b) => (a.subdomain || '').localeCompare(b.subdomain || ''),
            render: (text, record) => (
                <a
                    href={isDevelopment ? `http://localhost:4000/router/${text}` : (record.customDomains && record.customDomains.length > 0 ? `https://${record.customDomains[0].domain}` : `https://${text}.validateidea.io`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2"
                >

                    <div className="group-hover:scale-105 transition-all duration-200 flex items-center gap-2">
                        <span>{record.customDomains && record.customDomains.length > 0 ? record.customDomains.map((d: any) => d.domain).join(', ') : text + ".validateidea.io"}</span>
                        <Arrow />
                    </div>
                </a>
            ),
        },
        {
            title: 'SEO Title',
            dataIndex: 'seoTitle',
            key: 'seoTitle',
            sorter: (a, b) => a.seoTitle.localeCompare(b.seoTitle),
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <Tag
                        color="orange"
                        title={text}
                    >
                        {text}
                    </Tag>
                </div>
            ),
        },

        {
            title: 'SEO Description',
            dataIndex: 'seoDescription',
            key: 'seoDescription',
            sorter: (a, b) => a.seoDescription.localeCompare(b.seoDescription),
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <Tag
                        title={text}
                        color="gray"
                    >
                        {text}
                    </Tag>
                </div>
            ),
        },

        {
            title: 'SEO Keywords',
            dataIndex: 'seoKeywords',
            key: 'seoKeywords',
            sorter: (a, b) => a.seoKeywords.localeCompare(b.seoKeywords),
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <Tag
                        color="blue"
                        title={text}
                    >
                        {text}
                    </Tag>
                </div>
            ),
        },


        {
            title: 'Last Updated At',
            dataIndex: 'updatedAt',
            key: 'updatedAt',
            sorter: (a, b) => new Date(a?.updatedAt || '').getTime() - new Date(b?.updatedAt || '').getTime(),
            render: (text) => <span className="text-gray-600 dark:text-gray-400">{<RenderTimeAgo time={new Date(text)} />}</span>,
        },

        {
            title: '',
            key: 'actions',
            render: (_, record) => (
                <div className="flex gap-2">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                        className="text-blue-600 dark:text-blue-400"
                    >
                        Edit
                    </Button>
                    <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record)}
                        className="text-red-600 dark:text-red-400"
                    >
                        Delete
                    </Button>
                </div>
            ),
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

        setIsLoading(true);

        const response: any = await fetchServer2('/api/validateideaProject/listProjects');

        setIsLoading(false);

        if (response.error) {
            return {
                data: [],
                pagination: {
                    total: 0,
                    pageSize: params.pageSize,
                    current: params.page,
                    totalPages: 0,
                },
            };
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


    const renderItem = (item: Template, index: number) => {
        return (
            <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-4 mb-3 border border-gray-200 dark:border-gray-700">
                <div className="space-y-3">
                    {columns.map((column: any, index: number) => (
                        <div key={index} className="flex justify-between items-start gap-4">
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 min-w-[100px]">
                                {column.title}
                            </span>
                            <span className="text-sm text-gray-900 dark:text-gray-100 text-right flex-1">
                                {column.render ? column.render(item[column.dataIndex as keyof Template], item) : item[column.dataIndex as keyof Template]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };


    return (
        <div className="min-h-screen  lg:p-6 sm:p-1">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>

                    </div>
                    <AddButton
                        disabled={userData?.hasReachedLimit || false}
                        tooltip={userData?.hasReachedLimit ? 'You have reached the limit of projects. Please get a new plan to add more projects.' : undefined}
                        onClick={() => {
                            setCollapsed(true);
                            navigate('/project/create')

                        }}
                        text="New Project Idea"
                    />
                </div>

                {isDesktop ? (
                    <GenericTable emptyText="No projects found. Add a new project to get started." columns={columns as ColumnsType<any>} data={data} tableKey="projects2" fetchData={fetchData} shouldRefetch={shouldRefetch} setData={setData} />
                ) : (
                    <GenericListView<Template> shouldRefetch={shouldRefetch} listKey="projects" renderItem={(item: Template, index: number) => renderItem(item, index)} emptyText="No projects found" showPagination={true} fetchData={fetchData} rowKey={(item: Template) => item._id || ''} />
                )}
            </div>
        </div>
    );
}