import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GenericTable from '../components/GenericTable';
import { useGlobal } from '../context/globalContext';
import AddButton from '../ui-components/Button/AddButton';

interface ProjectType {
    key: string;
    name: string;
    description: string;
    createdAt: string;
    status: string;
}

export default function ProjectPage() {
    const navigate = useNavigate();
    const setCollapsed = useGlobal((state) => state.setCollapsed);
    const [openTemplateModal, setOpenTemplateModal] = useState(false);
    const [openCreateNewProjectModal, setOpenCreateNewProjectModal] = useState(false);
    const columns: ColumnsType<ProjectType> = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{text}</span>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => console.log('Preview', record)}
                        className="text-gray-600 dark:text-gray-400"
                        size="small"
                    />
                </div>
            ),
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
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <div className="flex gap-2">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => console.log('Edit', record)}
                        className="text-blue-600 dark:text-blue-400"
                    >
                        Edit
                    </Button>
                    <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => console.log('Delete', record)}
                        className="text-red-600 dark:text-red-400"
                    >
                        Delete
                    </Button>
                </div>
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

    const handleAddProject = () => {
        setOpenCreateNewProjectModal(true);
    };

    const handleCreateNewProjectComplete = (data: any) => {
        console.log(data);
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

    const setData = useCallback((data: ProjectType[]) => {
        console.log(data);
    }, []);
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            <div className="max-w-7xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Projects</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage and organize your projects</p>
                    </div>
                    <AddButton
                        onClick={() => {
                            setCollapsed(true);
                            navigate('/project/create')
                        }}
                        text="Add New Project"
                    />
                </div>

                <GenericTable columns={columns as ColumnsType<any>} data={data} tableKey="projects" fetchData={fetchData} shouldRefetch={0} setData={setData} />
            </div>
        </div>
    );
}